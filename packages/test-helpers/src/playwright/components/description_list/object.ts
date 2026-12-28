/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import type { Locator } from '@playwright/test';

import { BaseObject, type ObjectScope } from '../../base_object';
import { EuiDescriptionListSelectors } from '../../../components/description_list/selectors';

/** One `<dt>` and its `<dd>`. */
export interface EuiDescriptionListEntry {
  title: string;
  description: string;
}

/**
 * Playwright Component Object for {@link
 * https://eui.elastic.co/docs/components/display/description-list/ EuiDescriptionList}.
 *
 * `testSubj` must be set on `EuiDescriptionList` itself, EUI spreads it onto
 * the `<dl>`. Entries are addressed by their exact title.
 */
export class EuiDescriptionListObject extends BaseObject {
  constructor(
    scope: ObjectScope,
    testSubj: string,
    componentSelector = EuiDescriptionListSelectors.ROOT_SELECTOR
  ) {
    super(scope, testSubj, componentSelector);
  }

  /** The `<dd>` that follows the `<dt>` with exactly this title. */
  description(title: string): Locator {
    return this.root
      .locator(EuiDescriptionListSelectors.TITLE_SELECTOR, {
        hasText: exact(title),
      })
      .locator(`xpath=following-sibling::dd[1]`);
  }

  /** The text of the `<dd>` that follows the `<dt>` with exactly this title. */
  async getDescription(title: string): Promise<string> {
    return (await this.description(title).innerText()).trim();
  }

  /** All title and description pairs, in order. */
  async getEntries(): Promise<EuiDescriptionListEntry[]> {
    await this.root.waitFor({ state: 'attached' });
    const titles = await this.root
      .locator(EuiDescriptionListSelectors.TITLE_SELECTOR)
      .allInnerTexts();
    const descriptions = await this.root
      .locator(EuiDescriptionListSelectors.DESCRIPTION_SELECTOR)
      .allInnerTexts();
    return titles.map((title, index) => ({
      title: title.trim(),
      description: (descriptions[index] ?? '').trim(),
    }));
  }
}

const exact = (text: string): RegExp =>
  new RegExp(`^\\s*${text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*$`);
