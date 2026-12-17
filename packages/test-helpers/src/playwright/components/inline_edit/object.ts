/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import type { Locator } from '@playwright/test';

import { BaseObject, type ObjectScope } from '../../base_object';
import { EuiInlineEditSelectors } from '../../../components/inline_edit/selectors';

/**
 * Playwright Component Object for {@link
 * https://eui.elastic.co/docs/components/forms/text/inline-edit/ EuiInlineEditText and EuiInlineEditTitle}.
 *
 * `testSubj` must be set on the inline edit component itself, EUI spreads it
 * onto the wrapper `<div>`. Both variants share the same markup.
 */
export class EuiInlineEditObject extends BaseObject {
  /** The read mode button showing the value. Absent while editing. */
  readonly readModeButton: Locator;
  /** The edit mode text input, located by role so an `inputProps` test subject override still works. Absent in read mode. */
  readonly input: Locator;
  /** The edit mode save button. */
  readonly saveButton: Locator;
  /** The edit mode cancel button. */
  readonly cancelButton: Locator;

  constructor(
    scope: ObjectScope,
    testSubj: string,
    componentSelector = EuiInlineEditSelectors.ROOT_SELECTOR
  ) {
    super(scope, testSubj, componentSelector);
    this.readModeButton = this.root.getByTestId(
      EuiInlineEditSelectors.READ_MODE_BUTTON_TEST_SUBJ
    );
    this.input = this.root.getByRole('textbox');
    this.saveButton = this.root.getByTestId(
      EuiInlineEditSelectors.SAVE_BUTTON_TEST_SUBJ
    );
    this.cancelButton = this.root.getByTestId(
      EuiInlineEditSelectors.CANCEL_BUTTON_TEST_SUBJ
    );
  }

  /** Whether the input is shown instead of the read mode button. */
  async isEditing(): Promise<boolean> {
    await this.root.waitFor({ state: 'attached' });
    return (await this.input.count()) > 0;
  }

  /** The value shown in read mode, or the current input value while editing. */
  async getText(): Promise<string> {
    if (await this.isEditing()) {
      return this.input.inputValue();
    }
    return (await this.readModeButton.innerText()).trim();
  }

  /** Switches to edit mode. No-op when already editing. */
  async activate(): Promise<void> {
    if (await this.isEditing()) {
      return;
    }
    await this.readModeButton.click();
    await this.input.waitFor({ state: 'visible' });
  }

  /** Switches to edit mode, replaces the value and saves. */
  async edit(text: string): Promise<void> {
    await this.activate();
    await this.input.fill(text);
    await this.saveButton.click();
  }

  /** Discards the pending edit and returns to read mode. */
  async cancel(): Promise<void> {
    await this.cancelButton.click();
    await this.readModeButton.waitFor({ state: 'visible' });
  }
}
