/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import { test, expect } from '@playwright/test';

import { EuiDatePickerObject } from './object';
import { storyUrl } from '../../../storybook';

/**
 * Validates `EuiDatePickerObject` against the live component in EUI Storybook.
 * The Playground story selects March 19, 2024 and formats it as `MM/DD/YYYY`.
 */

const TEST_SUBJ = 'testDatePicker';

const PLAYGROUND_URL = storyUrl(
  'forms-euidatepicker--playground',
  `data-test-subj:${TEST_SUBJ}`
);

test.describe('EuiDatePickerObject', () => {
  test('getDate reads the formatted date', async ({ page }) => {
    await page.goto(PLAYGROUND_URL);
    const datePicker = new EuiDatePickerObject(page, TEST_SUBJ);

    expect(await datePicker.getDate()).toBe('03/19/2024');
  });

  test('setDate commits a typed date and closes the calendar', async ({
    page,
  }) => {
    await page.goto(PLAYGROUND_URL);
    const datePicker = new EuiDatePickerObject(page, TEST_SUBJ);

    await datePicker.setDate('04/20/2024');

    expect(await datePicker.getDate()).toBe('04/20/2024');
    expect(await datePicker.isOpen()).toBe(false);
  });

  // The story's `onClear` is a Storybook action, so the value stays.
  test('clear clicks the clear button', async ({ page }) => {
    await page.goto(PLAYGROUND_URL);
    const datePicker = new EuiDatePickerObject(page, TEST_SUBJ);
    await datePicker.clearButton.evaluate((button) => {
      button.addEventListener('click', () => {
        document.body.dataset.cleared = 'true';
      });
    });

    await datePicker.clear();

    await expect(page.locator('body')).toHaveAttribute('data-cleared', 'true');
  });

  test('works from a Locator scope', async ({ page }) => {
    await page.goto(PLAYGROUND_URL);
    const datePicker = new EuiDatePickerObject(
      page.locator('#storybook-root'),
      TEST_SUBJ
    );

    await datePicker.input.click();
    expect(await datePicker.isOpen()).toBe(true);
    expect(await datePicker.getDate()).toBe('03/19/2024');
  });
});
