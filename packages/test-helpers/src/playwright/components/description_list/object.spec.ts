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
 * Storybook. The Playground story renders three seeded faker entries through
 * `listItems`. The Children story renders fixed title and description
 * children, with two titles that share a prefix.
 */

const TEST_SUBJ = 'testDescriptionList';

const PLAYGROUND_URL = storyUrl(
  'display-euidescriptionlist--playground',
  `data-test-subj:${TEST_SUBJ}`
);

const CHILDREN_URL = storyUrl(
  'display-euidescriptionlist--children',
  `data-test-subj:${TEST_SUBJ}`
);

const CHILDREN_ENTRIES = [
  { title: 'Name', description: 'First' },
  { title: 'Name 2', description: 'Second' },
  { title: 'Other', description: 'Third' },
];

test.describe('EuiDescriptionListObject', () => {
  test('getEntries reads listItems entries in order', async ({ page }) => {
    await page.goto(PLAYGROUND_URL);
    const list = new EuiDescriptionListObject(page, TEST_SUBJ);
    const root = page.getByTestId(TEST_SUBJ);
    await root.waitFor();

    const titles = await root.locator('dt').allInnerTexts();
    const descriptions = await root.locator('dd').allInnerTexts();
    const expected = titles.map((title, index) => ({
      title,
      description: descriptions[index],
    }));

    expect(expected).toHaveLength(3);
    expect(await list.getEntries()).toEqual(expected);
  });

  test('getEntries reads title and description children in order', async ({
    page,
  }) => {
    await page.goto(CHILDREN_URL);
    const list = new EuiDescriptionListObject(page, TEST_SUBJ);

    expect(await list.getEntries()).toEqual(CHILDREN_ENTRIES);
  });

  test('description and getDescription match the exact title', async ({
    page,
  }) => {
    await page.goto(CHILDREN_URL);
    const list = new EuiDescriptionListObject(page, TEST_SUBJ);

    await expect(list.description('Name')).toHaveText('First');
    expect(await list.getDescription('Name')).toBe('First');
    expect(await list.getDescription('Name 2')).toBe('Second');
  });

  test('works from a Locator scope', async ({ page }) => {
    await page.goto(CHILDREN_URL);
    const list = new EuiDescriptionListObject(
      page.locator('#storybook-root'),
      TEST_SUBJ
    );

    expect(await list.getEntries()).toHaveLength(3);
  });
});
