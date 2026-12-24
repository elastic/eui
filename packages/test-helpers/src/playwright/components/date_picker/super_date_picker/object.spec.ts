/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import { test, expect } from '@playwright/test';

import { EuiSuperDatePickerObject } from './object';
import { storyUrl } from '../../../../storybook';

/**
 * Validates `EuiSuperDatePickerObject` against the live component in EUI
 * Storybook. The Playground story starts at "Last 15 minutes", applies
 * changes through its update button and offers one commonly used range,
 * "Today". Dates use `MMM D, YYYY @ HH:mm:ss.SSS`.
 */

const TEST_SUBJ = 'testSuperDatePicker';

const PLAYGROUND_URL = storyUrl(
  'forms-euisuperdatepicker-euisuperdatepicker--playground',
  `data-test-subj:${TEST_SUBJ}`
);

const START = 'Jan 1, 2025 @ 00:00:00.000';
const END = 'Jan 2, 2025 @ 12:30:00.000';

test.describe('EuiSuperDatePickerObject', () => {
  test('getText reads the pretty duration', async ({ page }) => {
    await page.goto(PLAYGROUND_URL);
    const datePicker = new EuiSuperDatePickerObject(page, TEST_SUBJ);

    expect(await datePicker.getText()).toBe('Last 15 minutes');
    expect(await datePicker.needsUpdating()).toBe(false);
  });

  test('getRange shows the start and end buttons', async ({ page }) => {
    await page.goto(PLAYGROUND_URL);
    const datePicker = new EuiSuperDatePickerObject(page, TEST_SUBJ);

    expect(await datePicker.getRange()).toEqual({
      start: '~ 15 minutes ago',
      end: 'now',
    });
    expect(await datePicker.getText()).toBe('~ 15 minutes ago → now');
  });

  test('setQuickRange applies a commonly used range', async ({ page }) => {
    await page.goto(PLAYGROUND_URL);
    const datePicker = new EuiSuperDatePickerObject(page, TEST_SUBJ);

    await datePicker.setQuickRange('Today');

    expect(await datePicker.getText()).toBe('Today');
    expect(await datePicker.quickMenu).not.toBeVisible();
  });

  test('setAbsoluteRange types both dates and applies them', async ({
    page,
  }) => {
    await page.goto(PLAYGROUND_URL);
    const datePicker = new EuiSuperDatePickerObject(page, TEST_SUBJ);

    await datePicker.setAbsoluteRange(START, END);

    expect(await datePicker.getRange()).toEqual({ start: START, end: END });
    expect(await datePicker.needsUpdating()).toBe(false);
  });

  test('needsUpdating is true until the update button is pressed', async ({
    page,
  }) => {
    await page.goto(PLAYGROUND_URL);
    const datePicker = new EuiSuperDatePickerObject(page, TEST_SUBJ);

    // revealing the dates opens the start popover, type a new start there
    await datePicker.showDatesButton.click();
    await page.getByTestId('superDatePickerAbsoluteTab').click();
    const input = page.getByTestId('superDatePickerAbsoluteDateInput');
    await input.clear();
    await input.pressSequentially(START);
    await input.press('Enter');
    await page.keyboard.press('Escape');

    expect(await datePicker.needsUpdating()).toBe(true);
    await expect(datePicker.applyButton).toHaveText('Update');

    await datePicker.refresh();

    expect(await datePicker.needsUpdating()).toBe(false);
    expect((await datePicker.getRange()).start).toBe(START);
  });

  test('refresh presses the update button from a Locator scope', async ({
    page,
  }) => {
    await page.goto(PLAYGROUND_URL);
    const datePicker = new EuiSuperDatePickerObject(
      page.locator('#storybook-root'),
      TEST_SUBJ
    );
    await datePicker.applyButton.evaluate((button) => {
      button.addEventListener('click', () => {
        document.body.dataset.refreshed = 'true';
      });
    });

    await expect(datePicker.applyButton).toHaveText('Refresh');
    await datePicker.refresh();

    await expect(page.locator('body')).toHaveAttribute(
      'data-refreshed',
      'true'
    );
    expect(await datePicker.getText()).toBe('Last 15 minutes');
  });
});
