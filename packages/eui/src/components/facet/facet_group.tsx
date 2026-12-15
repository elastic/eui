/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { FunctionComponent, HTMLAttributes } from 'react';
import classNames from 'classnames';

import { CommonProps } from '../common';

import { useEuiMemoizedStyles } from '../../services';
import { euiFacetGroupStyles } from './facet_group.styles';

export const LAYOUTS = ['vertical', 'horizontal'] as const;
export type EuiFacetGroupLayout = (typeof LAYOUTS)[number];

export const GUTTER_SIZES = ['none', 's', 'm', 'l'] as const;
export type EuiFacetGroupGutterSizes = (typeof GUTTER_SIZES)[number];

export type EuiFacetGroupProps = CommonProps &
  HTMLAttributes<HTMLDivElement> & {
    /**
     * Stacks the facets in a column (`vertical`) or places them in a row that wraps onto new lines when it runs out of space (`horizontal`).
     */
    layout?: EuiFacetGroupLayout;
    /**
     * Gap between facets. The `horizontal` layout adds extra space between facets on the same row, so `none` still leaves a horizontal gap.
     */
    gutterSize?: EuiFacetGroupGutterSizes;
  };

/**
 * Lays out a list of `EuiFacetButton`s vertically or horizontally with consistent spacing.
 *
 * @example
 * ```tsx
 * <EuiFacetGroup style={{ maxWidth: 200 }}>
 *   <EuiFacetButton quantity={6}>Simple, no icon</EuiFacetButton>
 *   <EuiFacetButton quantity={6} isSelected>
 *     Simple, selected
 *   </EuiFacetButton>
 *   <EuiFacetButton quantity={60}>Another facet</EuiFacetButton>
 * </EuiFacetGroup>
 * ```
 * @see {@link https://eui.elastic.co/docs/components/facet-group/|EuiFacetGroup documentation}
 * @see {@link https://eui.elastic.co/docs/components/facet-group.md|EuiFacetGroup documentation as Markdown, for agents}
 */
export const EuiFacetGroup: FunctionComponent<EuiFacetGroupProps> = ({
  children,
  className,
  layout = 'vertical',
  gutterSize = 'm',
  ...rest
}) => {
  const styles = useEuiMemoizedStyles(euiFacetGroupStyles);
  const cssStyles = [
    styles.euiFacetGroup,
    styles.gutterSizes[layout][gutterSize],
    styles[layout],
  ];

  const classes = classNames('euiFacetGroup', className);

  return (
    <div className={classes} css={cssStyles} {...rest}>
      {children}
    </div>
  );
};
