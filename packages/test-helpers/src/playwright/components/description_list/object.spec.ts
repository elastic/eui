/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import { test, expect } from '@playwright/test';

import { EuiDescriptionListObject } from './object';
import { storyUrl } from '../../../storybook';

/**
 * Validates `EuiDescriptionListObject` against the live component in EUI
 * Storybook. The Playground story renders three seeded faker entries.
 */

const TEST_SUBJ = 'testDescriptionList';

const PLAYGROUND_URL = storyUrl(
  'display-euidescriptionlist--playground',
  `data-test-subj:${TEST_SUBJ}`
);

test.describe('EuiDescriptionListObject', () => {
  test('getEntries reads every title and description in order', async ({
    page,
  }) => {
    await page.goto(PLAYGROUND_URL);
    const list = new EuiDescriptionListObject(page, TEST_SUBJ);

    const entries = await list.getEntries();
    expect(entries).toHaveLength(3);
    for (const { title, description } of entries) {
      expect(title).not.toBe('');
      expect(description).not.toBe('');
    }
    expect(new Set(entries.map(({ title }) => title)).size).toBe(3);
  });

  test('description and getDescription match the exact title', async ({
    page,
  }) => {
    await page.goto(PLAYGROUND_URL);
    const list = new EuiDescriptionListObject(page, TEST_SUBJ);

    const [first, second] = await list.getEntries();
    await expect(list.description(second.title)).toHaveText(second.description);
    expect(await list.getDescription(first.title)).toBe(first.description);
  });

  test('works from a Locator scope', async ({ page }) => {
    await page.goto(PLAYGROUND_URL);
    const list = new EuiDescriptionListObject(
      page.locator('#storybook-root'),
      TEST_SUBJ
    );

    expect(await list.getEntries()).toHaveLength(3);
  });
});
