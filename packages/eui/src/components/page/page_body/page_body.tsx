/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, {
  PropsWithChildren,
  ComponentType,
  ComponentProps,
  JSX,
} from 'react';
import classNames from 'classnames';
import { CommonProps } from '../../common';
import {
  setStyleForRestrictedPageWidth,
  _EuiPageRestrictWidth,
} from '../_restrict_width';
import { EuiPanel, EuiPanelProps } from '../../panel';
import { useEuiPaddingCSS, EuiPaddingSize } from '../../../global_styling';
import { euiPageBodyStyles } from './page_body.styles';

type ComponentTypes = keyof JSX.IntrinsicElements | ComponentType<any>;

export type EuiPageBodyProps<T extends ComponentTypes = 'main'> =
  PropsWithChildren &
    CommonProps &
    ComponentProps<T> &
    _EuiPageRestrictWidth & {
      /**
       * Sets the HTML element for `EuiPageBody`. Ignored when `panelled` is `true`.
       */
      component?: T;
      /**
       * Renders an `EuiPanel` instead of the `component` element.
       */
      panelled?: boolean;
      /**
       * Props passed to the `EuiPanel` when `panelled` is `true`. Its `className` and `css` are merged with the page body ones.
       */
      panelProps?: Omit<EuiPanelProps, 'paddingSize'>;
      /**
       * Padding inside the page body, applied to the panel when `panelled` is `true`.
       * @default none
       */
      paddingSize?: EuiPaddingSize;
    };

/**
 * Main content area of a page layout.
 *
 * @example
 * ```tsx
 * <EuiPage>
 *   <EuiPageBody panelled paddingSize="m">
 *     Page content
 *   </EuiPageBody>
 * </EuiPage>
 * ```
 * @see {@link https://eui.elastic.co/docs/components/page-body/|EuiPageBody documentation}
 * @see {@link https://eui.elastic.co/docs/components/page-body.md|EuiPageBody documentation as Markdown, for agents}
 */
export const EuiPageBody = <T extends ComponentTypes>({
  children,
  restrictWidth = false,
  className,
  css,
  component: Component = 'div' as T,
  panelled,
  panelProps,
  paddingSize = 'none',
  borderRadius = 'none',
  ...rest
}: EuiPageBodyProps<T>) => {
  // Set max-width as a style prop
  const widthStyles = setStyleForRestrictedPageWidth(
    restrictWidth,
    rest?.style
  );

  // Shared
  const classes = classNames('euiPageBody', className);
  const styles = euiPageBodyStyles();
  const cssStyles = [styles.euiPageBody, restrictWidth && styles.restrictWidth];

  // Panelled
  const panelClasses = classNames(classes, panelProps?.className);
  const panelCssStyles = [...cssStyles, panelProps?.css, css];

  // Non-panelled
  const padding = useEuiPaddingCSS()[paddingSize as EuiPaddingSize];
  const componentCssStyles = [...cssStyles, padding, css];

  return panelled ? (
    <EuiPanel
      borderRadius={borderRadius}
      paddingSize={paddingSize}
      {...panelProps}
      {...rest}
      className={panelClasses}
      css={panelCssStyles}
    >
      {children}
    </EuiPanel>
  ) : (
    <Component
      {...rest}
      className={classes}
      css={componentCssStyles}
      style={widthStyles}
    >
      {children}
    </Component>
  );
};
