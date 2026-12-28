/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

/**
 * Stable selectors for
 * {@link https://eui.elastic.co/docs/components/forms/text/inline-edit/|EuiInlineEditText and EuiInlineEditTitle}.
 * `*_SELECTOR` values are CSS, `*_TEST_SUBJ` values are `data-test-subj` names EUI sets itself.
 */
export const EuiInlineEditSelectors = {
  /** The `<div>` carrying the consumer's `data-test-subj`, shared by text and title. */
  ROOT_SELECTOR: '.euiInlineEdit',
  /** The read mode button showing the value. Absent while editing. */
  READ_MODE_BUTTON_TEST_SUBJ: 'euiInlineReadModeButton',
  /** The edit mode text input. */
  INPUT_TEST_SUBJ: 'euiInlineEditModeInput',
  /** The edit mode save button. */
  SAVE_BUTTON_TEST_SUBJ: 'euiInlineEditModeSaveButton',
  /** The edit mode cancel button. */
  CANCEL_BUTTON_TEST_SUBJ: 'euiInlineEditModeCancelButton',
};
