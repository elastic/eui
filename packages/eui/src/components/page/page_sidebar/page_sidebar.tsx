/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, {
  CSSProperties,
  FunctionComponent,
  HTMLAttributes,
  useLayoutEffect,
  useState,
} from 'react';
import { CommonProps } from '../../common';
import {
  EuiPaddingSize,
  logicalStyle,
  useEuiPaddingCSS,
  _EuiThemeBreakpoint,
} from '../../../global_styling';
import { useEuiTheme, useIsWithinBreakpoints } from '../../../services';
import { euiPageSidebarStyles } from './page_sidebar.styles';

export interface EuiPageSidebarProps
  extends CommonProps,
    HTMLAttributes<HTMLDivElement> {
  /**
   * Adjust the padding.
   * When using this setting it's best to be consistent throughout all similar usages.
   */
  paddingSize?: EuiPaddingSize;
  /**
   * Renders a fancy little visual in the top left corner of the side bar
   */
  hasEmbellish?: boolean;
  /**
   * Makes the sidebar stick below fixed headers while the page scrolls. Not applied within the `responsive` breakpoints. Without `offset` it uses `--euiFixedHeadersOffset`.
   */
  sticky?:
    | boolean
    | {
        /**
         * To account for any fixed elements like headers,
         * pass in the value of the total height of those fixed elements.
         */
        offset?: number;
      };
  /**
   * A minimum width is necessary to maintain size.
   * Be sure to take `paddingSize` into account.
   */
  minWidth?: CSSProperties['width'];
  /**
   * Sets the `minWidth` to 100% when within these breakpoints.
   */
  responsive?: _EuiThemeBreakpoint[];
}

/**
 * Side column of a page layout with a minimum width that can stick while the page scrolls.
 *
 * @example
 * ```tsx
 * <EuiPage>
 *   <EuiPageSidebar>
 *     Sidebar content
 *   </EuiPageSidebar>
 *   <EuiPageSection>Page content</EuiPageSection>
 * </EuiPage>
 * ```
 * @see {@link https://eui.elastic.co/docs/components/page-sidebar/|EuiPageSidebar documentation}
 * @see {@link https://eui.elastic.co/docs/components/page-sidebar.md|EuiPageSidebar documentation as Markdown, for agents}
 */
export const EuiPageSidebar: FunctionComponent<EuiPageSidebarProps> = ({
  children,
  className,
  sticky = false,
  paddingSize = 'none',
  minWidth = 248,
  responsive = ['xs', 's'],
  hasEmbellish = false,
  style,
  ...rest
}) => {
  const themeContext = useEuiTheme();
  const styles = euiPageSidebarStyles(themeContext);
  const isResponding = useIsWithinBreakpoints(responsive);

  const cssStyles = [
    styles.euiPageSidebar,
    !isResponding && sticky && styles.sticky,
    hasEmbellish && styles.embellish,
    useEuiPaddingCSS()[paddingSize],
  ];

  // Inline styles for setting up width and sticky offsets
  const [inlineStyles, setInlineStyles] = useState({
    ...style,
    ...logicalStyle('min-width', isResponding ? '100%' : minWidth),
  });

  useLayoutEffect(() => {
    let updatedStyles = {
      ...style,
      ...logicalStyle('min-width', isResponding ? '100%' : minWidth),
    };

    if (sticky) {
      const offset =
        typeof sticky === 'object'
          ? `${sticky?.offset}px`
          : 'var(--euiFixedHeadersOffset, 0)';

      updatedStyles = {
        ...updatedStyles,
        ...logicalStyle('top', offset),
        ...logicalStyle('max-height', `calc(100vh - ${offset})`),
      };
    }

    setInlineStyles(updatedStyles);
  }, [style, sticky, themeContext.euiTheme.base, isResponding, minWidth]);

  return (
    <div className={className} css={cssStyles} style={inlineStyles} {...rest}>
      {children}
    </div>
  );
};
EuiPageSidebar.displayName = 'EuiPageSidebar';
