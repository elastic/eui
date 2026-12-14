/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import { test, expect } from '@playwright/test';

import { EuiInlineEditObject } from './object';
import { storyUrl } from '../../../storybook';

/**
 * Validates `EuiInlineEditObject` against the live components in EUI
 * Storybook. Text and title share the same markup, so most cases run on text.
 */

const TEST_SUBJ = 'testInlineEdit';

const TEXT_URL = storyUrl(
  'forms-euiinlineedittext--playground',
  `data-test-subj:${TEST_SUBJ}`
);
const TEXT_EDIT_MODE_URL = storyUrl(
  'forms-euiinlineedittext--edit-mode',
  `data-test-subj:${TEST_SUBJ}`
);
const TITLE_URL = storyUrl(
  'forms-euiinlineedittitle--playground',
  `data-test-subj:${TEST_SUBJ}`
);

test.describe('EuiInlineEditObject', () => {
  test('getText and isEditing read the read mode state', async ({ page }) => {
    await page.goto(TEXT_URL);
    const inlineEdit = new EuiInlineEditObject(page, TEST_SUBJ);

    expect(await inlineEdit.isEditing()).toBe(false);
    expect(await inlineEdit.getText()).toBe('Hello World!');
  });

  test('edit replaces the value and saves', async ({ page }) => {
    await page.goto(TEXT_URL);
    const inlineEdit = new EuiInlineEditObject(page, TEST_SUBJ);

    await inlineEdit.edit('Goodbye');

    expect(await inlineEdit.isEditing()).toBe(false);
    expect(await inlineEdit.getText()).toBe('Goodbye');
  });

  test('cancel discards the pending edit', async ({ page }) => {
    await page.goto(TEXT_URL);
    const inlineEdit = new EuiInlineEditObject(page, TEST_SUBJ);

    await inlineEdit.activate();
    expect(await inlineEdit.isEditing()).toBe(true);
    await inlineEdit.input.fill('Discarded');
    expect(await inlineEdit.getText()).toBe('Discarded');

    await inlineEdit.cancel();

    expect(await inlineEdit.isEditing()).toBe(false);
    expect(await inlineEdit.getText()).toBe('Hello World!');
  });

  test('edit works when the component starts in edit mode', async ({
    page,
  }) => {
    await page.goto(TEXT_EDIT_MODE_URL);
    const inlineEdit = new EuiInlineEditObject(page, TEST_SUBJ);

    expect(await inlineEdit.isEditing()).toBe(true);
    await inlineEdit.edit('Saved');

    expect(await inlineEdit.getText()).toBe('Saved');
  });

  test('works on EuiInlineEditTitle from a Locator scope', async ({ page }) => {
    await page.goto(TITLE_URL);
    const inlineEdit = new EuiInlineEditObject(
      page.locator('#storybook-root'),
      TEST_SUBJ
    );

    expect(await inlineEdit.getText()).toBe('Hello World!');
    await inlineEdit.edit('New title');
    expect(await inlineEdit.getText()).toBe('New title');
  });
});
