/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { FunctionComponent, HTMLAttributes } from 'react';
import { CommonProps } from '../common';
import classNames from 'classnames';

import { EuiStepProps, EuiStep } from './step';

export type EuiContainedStepProps = Omit<EuiStepProps, 'step'>;

export interface EuiStepsProps
  extends CommonProps,
    HTMLAttributes<HTMLDivElement> {
  /**
   * Steps to render, each an `EuiStep` props object without `step`. Numbers follow the array order, starting at `firstStepNumber`.
   */
  steps: EuiContainedStepProps[];
  /**
   * Number of the first step. Later steps count up from it.
   */
  firstStepNumber?: number;
  /**
   * HTML tag that wraps each step title, for example `h2`. Pick the level that fits the page's heading order.
   */
  headingElement?: string;
  /**
   * Title sizing equivalent to **EuiTitle**, but only `m`, `s`, `xs` font sizes.
   * The `xxs` size reduces the size of the accompanying step indicator, but not the title itself.
   * @default s
   */
  titleSize?: EuiStepProps['titleSize'];
}

function renderSteps(
  steps: EuiContainedStepProps[],
  firstStepNumber: number,
  headingElement: string,
  titleSize?: EuiStepProps['titleSize']
) {
  return steps.map((step, index) => {
    const { className, children, title, status, ...rest } = step;

    return (
      <EuiStep
        className={className}
        key={index}
        headingElement={headingElement}
        step={firstStepNumber + index}
        title={title}
        titleSize={titleSize}
        status={status}
        {...rest}
      >
        {children}
      </EuiStep>
    );
  });
}

/**
 * A numbered list of steps that must be done in order.
 *
 * @example
 * ```tsx
 * <EuiSteps
 *   steps={[
 *     {
 *       title: 'Step 1',
 *       children: (
 *         <EuiText>
 *           <p>Do this first</p>
 *         </EuiText>
 *       ),
 *     },
 *     {
 *       title: 'Step 2',
 *       children: (
 *         <EuiText>
 *           <p>Then this</p>
 *         </EuiText>
 *       ),
 *     },
 *   ]}
 * />
 * ```
 * @see {@link https://eui.elastic.co/docs/components/steps/|EuiSteps documentation}
 * @see {@link https://eui.elastic.co/docs/components/steps.md|EuiSteps documentation as Markdown, for agents}
 */
export const EuiSteps: FunctionComponent<EuiStepsProps> = ({
  className,
  firstStepNumber = 1,
  headingElement = 'p',
  titleSize,
  steps,
  ...rest
}) => {
  const classes = classNames('euiSteps', className);

  return (
    <div className={classes} {...rest}>
      {renderSteps(steps, firstStepNumber, headingElement, titleSize)}
    </div>
  );
};
