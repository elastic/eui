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
import { CommonProps } from '../../common';
import {
  EuiPaddingSize,
  useEuiPaddingCSS,
  _EuiThemeBreakpoint,
} from '../../../global_styling';
import {
  useEuiMemoizedStyles,
  useIsWithinBreakpoints,
} from '../../../services';
import { euiPageInnerStyles } from './page_inner.styles';

export type ComponentTypes = keyof JSX.IntrinsicElements | ComponentType;

export type _EuiPageInnerProps<T extends ComponentTypes = 'main'> =
  PropsWithChildren &
    CommonProps &
    ComponentProps<T> & {
      /**
       * Sets which HTML element to render.
       */
      component?: T;
      /**
       * Adds a plain background and a shadow to the main content area. In `EuiPageTemplate` it defaults to `true` when a sidebar exists, and `false` makes sections transparent.
       */
      panelled?: boolean;
      /**
       * Adds a border between the content and the sidebar: on the left, or on the top within the `responsive` breakpoints.
       */
      border?: boolean;
      /**
       * Sets the padding around the main content. In `EuiPageTemplate` it is also applied to the sidebar, header, sections and bottom bar.
       */
      paddingSize?: EuiPaddingSize;
      /**
       * Breakpoints at which the border moves from the left to the top edge.
       */
      responsive?: _EuiThemeBreakpoint[];
    };

export const _EuiPageInner = <T extends ComponentTypes>({
  children,
  component: Component = 'main' as T,
  panelled,
  border,
  paddingSize = 'none',
  responsive = ['xs', 's'],
  ...rest
}: _EuiPageInnerProps<T>) => {
  const isResponding = useIsWithinBreakpoints(responsive);
  const styles = useEuiMemoizedStyles(euiPageInnerStyles);
  const paddingStyles = useEuiPaddingCSS()[paddingSize];

  let borderSide: 'top' | 'left' | undefined;
  if (border && isResponding) {
    borderSide = 'top';
  } else if (border) {
    borderSide = 'left';
  }

  const cssStyles = [
    styles.euiPageInner,
    paddingStyles,
    panelled && styles.panelled,
    borderSide && styles.border[borderSide],
  ];

  return (
    // @ts-expect-error Generic element type mismatch
    <Component css={cssStyles} {...rest}>
      {children}
    </Component>
  );
};
