/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import classNames from 'classnames';
import React, { FunctionComponent, OlHTMLAttributes } from 'react';
import { CommonProps } from '../common';
import { useEuiMemoizedStyles } from '../../services';
import { EuiStepHorizontal, EuiStepHorizontalProps } from './step_horizontal';
import { euiStepsHorizontalStyles } from './steps_horizontal.styles';

export const SIZES = ['xs', 's', 'm'] as const;
export type EuiStepsHorizontalSizes = (typeof SIZES)[number];

export interface EuiStepsHorizontalProps
  extends OlHTMLAttributes<HTMLOListElement>,
    CommonProps {
  /**
   * An array of `EuiStepHorizontal` objects excluding the `step` prop
   */
  steps: Array<Omit<EuiStepHorizontalProps, 'step'>>;
  /**
   * Size of the step number and title. `xs` hides the step number. Passed to every step unless the step sets its own `size`.
   */
  size?: EuiStepsHorizontalSizes;
}

/**
 * A horizontal list of numbered steps that can be clicked to navigate between them.
 *
 * @example
 * ```tsx
 * <EuiStepsHorizontal
 *   steps={[
 *     { title: 'Completed step 1', status: 'complete', onClick: () => {} },
 *     { title: 'Selected step 2', status: 'current', onClick: () => {} },
 *     { title: 'Incomplete step 3', onClick: () => {} },
 *     { title: 'Disabled step 4', status: 'disabled', onClick: () => {} },
 *   ]}
 * />
 * ```
 * @see {@link https://eui.elastic.co/docs/components/steps-horizontal/|EuiStepsHorizontal documentation}
 * @see {@link https://eui.elastic.co/docs/components/steps-horizontal.md|EuiStepsHorizontal documentation as Markdown, for agents}
 */
export const EuiStepsHorizontal: FunctionComponent<EuiStepsHorizontalProps> = ({
  className,
  steps,
  size = 'm',
  ...rest
}) => {
  const classes = classNames('euiStepsHorizontal', className);
  const styles = useEuiMemoizedStyles(euiStepsHorizontalStyles);
  const cssStyles = styles.euiStepsHorizontal;
  const cssItemStyles = styles.euiStepsHorizontal__item;

  return (
    <ol className={classes} css={cssStyles} {...rest}>
      {steps.map((stepProps, index) => {
        return (
          <li
            key={index}
            className="euiStepsHorizontal__item"
            css={cssItemStyles}
            aria-current={stepProps.status === 'current' ? 'step' : undefined}
          >
            <EuiStepHorizontal step={index + 1} size={size} {...stepProps} />
          </li>
        );
      })}
    </ol>
  );
};
