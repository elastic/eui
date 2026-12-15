/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { FunctionComponent, HTMLAttributes, useMemo } from 'react';
import classNames from 'classnames';

import { useEuiMemoizedStyles } from '../../services';
import { CommonProps } from '../common';
import { TextSize } from '../text/text';

import { EuiSkeletonLoading, _EuiSkeletonAriaProps } from './skeleton_loading';
import { euiSkeletonTextStyles } from './skeleton_text.styles';

export const LINES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] as const;
export type LineRange = (typeof LINES)[number];

export type EuiSkeletonTextProps = CommonProps &
  HTMLAttributes<HTMLDivElement> &
  _EuiSkeletonAriaProps & {
    /**
     * Number of placeholder lines to render, from 1 to 10. The last line is shorter than the others when there is more than one.
     */
    lines?: LineRange;
    /**
     * Matches the font size of the `EuiText` the lines stand in for. `relative` sizes the lines to the parent font size.
     */
    size?: TextSize;
  };

/**
 * Placeholder lines shown while text content loads.
 *
 * @example
 * ```tsx
 * <EuiSkeletonText contentAriaLabel="Example of skeleton content loading">
 *   <span>Content was loaded</span>
 * </EuiSkeletonText>
 * ```
 * @see {@link https://eui.elastic.co/docs/components/skeleton/|EuiSkeletonText documentation}
 * @see {@link https://eui.elastic.co/docs/components/skeleton.md|EuiSkeletonText documentation as Markdown, for agents}
 */
export const EuiSkeletonText: FunctionComponent<EuiSkeletonTextProps> = ({
  isLoading = true,
  lines = 3,
  size = 'm',
  className,
  contentAriaLabel,
  announceLoadingStatus,
  announceLoadedStatus,
  ariaLiveProps,
  ariaWrapperProps,
  children,
  ...rest
}) => {
  const styles = useEuiMemoizedStyles(euiSkeletonTextStyles);
  const cssStyles = useMemo(
    () => [styles.euiSkeletonText, styles[size]],
    [styles, size]
  );

  const lineElements = useMemo(() => {
    const lineElements = [];
    for (let i = 0; i < lines; i++) {
      lineElements.push(<span key={i} css={cssStyles} />);
    }
    return lineElements;
  }, [lines, cssStyles]);

  return (
    <EuiSkeletonLoading
      isLoading={isLoading}
      loadingContent={
        <span className={classNames('euiSkeletonText', className)} {...rest}>
          {lineElements}
        </span>
      }
      loadedContent={children || ''}
      contentAriaLabel={contentAriaLabel}
      announceLoadingStatus={announceLoadingStatus}
      announceLoadedStatus={announceLoadedStatus}
      ariaLiveProps={ariaLiveProps}
      {...ariaWrapperProps}
    />
  );
};
