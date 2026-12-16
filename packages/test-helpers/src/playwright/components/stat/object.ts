/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import { BaseObject, type ObjectScope } from '../../base_object';
import { EuiStatSelectors } from '../../../components/stat/selectors';

/**
 * Playwright Component Object for {@link
 * https://eui.elastic.co/docs/components/display/stat/ EuiStat}.
 *
 * `testSubj` must be set on `EuiStat` itself, EUI spreads it onto the
 * wrapper `<div>`.
 */
export class EuiStatObject extends BaseObject {
  constructor(
    scope: ObjectScope,
    testSubj: string,
    componentSelector = EuiStatSelectors.ROOT_SELECTOR
  ) {
    super(scope, testSubj, componentSelector);
  }

  /** The big value. `--` while `isLoading`. */
  async getTitle(): Promise<string> {
    return (
      await this.root.locator(EuiStatSelectors.TITLE_SELECTOR).innerText()
    ).trim();
  }

  /** The label next to the value. */
  async getDescription(): Promise<string> {
    return (
      await this.root.locator(EuiStatSelectors.DESCRIPTION_SELECTOR).innerText()
    ).trim();
  }
}
