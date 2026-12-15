/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, {
  ButtonHTMLAttributes,
  HTMLAttributes,
  MouseEventHandler,
  ReactNode,
  FunctionComponent,
} from 'react';
import classNames from 'classnames';

import { useEuiMemoizedStyles } from '../../services';
import { CommonProps, ExclusiveUnion } from '../common';
import { EuiIcon } from '../icon';
import { useEuiI18n } from '../i18n';

import {
  euiExpressionStyles,
  euiExpressionDescriptionStyles,
  euiExpressionValueStyles as valueStyles,
  euiExpressionIconStyles,
} from './expression.styles';

export const COLORS = [
  'subdued',
  'primary',
  'success',
  'accent',
  'warning',
  'danger',
] as const;

export type ExpressionColor = (typeof COLORS)[number];

export type EuiExpressionProps = CommonProps & {
  /**
   * Leading part of the expression, shown in `color` and uppercase unless `uppercase` is `false`.
   */
  description: ReactNode;
  /**
   * Props for the description `<span>`. `className` and `css` are merged with the built-in ones.
   */
  descriptionProps?: CommonProps & HTMLAttributes<HTMLSpanElement>;
  /**
   * Trailing part of the expression, shown after the description in the default text color. Not rendered when empty.
   */
  value?: ReactNode;
  /**
   * Props for the value `<span>`. `className` and `css` are merged with the built-in ones.
   */
  valueProps?: CommonProps & HTMLAttributes<HTMLSpanElement>;
  /**
   * Color of the `description` text, the focus background and the active border. The description turns `danger` when `isInvalid`.
   */
  color?: ExpressionColor;
  /**
   * Transforms the `description` text to uppercase.
   */
  uppercase?: boolean;
  /**
   * Makes the bottom border solid, in the expression's `color`.
   */
  isActive?: boolean;
  /**
   * Renders the expression as a `<button>` with an editable-style bottom border, and called when it is clicked.
   */
  onClick?: MouseEventHandler<HTMLButtonElement>;
  /**
   * `inline` flows with surrounding text. `columns` shows the description and value as two columns on a full-width row.
   */
  display?: 'inline' | 'columns';
  /**
   * Shows the description in the `danger` color and adds a warning icon.
   */
  isInvalid?: boolean;
  /**
   * Width of the description when `display` is `columns`. A number is in `px`, a string accepts any CSS size. Defaults to `20%`.
   */
  descriptionWidth?: number | string;
  /**
   * How long text is handled. `break-word` wraps it onto new lines, `truncate` cuts it off with an ellipsis.
   */
  textWrap?: 'break-word' | 'truncate';
};

type Buttonlike = EuiExpressionProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'value'> & {
    onClick: MouseEventHandler<HTMLButtonElement>;
  };

type Spanlike = EuiExpressionProps &
  Omit<HTMLAttributes<HTMLSpanElement>, 'value'>;

/**
 * Shows a description and value pair, such as a query condition, that can be clickable to edit.
 *
 * @example
 * ```tsx
 * <EuiExpression description="Hello" value="World" />
 * ```
 * @see {@link https://eui.elastic.co/docs/components/expression/|EuiExpression documentation}
 * @see {@link https://eui.elastic.co/docs/components/expression.md|EuiExpression documentation as Markdown, for agents}
 */
export const EuiExpression: FunctionComponent<
  ExclusiveUnion<Buttonlike, Spanlike>
> = ({
  className,
  description,
  descriptionProps,
  value,
  valueProps,
  color = 'success',
  uppercase = true,
  isActive = false,
  display = 'inline',
  descriptionWidth = '20%',
  onClick,
  isInvalid = false,
  textWrap = 'break-word',
  ...rest
}) => {
  const calculatedColor = isInvalid ? 'danger' : color;

  const styles = useEuiMemoizedStyles(euiExpressionStyles);
  const cssStyles = [
    styles.euiExpression,
    onClick && styles.isClickable,
    styles[color],
    isActive && styles.isActive.base,
    isActive && styles.isActive[color],
    display === 'columns' && styles.columns,
    textWrap === 'truncate' && styles.truncate,
  ];
  const descriptionStyles = useEuiMemoizedStyles(
    euiExpressionDescriptionStyles
  );
  const cssDescriptionStyles = [
    descriptionStyles.euiExpression__description,
    isInvalid ? descriptionStyles.danger : descriptionStyles[color],
    uppercase && descriptionStyles.isUppercase,
    textWrap === 'truncate' && descriptionStyles.truncate,
    display === 'columns' && descriptionStyles.columns,
  ];
  const cssValueStyles = [
    valueStyles.euiExpression__value,
    textWrap === 'truncate' && valueStyles.truncate,
    display === 'columns' && valueStyles.columns,
  ];

  const iconStyles = useEuiMemoizedStyles(euiExpressionIconStyles);
  const invalidIconLabel = useEuiI18n(
    'euiExpression.invalid',
    'Invalid expression'
  );
  const cssIconStyles = [
    iconStyles.euiExpression__icon,
    display === 'columns' && iconStyles.columns,
  ];

  const classes = classNames('euiExpression', className);

  const Component = onClick ? 'button' : 'span';

  const customWidth =
    display === 'columns' && descriptionWidth
      ? { flexBasis: descriptionWidth }
      : undefined;

  return (
    <Component css={cssStyles} className={classes} onClick={onClick} {...rest}>
      <span
        {...descriptionProps}
        className={classNames(
          'euiExpression__description',
          descriptionProps?.className
        )}
        css={[...cssDescriptionStyles, descriptionProps?.css]}
        style={{ ...customWidth, ...descriptionProps?.style }}
      >
        {description}
      </span>{' '}
      {value && (
        <span
          {...valueProps}
          className={classNames('euiExpression__value', valueProps?.className)}
          css={[...cssValueStyles, valueProps?.css]}
        >
          {value}
        </span>
      )}
      {isInvalid && (
        <EuiIcon
          className="euiExpression__icon"
          type="warning"
          css={cssIconStyles}
          color={calculatedColor}
          aria-label={invalidIconLabel}
        />
      )}
    </Component>
  );
};
