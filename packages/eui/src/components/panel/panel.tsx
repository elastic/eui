/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, {
  ButtonHTMLAttributes,
  FunctionComponent,
  HTMLAttributes,
  Ref,
} from 'react';
import classNames from 'classnames';
import { useEuiMemoizedStyles, useEuiTheme } from '../../services';
import {
  useEuiBackgroundColorCSS,
  useEuiBorderColorCSS,
  useEuiPaddingCSS,
  _EuiBackgroundColor,
  EuiPaddingSize,
  BACKGROUND_COLORS,
  PADDING_SIZES,
} from '../../global_styling';
import { CommonProps, ExclusiveUnion, keysOf } from '../common';
import { euiPanelStyles } from './panel.styles';

export const SIZES = PADDING_SIZES;

// Exported padding sizes and class names necessary for EuiPopover and EuiCard.
// Which currently will only maintain support for the original values until conversion.
const paddingSizeToClassNameMap: {
  [value in EuiPaddingSize]?: string | null;
} = {
  none: null,
  s: 'paddingSmall',
  m: 'paddingMedium',
  l: 'paddingLarge',
};
const _SIZES = keysOf(paddingSizeToClassNameMap);
export type PanelPaddingSize = (typeof _SIZES)[number];

export const BORDER_RADII = ['none', 'm'] as const;
export type PanelBorderRadius = (typeof BORDER_RADII)[number];

export const COLORS = BACKGROUND_COLORS;
export type PanelColor = _EuiBackgroundColor | 'highlighted';

export interface _EuiPanelProps extends CommonProps {
  /**
   * Adds a medium shadow to the panel.
   * Only applies when `color="plain"` and `hasBorder={false}`.
   * @default false
   */
  hasShadow?: boolean;
  /**
   * Adds a slight 1px border on all edges.
   * Only applies when `color="plain | transparent"`.
   * @default true, or false when `color="transparent"`
   */
  hasBorder?: boolean;
  /**
   * Padding for all four sides.
   * Do not use `xs` and `xl` values, they will be removed in the future.
   * @default m
   */
  paddingSize?: EuiPaddingSize;
  /**
   * Corner border radius.
   * @default m
   */
  borderRadius?: PanelBorderRadius;
  /**
   * When true the panel will grow in height to match `EuiFlexItem`
   */
  grow?: boolean;
  panelRef?: Ref<HTMLDivElement>;
  /**
   * Background color of the panel;
   * Usually a lightened form of the brand colors
   */
  color?: PanelColor;
}

export interface _EuiPanelDivlike
  extends _EuiPanelProps,
    Omit<HTMLAttributes<HTMLDivElement>, 'color'> {
  element?: 'div';
}

export interface _EuiPanelButtonlike
  extends _EuiPanelProps,
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'color'> {
  element?: 'button';
}

export type EuiPanelProps = ExclusiveUnion<
  _EuiPanelButtonlike,
  _EuiPanelDivlike
>;

/**
 * @see {@link https://eui.elastic.co/docs/components/containers/panel/|EuiPanel documentation}
 */
export const EuiPanel: FunctionComponent<EuiPanelProps> = ({
  children,
  className,
  paddingSize = 'm',
  borderRadius = 'm',
  color = 'plain',
  hasShadow = false,
  hasBorder: _hasBorder,
  grow = true,
  panelRef,
  element,
  ...rest
}) => {
  // A transparent panel is a layout-only box without border
  const hasBorder = _hasBorder ?? color !== 'transparent';

  // Add borders to panels in high contrast mode
  const { highContrastMode, euiTheme } = useEuiTheme();
  const borderColors = useEuiBorderColorCSS();

  // Shadows are only allowed when there's a white background (plain)
  const canHaveShadow = !hasBorder && color === 'plain' && !highContrastMode;
  const canHaveBorder = color === 'plain' || color === 'transparent';

  const styles = useEuiMemoizedStyles(euiPanelStyles);
  const cssStyles = [
    styles.euiPanel,
    grow && styles.grow,
    styles.radius[borderRadius],
    useEuiPaddingCSS()[paddingSize],
    useEuiBackgroundColorCSS()[color],
    canHaveShadow && hasShadow === true && styles.hasShadow,
    canHaveBorder && hasBorder === true && styles.hasBorder,
    ...(highContrastMode && _canRenderHighContrastBorder({ color, hasBorder })
      ? [{ border: euiTheme.border.thin }, borderColors[color]]
      : []),
    rest.onClick && styles.isClickable,
  ];

  const classes = classNames(
    'euiPanel',
    `euiPanel--${color}`,
    {
      [`euiPanel--${paddingSizeToClassNameMap[paddingSize]}`]:
        paddingSizeToClassNameMap[paddingSize],
    },
    className
  );

  if (rest.onClick && element !== 'div') {
    return (
      <button
        ref={panelRef as Ref<HTMLButtonElement>}
        className={classes}
        css={cssStyles}
        {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}
      >
        {children}
      </button>
    );
  }

  return (
    <div
      ref={panelRef as Ref<HTMLDivElement>}
      className={classes}
      css={cssStyles}
      {...(rest as HTMLAttributes<HTMLDivElement>)}
    >
      {children}
    </div>
  );
};
EuiPanel.displayName = 'EuiPanel';

// Do not render a high contrast border if the panel is transparent
// and does not have a default contrast border
export const _canRenderHighContrastBorder = ({
  color,
  hasBorder,
}: Pick<_EuiPanelProps, 'color' | 'hasBorder'>) =>
  !(color === 'transparent' && !hasBorder);
