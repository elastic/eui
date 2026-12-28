/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */
import type { Locator } from '@playwright/test';

import { BaseObject, type ObjectScope } from '../../base_object';
import { EuiStepsSelectors } from '../../../components/steps/selectors';

/** The `status` prop of a step. `null` when the step has none. */
export type EuiStepsStatus =
  | 'incomplete'
  | 'disabled'
  | 'loading'
  | 'warning'
  | 'danger'
  | 'complete'
  | 'current';

/**
 * EUI names the status only in the accessible text of the step number, the
 * screen reader label or the icon label. Matched on the default English strings.
 */
const STATUS_PATTERNS: ReadonlyArray<[RegExp, EuiStepsStatus]> = [
  [/is complete/, 'complete'],
  [/has warnings/, 'warning'],
  [/has errors/, 'danger'],
  [/is incomplete/, 'incomplete'],
  [/is disabled/, 'disabled'],
  [/is loading/, 'loading'],
  [/^Current step/, 'current'],
];

/**
 * Playwright Component Object for
 * {@link https://eui.elastic.co/docs/components/navigation/steps/|EuiSteps}.
 * Steps are addressed by their exact title.
 */
export class EuiStepsObject extends BaseObject {
  constructor(
    scope: ObjectScope,
    testSubj: string,
    componentSelector = EuiStepsSelectors.ROOT_SELECTOR
  ) {
    super(scope, testSubj, componentSelector);
  }

  /** The step with exactly this title. */
  step(title: string): Locator {
    return this.root.locator(EuiStepsSelectors.STEP_SELECTOR).filter({
      has: this.root
        .page()
        .locator(EuiStepsSelectors.TITLE_SELECTOR, { hasText: exact(title) }),
    });
  }

  /** The content below the title of the step with exactly this title. */
  content(title: string): Locator {
    return this.step(title).locator(EuiStepsSelectors.CONTENT_SELECTOR);
  }

  /** The titles of all steps, in order. */
  async getSteps(): Promise<string[]> {
    await this.root.waitFor({ state: 'attached' });
    const titles = await this.root
      .locator(EuiStepsSelectors.TITLE_SELECTOR)
      .allInnerTexts();
    return titles.map((title) => title.trim());
  }

  /** The status of the step with exactly this title, `null` when it has none. */
  async getStatus(title: string): Promise<EuiStepsStatus | null> {
    const text = await this.step(title)
      .locator(EuiStepsSelectors.NUMBER_SELECTOR)
      .evaluate((number) =>
        [
          number.textContent ?? '',
          ...Array.from(number.querySelectorAll('[aria-label]')).map(
            (labelled) => labelled.getAttribute('aria-label') ?? ''
          ),
        ].join(' ')
      );
    const match = STATUS_PATTERNS.find(([pattern]) => pattern.test(text));
    return match ? match[1] : null;
  }
}

const exact = (text: string): RegExp =>
  new RegExp(`^\\s*${text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*$`);
