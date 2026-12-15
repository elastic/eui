/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { FunctionComponent, HTMLAttributes, ReactElement } from 'react';

import { CommonProps } from '../common';
import {
  EuiScreenReaderLive,
  EuiScreenReaderLiveProps,
} from '../accessibility/screen_reader_live';
import { useEuiI18n } from '../i18n';

export type _EuiSkeletonAriaProps = {
  /**
   * When `true`, shows `loadingContent`. When `false`, shows `loadedContent` and, by default, announces to screen readers that the content has loaded.
   */
  isLoading?: boolean;
  /**
   * Names the content for screen readers. For example, "API keys" produces "Loading API keys" and "Loaded API keys".
   */
  contentAriaLabel?: string;
  /**
   * Announces the loading label through a live region when loading starts.
   * @default false
   */
  announceLoadingStatus?: boolean;
  /**
   * Announces the loaded label through a live region when loading finishes.
   * @default true
   */
  announceLoadedStatus?: boolean;
  /**
   * Props passed to the `EuiScreenReaderLive` region that announces the loading and loaded status.
   */
  ariaLiveProps?: Partial<EuiScreenReaderLiveProps>;
  /**
   * Props passed to the wrapper `<div>`, which sets `aria-busy` to the value of `isLoading`.
   */
  ariaWrapperProps?: HTMLAttributes<HTMLDivElement>;
};

/**
 * Swaps skeleton placeholder content for the loaded content and announces the change to screen readers.
 */
export type EuiSkeletonLoadingProps = CommonProps &
  _EuiSkeletonAriaProps['ariaWrapperProps'] &
  Omit<_EuiSkeletonAriaProps, 'ariaWrapperProps'> & {
    /**
     * Single element shown while `isLoading` is `true`, usually skeleton components. It gets `role="progressbar"` and a loading `aria-label`.
     */
    loadingContent: ReactElement;
    /**
     * Content shown when `isLoading` is `false`.
     */
    loadedContent: any;
  };

/**
 * Switch a group of skeletons to loaded content with one screen reader announcement.
 *
 * @example
 * ```tsx
 * <EuiSkeletonLoading contentAriaLabel="Example of skeleton content loading"
 *   loadingContent={
 *     <>
 *       <EuiFlexGroup alignItems="center" gutterSize="s" responsive={false}>
 *         <EuiFlexItem grow={false}>
 *           <EuiSkeletonCircle size="s" />
 *         </EuiFlexItem>
 *         <EuiFlexItem>
 *           <EuiSkeletonTitle size="l" />
 *         </EuiFlexItem>
 *       </EuiFlexGroup>
 *       <EuiSpacer size="s" />
 *       <EuiFlexGroup>
 *         <EuiFlexItem>
 *           <EuiSkeletonText lines={5} />
 *         </EuiFlexItem>
 *       </EuiFlexGroup>
 *     </>
 *   }
 *   loadedContent={<span>Content was loaded</span>}
 * />
 * ```
 * @see {@link https://eui.elastic.co/docs/components/skeleton-loading/|EuiSkeletonLoading documentation}
 * @see {@link https://eui.elastic.co/docs/components/skeleton-loading.md|EuiSkeletonLoading documentation as Markdown, for agents}
 */
export const EuiSkeletonLoading: FunctionComponent<EuiSkeletonLoadingProps> = ({
  isLoading = true,
  contentAriaLabel,
  loadingContent: _loadingContent,
  loadedContent,
  announceLoadingStatus = false,
  announceLoadedStatus = true,
  ariaLiveProps,
  ...rest
}) => {
  const loadedAriaLive = useEuiI18n(
    'euiSkeletonLoading.loadedAriaText',
    'Loaded {contentAriaLabel}',
    { contentAriaLabel }
  );

  const loadingAriaLabel = useEuiI18n(
    'euiSkeletonLoading.loadingAriaText',
    'Loading {contentAriaLabel}',
    { contentAriaLabel }
  );
  const loadingProps = {
    'aria-label': loadingAriaLabel,
    role: 'progressbar',
  };
  const loadingContent = React.cloneElement(_loadingContent, loadingProps);

  return (
    <div
      aria-busy={isLoading}
      data-test-subj="euiSkeletonLoadingAriaWrapper"
      {...rest}
    >
      {isLoading ? (
        <>
          {announceLoadingStatus && (
            <EuiScreenReaderLive {...ariaLiveProps}>
              {loadingAriaLabel}
            </EuiScreenReaderLive>
          )}
          {loadingContent}
        </>
      ) : (
        <>
          {announceLoadedStatus && (
            <EuiScreenReaderLive {...ariaLiveProps}>
              {loadedAriaLive}
            </EuiScreenReaderLive>
          )}
          {loadedContent}
        </>
      )}
    </div>
  );
};
