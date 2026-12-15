/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */
import { test, expect } from '@playwright/test';

import { EuiStepsObject } from './object';
import { storyUrl } from '../../../storybook';

/**
 * Validates `EuiStepsObject` against the live component in EUI Storybook.
 * The Playground story renders eight steps, one per status plus one without.
 */

const TEST_SUBJ = 'testSteps';

const PLAYGROUND_URL = storyUrl(
  'navigation-euisteps-euisteps--playground',
  `data-test-subj:${TEST_SUBJ}`
);

test.describe('EuiStepsObject', () => {
  test('getSteps reads the titles in order', async ({ page }) => {
    await page.goto(PLAYGROUND_URL);
    const steps = new EuiStepsObject(page, TEST_SUBJ);

    expect(await steps.getSteps()).toEqual([
      'Step 1',
      'Step 2',
      'Step 3',
      'Step 4',
      'Step 5',
      'Step 6',
      'Step 7',
      'Step 8',
    ]);
  });

  test('getStatus reads every status', async ({ page }) => {
    await page.goto(PLAYGROUND_URL);
    const steps = new EuiStepsObject(page, TEST_SUBJ);

    expect(await steps.getStatus('Step 1')).toBeNull();
    expect(await steps.getStatus('Step 2')).toBe('current');
    expect(await steps.getStatus('Step 3')).toBe('complete');
    expect(await steps.getStatus('Step 4')).toBe('incomplete');
    expect(await steps.getStatus('Step 5')).toBe('warning');
    expect(await steps.getStatus('Step 6')).toBe('danger');
    expect(await steps.getStatus('Step 7')).toBe('loading');
    expect(await steps.getStatus('Step 8')).toBe('disabled');
  });

  test('step and content match the exact title, also from a Locator scope', async ({
    page,
  }) => {
    await page.goto(PLAYGROUND_URL);
    const steps = new EuiStepsObject(
      page.locator('#storybook-root'),
      TEST_SUBJ
    );

    await expect(steps.step('Step 1')).toHaveCount(1);
    await expect(steps.content('Step 1')).toHaveText('lorem ipsum');
    await expect(steps.step('Step')).toHaveCount(0);
  });
});
