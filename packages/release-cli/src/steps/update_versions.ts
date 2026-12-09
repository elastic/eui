/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import path from 'node:path';
import fs from 'node:fs/promises';
import { type ReleaseOptions } from '../release';
import { type YarnWorkspace, updateWorkspaceVersion } from '../yarn_utils';
import {
  getRootWorkspaceDir,
  getWorkspacePackageJsonPath,
  getWorkspacePackageVersion,
} from '../workspace';
import {
  collateChangelogFiles,
  deleteObsoleteChangelogs,
  updateChangelogContent,
} from '../update_changelog';
import {
  getUniqueSnapshotId,
  getUpcomingSnapshotVersion,
  getUpcomingVersion,
  getVersionTypeFromChangelog,
} from '../version';
import {
  commitFiles,
  getModifiedFiles,
  isFileAddedToGit,
  stageFiles,
} from '../git_utils';

const KIBANA_PREP_COMMITS_FILE = 'packages/release-cli/kibana-prep-commits';

const KIBANA_PREP_COMMITS_HEADER = `# List Kibana prep commits to cherry-pick during the nightly Kibana integration run.
# Add URLs under @next, one per line:
# https://github.com/elastic/kibana/pull/NNNN/commits/COMMIT_SHA
# or
# https://github.com/elastic/kibana/commit/COMMIT_SHA
#
# On release, @next moves to @previous and @previous is cleared.
# Nightly cherry-picks both sections, skipping commits that are missing or already applied.
`;

const parseKibanaPrepCommits = (
  content: string
): { next: string[]; previous: string[] } => {
  const next: string[] = [];
  const previous: string[] = [];
  let section: 'next' | 'previous' | 'legacy' = 'legacy';

  for (const line of content.split('\n')) {
    const trimmed = line.trim();
    if (/^#\s*@next\b/i.test(trimmed)) {
      section = 'next';
      continue;
    }
    if (/^#\s*@previous\b/i.test(trimmed)) {
      section = 'previous';
      continue;
    }
    if (!trimmed || trimmed.startsWith('#')) continue;

    if (section === 'previous') previous.push(trimmed);
    else next.push(trimmed);
  }

  return { next, previous };
};

const serializeKibanaPrepCommits = (
  next: string[],
  previous: string[]
): string => {
  const nextBlock = next.length ? `${next.join('\n')}\n` : '';
  const previousBlock = previous.length ? `${previous.join('\n')}\n` : '';
  return `${KIBANA_PREP_COMMITS_HEADER}
# @next
${nextBlock}
# @previous
${previousBlock}`;
};

const rotateKibanaPrepCommits = async (
  rootWorkspaceDir: string
): Promise<string | null> => {
  const filePath = path.join(rootWorkspaceDir, KIBANA_PREP_COMMITS_FILE);
  const content = await fs.readFile(filePath, 'utf-8').catch(() => null);

  if (content === null) return null;

  const { next } = parseKibanaPrepCommits(content);
  const rotated = serializeKibanaPrepCommits([], next);
  if (rotated === content) return null;

  await fs.writeFile(filePath, rotated, 'utf-8');
  return filePath;
};

const getUpcomingEuiVersion = async (
  rootWorkspaceDir: string,
  workspaces: Array<YarnWorkspace>
): Promise<string | undefined> => {
  const euiWorkspace = workspaces.find(({ name }) => name === '@elastic/eui');
  if (!euiWorkspace) return undefined;

  const workspaceDir = path.join(rootWorkspaceDir, euiWorkspace.location);
  const { changelogMap, hasChanges } = await collateChangelogFiles(
    workspaceDir
  );
  if (!hasChanges) return undefined;

  return getUpcomingVersion(
    await getWorkspacePackageVersion(workspaceDir),
    getVersionTypeFromChangelog(changelogMap)
  );
};

/**
 * Update version numbers and yearly changelogs based on workspace
 * changelog files.
 */
export const stepUpdateVersions = async (
  options: ReleaseOptions,
  workspaces: Array<YarnWorkspace>
) => {
  const { logger, skipUpdateVersions } = options;

  if (skipUpdateVersions) {
    logger.warning('Skipping the update versions step');
    return workspaces;
  }

  logger.info('Updating package versions and changelogs');

  const filesToCommit: string[] = [];
  const changedWorkspaces: YarnWorkspace[] = [];
  const rootWorkspaceDir = getRootWorkspaceDir();
  const snapshotId = getUniqueSnapshotId();
  const euiVersion = await getUpcomingEuiVersion(rootWorkspaceDir, workspaces);

  for (const workspace of workspaces) {
    logger.debug(`Calculating changes in ${workspace.name}`);

    const workspaceDir = path.join(rootWorkspaceDir, workspace.location);
    const currentVersion = await getWorkspacePackageVersion(workspaceDir);

    if (options.type === 'snapshot') {
      const newVersion = getUpcomingSnapshotVersion(currentVersion, snapshotId);
      await updateWorkspaceVersion(workspace.name, newVersion, {
        force: true,
      });

      logger.info(
        `[${workspace.name}] Updating version ${currentVersion} -> ${newVersion}`
      );
    } else {
      const { changelogMap, changelog, hasChanges, processedChangelogFiles } =
        await collateChangelogFiles(workspaceDir);

      if (!hasChanges) {
        logger.debug(`[${workspace.name}] No changes detected`);
        continue;
      }

      const versionType = getVersionTypeFromChangelog(changelogMap);
      const newVersion = getUpcomingVersion(currentVersion, versionType);

      const statsStr = Object.entries(changelogMap)
        .filter(([_, items]) => items.length)
        .map(([name, items]) => `${items.length} ${name.toLowerCase()}`);

      logger.info(
        `[${workspace.name}] Updating version ${currentVersion} -> ${newVersion} (${versionType} update; ${statsStr})`
      );

      const updatedYearChangelogPath = await updateChangelogContent(
        workspaceDir,
        changelog,
        newVersion,
        workspace.name,
        euiVersion
      );
      await deleteObsoleteChangelogs(processedChangelogFiles);

      // Update package.json version string
      await updateWorkspaceVersion(workspace.name, newVersion);

      filesToCommit.push(getWorkspacePackageJsonPath(workspaceDir));
      filesToCommit.push(updatedYearChangelogPath);

      // Only stage and commit changelog files that are added to git (versioned)
      for (const file of processedChangelogFiles) {
        if (await isFileAddedToGit(file)) {
          filesToCommit.push(file);
        }
      }
    }

    changedWorkspaces.push(workspace);
  }

  if (!changedWorkspaces.length) {
    throw new Error('There are no changes to release');
  }

  if (options.type !== 'snapshot') {
    // Yarn also updates dependency ranges in `package.json` files for workspaces
    // that are not being released.
    const modifiedPackageJsonFiles = (await getModifiedFiles())
      .filter((file) => path.basename(file) === 'package.json')
      .map((file) => path.resolve(rootWorkspaceDir, file));
    filesToCommit.push(...modifiedPackageJsonFiles);

    // Stage yarn.lock changes
    const yarnLockPath = path.join(rootWorkspaceDir, 'yarn.lock');
    filesToCommit.push(yarnLockPath);
    await stageFiles([yarnLockPath]);

    // @next -> @previous, @previous cleared. Nightly still cherry-picks both
    // until the following release, covering the Kibana upgrade merge window.
    const kibanaPrepCommitsPath = await rotateKibanaPrepCommits(
      rootWorkspaceDir
    );
    if (kibanaPrepCommitsPath) {
      filesToCommit.push(kibanaPrepCommitsPath);
    }

    // Stage updated package.json files
    const uniqueFilesToCommit = [...new Set(filesToCommit)];
    await stageFiles(uniqueFilesToCommit);

    // Commit all package.json files and yarn.lock
    await commitFiles('chore: update package versions', uniqueFilesToCommit);
  }

  return changedWorkspaces;
};
