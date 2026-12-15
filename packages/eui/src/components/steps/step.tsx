/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import classNames from 'classnames';
import React, {
  createElement,
  FunctionComponent,
  HTMLAttributes,
  ReactNode,
} from 'react';
import { CommonProps } from '../common';
import { EuiTitle, EuiTitleProps } from '../title';
import { EuiStepNumber, EuiStepStatus } from './step_number';
import { useEuiMemoizedStyles } from '../../services';
import {
  euiStepStyles,
  euiStepContentStyles,
  euiStepTitleStyles,
} from './step.styles';

export interface EuiStepInterface {
  /**
   * Content rendered below the step title.
   */
  children: ReactNode;
  /**
   * HTML tag that wraps the step title, for example `h2`. Pick the level that fits the page's heading order.
   */
  headingElement?: string;
  /**
   * Number shown in the step indicator. Replaced by an icon or spinner for the `loading`, `warning`, `danger` and `complete` statuses.
   */
  step?: number;
  /**
   * Text of the step heading, rendered in the element set by `headingElement`.
   */
  title: string;
  /**
   * Changes the step indicator and its screen reader text. `loading` shows a spinner, `complete`, `warning` and `danger` show an icon, and `disabled` also dims the title.
   */
  status?: EuiStepStatus;
  /**
   * Title sizing equivalent to **EuiTitle**, but only `m`, `s`, `xs` font sizes.
   * The `xxs` size reduces the size of the accompanying step indicator, but not the title itself.
   * @default s
   */
  titleSize?: Extract<EuiTitleProps['size'], 'xxs' | 'xs' | 's' | 'm'>;
}

export type EuiStepProps = CommonProps &
  Omit<HTMLAttributes<HTMLDivElement>, 'title'> &
  EuiStepInterface;

/**
 * A single numbered step with a title and content.
 *
 * @see {@link https://eui.elastic.co/docs/components/steps/|EuiStep documentation}
 * @see {@link https://eui.elastic.co/docs/components/steps.md|EuiStep documentation as Markdown, for agents}
 */
export const EuiStep: FunctionComponent<EuiStepProps> = ({
  className,
  children,
  headingElement = 'p',
  step = 1,
  title,
  titleSize = 's',
  status,
  ...rest
}) => {
  const classes = classNames('euiStep', className);

  const styles = useEuiMemoizedStyles(euiStepStyles);
  const cssStyles = [styles.euiStep, styles[titleSize]];

  const contentStyles = useEuiMemoizedStyles(euiStepContentStyles);
  const cssContentStyles = [
    contentStyles.euiStep__content,
    contentStyles[titleSize],
  ];

  const titleStyles = useEuiMemoizedStyles(euiStepTitleStyles);
  const cssStepTitleStyles = [
    titleStyles.euiStep__title,
    status === 'disabled' && titleStyles.isDisabled,
    titleStyles[titleSize],
  ];
  const cssTitleWrapperStyles = titleStyles.euiStep__titleWrapper;

  return (
    <div className={classes} css={cssStyles} {...rest}>
      <div className="euiStep__titleWrapper" css={cssTitleWrapperStyles}>
        <EuiStepNumber
          number={step}
          status={status}
          titleSize={titleSize === 'xxs' ? 'none' : titleSize}
        />
        <EuiTitle
          size={titleSize === 'xxs' ? 'xs' : titleSize}
          className="euiStep__title"
          css={cssStepTitleStyles}
        >
          {createElement(headingElement, null, title)}
        </EuiTitle>
      </div>

      <div className="euiStep__content" css={cssContentStyles}>
        {children}
      </div>
    </div>
  );
};
