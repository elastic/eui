/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, {
  FunctionComponent,
  LabelHTMLAttributes,
  HTMLAttributes,
} from 'react';
import classNames from 'classnames';

import { useEuiMemoizedStyles } from '../../../services';
import { CommonProps, ExclusiveUnion } from '../../common';

import { euiFormLabelStyles } from './form_label.styles';

interface EuiFormLabelCommonProps {
  /**
   * Adds the `euiFormLabel-isFocused` class, which has no built-in styles. Use it as a hook for custom styles.
   */
  isFocused?: boolean;
  /**
   * Shows the label text in the `danger` color.
   */
  isInvalid?: boolean;
  /**
   * Keeps the default cursor instead of the pointer shown on labels with `htmlFor`.
   */
  isDisabled?: boolean;
  /**
   * Element to render. Use `legend` as the first child of a `fieldset`, and `span` for text that is not tied to a control. A `label` without `htmlFor` renders as a `span`.
   */
  type?: 'label' | 'legend' | 'span';
}

export type _EuiFormLabelProps = {
  type?: 'label';
} & EuiFormLabelCommonProps &
  CommonProps &
  LabelHTMLAttributes<HTMLLabelElement>;

export type _EuiFormLegendProps = {
  type: 'legend';
} & EuiFormLabelCommonProps &
  CommonProps &
  HTMLAttributes<HTMLLegendElement>;

export type _EuiFormLabelSpanProps = {
  type: 'span';
} & EuiFormLabelCommonProps &
  CommonProps &
  HTMLAttributes<HTMLSpanElement>;

export type EuiFormLabelProps = ExclusiveUnion<
  ExclusiveUnion<_EuiFormLabelProps, _EuiFormLegendProps>,
  _EuiFormLabelSpanProps
>;

/**
 * Text label for a form control, rendered as a `label`, `legend` or `span`.
 *
 * @example
 * ```tsx
 * <EuiFormLabel>form label</EuiFormLabel>
 * ```
 * @see {@link https://eui.elastic.co/docs/components/form-label/|EuiFormLabel documentation}
 * @see {@link https://eui.elastic.co/docs/components/form-label.md|EuiFormLabel documentation as Markdown, for agents}
 */
export const EuiFormLabel: FunctionComponent<EuiFormLabelProps> = ({
  type = 'label',
  isFocused,
  isInvalid,
  isDisabled,
  children,
  className,
  htmlFor,
  ...rest
}: EuiFormLabelProps) => {
  const styles = useEuiMemoizedStyles(euiFormLabelStyles);
  const cssStyles = [
    styles.euiFormLabel,
    !isDisabled && styles.notDisabled,
    isInvalid && styles.invalid,
  ];

  const classes = classNames('euiFormLabel', className, {
    'euiFormLabel-isFocused': isFocused,
    'euiFormLabel-isInvalid': isInvalid,
    'euiFormLabel-isDisabled': isDisabled,
  });

  if (type === 'legend') {
    return (
      <legend
        css={cssStyles}
        className={classes}
        {...(rest as HTMLAttributes<HTMLLegendElement>)}
      >
        {children}
      </legend>
    );
  } else if (type === 'span' || !htmlFor) {
    return (
      <span
        css={cssStyles}
        className={classes}
        {...(rest as HTMLAttributes<HTMLSpanElement>)}
      >
        {children}
      </span>
    );
  } else {
    return (
      <label
        css={cssStyles}
        className={classes}
        htmlFor={htmlFor}
        {...(rest as LabelHTMLAttributes<HTMLLabelElement>)}
      >
        {children}
      </label>
    );
  }
};
