/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */
/**
 * Stable selectors for
 * {@link https://eui.elastic.co/docs/components/navigation/steps/|EuiSteps}.
 * `*_SELECTOR` values are CSS, `*_TEST_SUBJ` values are `data-test-subj` names EUI sets itself.
 */
export const EuiStepsSelectors = {
  /** The wrapper carrying the consumer's `data-test-subj`. */
  ROOT_SELECTOR: '.euiSteps',

  /** One step, the wrapper around its number, title and content. */
  STEP_SELECTOR: '.euiStep',

  /** The title heading of a step. */
  TITLE_SELECTOR: '.euiStep__title',

  /** The number or status icon of a step. Its accessible text names the status. */
  NUMBER_SELECTOR: '.euiStepNumber',

  /** The content below the title of a step. */
  CONTENT_SELECTOR: '.euiStep__content',
};
