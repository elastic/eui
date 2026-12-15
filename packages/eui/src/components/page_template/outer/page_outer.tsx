/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { FunctionComponent, HTMLAttributes } from 'react';
import { CommonProps } from '../../common';
import { useIsWithinBreakpoints } from '../../../services';
import { _EuiThemeBreakpoint } from '../../../global_styling';
import { euiPageOuterStyles } from './page_outer.styles';

export const PAGE_DIRECTIONS = ['row', 'column'] as const;
type PageDirections = (typeof PAGE_DIRECTIONS)[number];

export interface _EuiPageOuterProps
  extends CommonProps,
    HTMLAttributes<HTMLDivElement> {
  /**
   * Adds `flex-grow: 1` so the page stretches to fill its parent. The parent must be a flex container, ideally with `min-height: 100vh`.
   */
  grow?: boolean;
  /**
   * Sets the `flex-direction` of the page. Use `column` when there is no sidebar. Always `column` within the `responsive` breakpoints.
   */
  direction?: PageDirections;
  /**
   * Breakpoints at which the page switches to a `column` direction. Also used to move the content border from the left to the top edge.
   */
  responsive?: _EuiThemeBreakpoint[];
}

export const _EuiPageOuter: FunctionComponent<_EuiPageOuterProps> = ({
  children,
  grow = true,
  direction = 'row',
  responsive = ['xs', 's'],
  ...rest
}) => {
  const styles = euiPageOuterStyles;
  const isResponding = useIsWithinBreakpoints(responsive);

  const cssStyles = [
    styles.euiPageOuter,
    styles[isResponding ? 'column' : direction],
    grow && styles.grow,
  ];

  return (
    <div css={cssStyles} {...rest}>
      {children}
    </div>
  );
};
