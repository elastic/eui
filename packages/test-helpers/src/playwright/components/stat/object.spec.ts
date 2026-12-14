/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import { test, expect } from '@playwright/test';

import { EuiStatObject } from './object';
import { storyUrl } from '../../../storybook';

/**
 * Validates `EuiStatObject` against the live component in EUI Storybook.
 */

const TEST_SUBJ = 'testStat';

const PLAYGROUND_URL = storyUrl(
  'display-euistat--playground',
  `data-test-subj:${TEST_SUBJ}`
);

test.describe('EuiStatObject', () => {
  test('getTitle and getDescription read the value and the label', async ({
    page,
  }) => {
    await page.goto(PLAYGROUND_URL);
    const stat = new EuiStatObject(page, TEST_SUBJ);

    expect(await stat.getTitle()).toBe('999,999');
    expect(await stat.getDescription()).toBe('description');
  });

  test('getTitle reads the placeholder while loading', async ({ page }) => {
    await page.goto(`${PLAYGROUND_URL};isLoading:!true`);
    const stat = new EuiStatObject(page, TEST_SUBJ);

    expect(await stat.getTitle()).toBe('--');
  });

  test('works from a Locator scope', async ({ page }) => {
    await page.goto(PLAYGROUND_URL);
    const stat = new EuiStatObject(page.locator('#storybook-root'), TEST_SUBJ);

    expect(await stat.getTitle()).toBe('999,999');
  });
});
