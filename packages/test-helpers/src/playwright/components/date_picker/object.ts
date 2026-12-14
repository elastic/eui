/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import type { Locator } from '@playwright/test';

import { BaseObject, type ObjectScope } from '../../base_object';
import { EuiDatePickerSelectors } from '../../../components/date_picker/selectors';

/**
 * Playwright Component Object for {@link
 * https://eui.elastic.co/docs/components/forms/date-and-time/date-picker/ EuiDatePicker}.
 *
 * `testSubj` must be set on `EuiDatePicker` itself. EUI spreads it onto the
 * wrapper `<span>` and derives `<testSubj>-input`, `<testSubj>-popover` and
 * `<testSubj>-clear` for the parts.
 */
export class EuiDatePickerObject extends BaseObject {
  /** The text input showing the formatted date. */
  readonly input: Locator;
  /** The calendar popover, rendered in a portal. Present only while open. */
  readonly popover: Locator;
  /** The clear button. Present only with a value and an `onClear` handler. */
  readonly clearButton: Locator;

  constructor(
    scope: ObjectScope,
    testSubj: string,
    componentSelector = EuiDatePickerSelectors.ROOT_SELECTOR
  ) {
    super(scope, testSubj, componentSelector);
    this.input = this.root.getByTestId(`${testSubj}-input`);
    this.popover = this.root.page().getByTestId(`${testSubj}-popover`);
    this.clearButton = this.root.getByTestId(`${testSubj}-clear`);
  }

  /** The formatted date in the input, empty when nothing is selected. */
  async getDate(): Promise<string> {
    return this.input.inputValue();
  }

  /** Types a date in the input's `dateFormat`, commits it and closes the calendar. */
  async setDate(text: string): Promise<void> {
    await this.input.fill(text);
    await this.input.press('Enter');
    await this.input.press('Escape');
  }

  /** Clears the selection through the clear button. */
  async clear(): Promise<void> {
    await this.clearButton.click();
  }

  /** Whether the calendar popover is open. */
  async isOpen(): Promise<boolean> {
    return this.popover.isVisible();
  }
}
