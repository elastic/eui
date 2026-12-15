import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  STATUSES,
  declaredStatus,
  withStatusNote,
} from './component_status.mjs';
import {
  renderSnippetTemplate,
  snippetPartsForStory,
} from './story_snippets.mjs';

const SITE_URL = 'https://eui.elastic.co';
const NOTICE = '<!-- GENERATED FILE. DO NOT EDIT. -->';
const DOCSET = `project: 'Elastic UI'
registry: internal
toc:
  - file: index.md
  - folder: components
`;
const DOCGEN_ROOT = 'packages/eui-docgen/dist/components';

const STORY_MARKER = /<!--\s*eui-story\s+([^>]+?)\s*-->/g;
const GUIDELINE_MARKER = /<!--\s*eui-(do|dont)\s+([^>]+?)\s*-->/g;
// A run of guideline markers is one row of Do and Don't examples
const GUIDELINE_RUN = /(?:<!--\s*eui-(?:do|dont)\s+[^>]+?\s*-->\s*)+/g;
const API_MARKER = /<!--\s*eui-api\s+definitions="([^"]+)"\s*-->/g;

const attributes = (source) =>
  Object.fromEntries(
    [...source.matchAll(/([a-z_]+)="([^"]+)"/g)].map(([, key, value]) => [
      key,
      value,
    ])
  );

const DIRECTIVE = /^:::\{(\w+)\}(.*)$/gm;
// docs-builder names on the left, Docusaurus admonition types on the right
const WEBSITE_ADMONITIONS = {
  note: 'note',
  tip: 'tip',
  warning: 'warning',
  important: 'danger',
  accessibility: 'accessibility',
};

/** `:::{warning} Title` is what docs-builder reads, so the page is written that way. */
const toWebsiteAdmonitions = (body) =>
  body.replace(
    DIRECTIVE,
    (match, type, title) => `:::${WEBSITE_ADMONITIONS[type] ?? type}${title}`
  );

/** docs-builder has no accessibility directive, so it becomes a titled note. */
const toDocsBuilderAdmonitions = (body) =>
  body.replace(
    /^:::\{accessibility\}(.*)$/gm,
    (match, title) => `:::{note}${title.trim() ? title : ' Accessibility'}`
  );

const fence = (code) => `\`\`\`tsx\n${code}\n\`\`\``;

export const discoverDocs = (repoRoot) => {
  const root = path.join(repoRoot, 'packages/eui/src/components');
  return fs
    .readdirSync(root, { recursive: true })
    .filter((file) => file.endsWith('.docs.md'))
    .map((file) => path.join(root, file))
    .sort();
};

const field = (frontmatter, key) =>
  frontmatter.match(new RegExp(`^${key}:\\s*['"]?(.*?)['"]?$`, 'm'))?.[1];

export const parseDocument = (content, sourcePath) => {
  const [, frontmatter = '', body = ''] =
    content.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/) ?? [];
  const title = field(frontmatter, 'title');
  const description = field(frontmatter, 'description');
  const docsPath = field(frontmatter, 'docs_path');
  if (!title || !description || !docsPath) {
    throw new Error(
      `${sourcePath}: frontmatter needs title, description and docs_path`
    );
  }

  const status = field(frontmatter, 'status');
  if (status && !STATUSES.includes(status)) {
    throw new Error(
      `${sourcePath}: status must be one of ${STATUSES.join(', ')}`
    );
  }

  const slug = path.basename(docsPath);
  return {
    body: body.trim(),
    metadata: { title, description, docsPath, slug, status },
  };
};

export const extractStoryReferences = (body) => [
  ...[...body.matchAll(STORY_MARKER)].map(([, source]) => {
    const reference = attributes(source);
    if (!reference.id || !reference.label) {
      throw new Error('Story references require "id" and "label"');
    }
    return reference;
  }),
  ...[...body.matchAll(GUIDELINE_MARKER)]
    .map(([, type, source]) => {
      const reference = attributes(source);
      if (!reference.text || !(reference.id || reference.image)) {
        throw new Error(
          `eui-${type} requires "text" and an "id" or an "image"`
        );
      }
      return { label: reference.text, ...reference };
    })
    .filter((reference) => reference.id),
];

const parseDefinitions = (definitions) =>
  definitions.split(',').map((definition) => {
    const [displayName, file] = definition.split(':');
    return { displayName: displayName.trim(), file: file.trim() };
  });

// A table cell is one line. Paragraph breaks and list items stay line breaks
// (`<br>`), other newlines are soft wraps.
const cell = (value) =>
  value
    .replace(/\[([^\]]+)\]\(#[^)]*\)/g, '$1')
    .replace(/\|/g, '\\|')
    .trim()
    .replace(/\r?\n[ \t]*\r?\n(?:[ \t]*\r?\n)*/g, '<br><br>')
    .replace(/\r?\n(?=[ \t]*(?:[-*]|\d+\.) )/g, '<br>')
    .replace(/\r?\n/g, ' ');
const code = (value) => `\`${cell(value.replace(/`/g, "'"))}\``;

export const renderApiMarkdown = (components) =>
  components
    .map(
      ({ displayName, props }) => `### ${displayName}

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
${Object.values(props)
  .map(
    ({ name, type, isRequired, defaultValue, description }) =>
      `| ${code(name)} | ${code(type?.raw ?? type?.name ?? 'unknown')} | ${
        isRequired ? 'Yes' : 'No'
      } | ${defaultValue ? code(defaultValue) : ''} | ${cell(description)} |`
  )
  .join('\n')}`
    )
    .join('\n\n');

export const toMarkdown = ({ body, metadata }, snippets, renderApi) => `---
description: "${metadata.description}"
navigation_title: "${metadata.title}"
---

${NOTICE}

${toDocsBuilderAdmonitions(withStatusNote(body, metadata.status))
  .replace(GUIDELINE_RUN, (run) =>
    [...run.matchAll(GUIDELINE_MARKER)]
      .map(([, type, source]) => {
        const { id, text, image, alt = '' } = attributes(source);
        if (image) {
          return `**${
            type === 'do' ? 'Do' : "Don't"
          }:** ${text}\n\n![${alt}](${SITE_URL}${image})`;
        }
        const storyUrl = `${SITE_URL}/storybook/index.html?path=/story/${encodeURIComponent(
          id
        )}`;
        return `**${type === 'do' ? 'Do' : "Don't"}:** ${text}\n\n${fence(
          snippets[id]
        )}\n\n[Story in Storybook](${storyUrl})`;
      })
      .join('\n\n')
      .concat('\n\n')
  )
  .replace(STORY_MARKER, (_, source) => {
    const { id, label } = attributes(source);
    const storyUrl = `${SITE_URL}/storybook/index.html?path=/story/${encodeURIComponent(
      id
    )}`;
    return `${fence(snippets[id])}\n\n[${label} in Storybook](${storyUrl})`;
  })
  .replace(API_MARKER, (_, definitions) =>
    renderApi(parseDefinitions(definitions))
  )
  .replaceAll('](/docs/', `](${SITE_URL}/docs/`)}
`;

export const describePage = (docsRoot, route) => {
  const base = path.join(docsRoot, route.replace(/^\/docs\//, ''));
  const file = [`${base}.mdx`, path.join(base, 'index.mdx')].find((f) =>
    fs.existsSync(f)
  );
  if (!file) return '';
  const content = fs.readFileSync(file, 'utf8');
  const fromFrontmatter = content.match(/^description:\s*['"]?(.*?)['"]?$/m);
  if (fromFrontmatter) return fromFrontmatter[1];
  const paragraph = content
    .replace(/^---\n[\s\S]*?\n---\n/, '')
    .split('\n\n')
    .map((block) => block.trim())
    .find((block) => /^[A-Z][^\n]*[.:]$/.test(block));
  return (
    paragraph
      ?.replace(/\s*\n\s*/g, ' ')
      .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1') ?? ''
  );
};

const RELATED_SECTION = /^## Related guidance\n+((?:- .*\n?)+)/m;

const renderRelatedCards = (list, describe, imageFor) => {
  const items = [...list.matchAll(/^- \[([^\]]+)\]\(([^)]+)\)/gm)].map(
    ([, label, href]) => {
      const image = imageFor(href);
      return `{ label: ${JSON.stringify(label)}, href: ${JSON.stringify(
        href
      )}, description: ${JSON.stringify(describe(href))}${
        image ? `, image: require(${JSON.stringify(image)}).default` : ''
      } }`;
    }
  );
  return `## Related guidance\n\n<OverviewLinkCards items={[${items.join(
    ', '
  )}]} />\n`;
};

export const toWebsiteMdx = (
  { body, metadata, snippetParts = {} },
  snippets,
  describe = () => '',
  imageFor = () => undefined
) => {
  const imports = [];
  const firstApi = body
    .match(API_MARKER)?.[0]
    .match(/definitions="([^"]+)"/)?.[1];
  const firstDefinition = firstApi && parseDefinitions(firstApi)[0];
  const page = toWebsiteAdmonitions(withStatusNote(body, metadata.status))
    .replace(RELATED_SECTION, (_, list) =>
      renderRelatedCards(list, describe, imageFor)
    )
    .replace(
      GUIDELINE_RUN,
      (run) =>
        `<GuidelineStories>\n${[...run.matchAll(GUIDELINE_MARKER)]
          .map(([, type, source]) => {
            const {
              id,
              image,
              alt = '',
              text,
              label = text,
              height = 200,
              width,
            } = attributes(source);
            if (image) {
              return `<GuidelineStory type="${type}" image=${JSON.stringify(
                image
              )} alt=${JSON.stringify(alt)} text=${JSON.stringify(text)} />`;
            }
            return `<GuidelineStory type="${type}" id="${id}" text=${JSON.stringify(
              text
            )} label=${JSON.stringify(label)} height={${height}}${
              width ? ` width={${width}}` : ''
            } />`;
          })
          .join('\n')}\n</GuidelineStories>\n\n`
    )
    .replace(STORY_MARKER, (_, source) => {
      const {
        id,
        label,
        height = 120,
        width,
        controls = '',
        snippet_id,
      } = attributes(source);
      const names = controls.split(',').filter(Boolean);
      // The first API import is always `docgen0`
      const definition =
        names.length && firstDefinition
          ? ` definition={docgen0.${firstDefinition.displayName}}`
          : '';
      const { template, args, defaults } = snippetParts[id] ?? {};
      // Controls change the snippet, so the page fills it in from a template
      const templateProps =
        names.length && template && !snippet_id
          ? ` snippetTemplate={${JSON.stringify(
              template
            )}} snippetArgs={${JSON.stringify(
              args
            )}} snippetDefaults={${JSON.stringify(defaults ?? {})}}`
          : '';
      return `<StoryPreview id="${id}" label="${label}" height={${height}}${
        width ? ` width={${width}}` : ''
      } controls={${JSON.stringify(
        names
      )}}${definition}${templateProps} snippet={${JSON.stringify(
        snippets[id]
      )}} />`;
    })
    .replace(API_MARKER, (_, definitions) =>
      parseDefinitions(definitions)
        .map(({ displayName, file }) => {
          const name = `docgen${imports.length}`;
          imports.push(
            `import ${name} from '@elastic/eui-docgen/dist/components/${file}.json';`
          );
          return `<PropTable definition={${name}.${displayName}} />`;
        })
        .join('\n')
    );

  return `---
title: "${metadata.title}"
description: "${metadata.description}"${
    metadata.status
      ? `\nsidebar_custom_props:\n  status: "${metadata.status}"`
      : ''
  }
---

${NOTICE}

import { StoryPreview, GuidelineStories, GuidelineStory } from '@site/src/components';
import { OverviewLinkCards } from '@site/docs/components/_overview_link_cards';
${imports.join('\n')}

${page}
`;
};

export const toIndexMarkdown = (documents) => `---
description: Guidance and props for EUI components.
navigation_title: Elastic UI
---

# Elastic UI (EUI)

React components for Elastic products. Each page has guidance, a usage example and the props table.

${documents
  .map(
    ({ metadata }) =>
      `- [${metadata.title}](components/${metadata.slug}.md): ${metadata.description}`
  )
  .join('\n')}
`;

export const toLlmsTxt = (documents) => `# Elastic UI (EUI)

> React components for Elastic products. Each page has a plain-Markdown version with guidance and props tables. Only migrated components are listed; see ${SITE_URL}/docs/ for the rest.

${documents
  .map(
    ({ metadata }) =>
      `- [${metadata.title}](${SITE_URL}/docs/components/${metadata.slug}.md): ${metadata.description}`
  )
  .join('\n')}
`;

const defaultsOfFirstApi = (repoRoot, body) => {
  const definitions = body
    .match(API_MARKER)?.[0]
    .match(/definitions="([^"]+)"/)?.[1];
  const first = definitions && parseDefinitions(definitions)[0];
  const docgenFile =
    first && path.join(repoRoot, `${DOCGEN_ROOT}/${first.file}.json`);
  if (!docgenFile || !fs.existsSync(docgenFile)) return {};

  const props =
    JSON.parse(fs.readFileSync(docgenFile, 'utf8'))[first.displayName]?.props ??
    {};
  const literal = (value) =>
    value === 'true'
      ? true
      : value === 'false'
      ? false
      : /^-?\d+(\.\d+)?$/.test(value)
      ? Number(value)
      : /^(['"]).*\1$/.test(value)
      ? value.slice(1, -1)
      : undefined;

  return Object.fromEntries(
    Object.entries(props)
      .map(([name, { defaultValue }]) => [
        name,
        typeof defaultValue === 'string' ? literal(defaultValue) : undefined,
      ])
      .filter(([, value]) => value !== undefined)
  );
};

const readJson = (repoRoot, relativePath, hint) => {
  const jsonPath = path.join(repoRoot, relativePath);
  if (!fs.existsSync(jsonPath)) {
    throw new Error(`${relativePath} not found; ${hint}`);
  }
  return JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
};

const write = (file, content) => {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
};

export const generatePrototype = ({ repoRoot }) => {
  const componentsRoot = path.join(repoRoot, 'packages/eui/src/components');
  const renderApi = (definitions) =>
    renderApiMarkdown(
      definitions.map(({ displayName, file }) => ({
        displayName,
        props: readJson(
          repoRoot,
          `${DOCGEN_ROOT}/${file}.json`,
          'run "yarn workspace @elastic/eui-docgen build" first'
        )[displayName].props,
      }))
    );

  const documents = discoverDocs(repoRoot).map((sourcePath) => {
    const document = parseDocument(
      fs.readFileSync(sourcePath, 'utf8'),
      sourcePath
    );
    const definitions = document.body
      .match(API_MARKER)?.[0]
      .match(/definitions="([^"]+)"/)?.[1];
    if (!document.metadata.status && definitions) {
      document.metadata.status = declaredStatus(componentsRoot, definitions);
    }
    const docgenDefaults = defaultsOfFirstApi(repoRoot, document.body);
    const snippetParts = Object.fromEntries(
      extractStoryReferences(document.body).map(({ id, snippet_id }) => {
        const parts = snippetPartsForStory(componentsRoot, snippet_id ?? id);
        return [
          id,
          { ...parts, defaults: { ...parts.defaults, ...docgenDefaults } },
        ];
      })
    );
    const snippets = Object.fromEntries(
      Object.entries(snippetParts).map(([id, { template, args, defaults }]) => [
        id,
        renderSnippetTemplate(template, args, defaults),
      ])
    );
    return { ...document, snippets, snippetParts };
  });

  const website = path.join(repoRoot, 'packages/website');
  const ignoreFile = path.join(website, 'docs/components/.gitignore');
  if (fs.existsSync(ignoreFile)) {
    for (const line of fs.readFileSync(ignoreFile, 'utf8').split('\n')) {
      if (line.endsWith('.mdx')) {
        fs.rmSync(path.join(path.dirname(ignoreFile), line), { force: true });
      }
    }
  }
  fs.rmSync(path.join(website, 'static/docs/components'), {
    recursive: true,
    force: true,
  });

  const descriptions = new Map(
    documents.map(({ metadata }) => [
      `/docs/components/${metadata.docsPath}`,
      metadata.description,
    ])
  );
  // A card image is a screenshot of the target page's first example
  const imageFor = (href) => {
    const slug = href
      .replace(/[#?].*$/, '')
      .replace(/\/$/, '')
      .split('/')
      .pop();
    return fs.existsSync(
      path.join(website, `static/img/components/${slug}.png`)
    )
      ? `@site/static/img/components/${slug}.png`
      : undefined;
  };
  const describe = (href) => {
    const route = href.replace(/[#?].*$/, '').replace(/\/$/, '');
    return (
      descriptions.get(route) ?? describePage(path.join(website, 'docs'), route)
    );
  };

  for (const document of documents) {
    const { slug, docsPath } = document.metadata;
    const { snippets } = document;
    write(
      path.join(website, `static/docs/components/${slug}.md`),
      toMarkdown(document, snippets, renderApi)
    );
    write(
      path.join(website, `docs/components/${docsPath}.mdx`),
      toWebsiteMdx(document, snippets, describe, imageFor)
    );
  }

  write(
    path.join(website, 'docs/components/.gitignore'),
    `# GENERATED FILE. DO NOT EDIT.
/.gitignore
${documents.map(({ metadata }) => `/${metadata.docsPath}.mdx`).join('\n')}
`
  );
  write(path.join(website, 'static/llms.txt'), toLlmsTxt(documents));
  write(path.join(website, 'static/docs/docset.yml'), DOCSET);
  write(path.join(website, 'static/docs/index.md'), toIndexMarkdown(documents));

  return documents;
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  try {
    const repoRoot = path.resolve(path.dirname(process.argv[1]), '../..');
    const { length } = generatePrototype({ repoRoot });
    console.log(`Generated ${length} documentation page(s).`);
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
