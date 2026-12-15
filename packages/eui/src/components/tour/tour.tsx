/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import { FunctionComponent, ReactElement } from 'react';
import { useEuiTour, EuiStatelessTourSteps } from './useEuiTour';
import { EuiTourStepProps } from './tour_step';
import { EuiTourActions, EuiTourState } from './types';

export interface EuiTourProps {
  /**
   * Render function called with the step props, tour actions and current state. Must return a single element.
   * Spread each entry of `steps` onto an `EuiTourStep`.
   */
  children: (
    steps: EuiTourStepProps[],
    actions: EuiTourActions,
    state: EuiTourState
  ) => ReactElement;
  /**
   * Step definitions, one per `EuiTourStep`. `isStepOpen`, `minWidth`, `onFinish`, `stepsTotal` and `subtitle` are overridden from the tour state.
   */
  steps: EuiStatelessTourSteps;
  /**
   * Initial tour state: the current step, whether the tour is active, the popover width and the subtitle.
   */
  initialState: EuiTourState;
}

/**
 * Keeps the state of a guided tour and passes the `EuiTourStep` props, actions and state to its `children` render function.
 *
 * @see {@link https://eui.elastic.co/docs/components/tour/|EuiTour documentation}
 * @see {@link https://eui.elastic.co/docs/components/tour.md|EuiTour documentation as Markdown, for agents}
 */
export const EuiTour: FunctionComponent<EuiTourProps> = ({
  children,
  steps,
  initialState,
}) => {
  const [stepProps, actions, state] = useEuiTour(steps, initialState);
  return children(stepProps, actions, state);
};
