/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, {
  FunctionComponent,
  ComponentType,
  HTMLAttributes,
  JSX,
} from 'react';
import { CommonProps } from '../../common';

import {
  setStyleForRestrictedPageWidth,
  _EuiPageRestrictWidth,
} from '../_restrict_width';
import { _EuiPageBottomBorder } from '../_bottom_border';

import { useEuiTheme } from '../../../services';
import {
  ALIGNMENTS,
  euiPageSectionContentStyles,
  euiPageSectionStyles,
} from './page_section.styles';

import {
  useEuiPaddingCSS,
  useEuiBackgroundColorCSS,
  EuiPaddingSize,
  _EuiBackgroundColor,
} from '../../../global_styling';

export type EuiPageSectionProps = CommonProps &
  _EuiPageRestrictWidth &
  _EuiPageBottomBorder & {
    /**
     * Background color of the whole section, including the area outside a restricted content width.
     */
    color?: _EuiBackgroundColor;
    /**
     * Padding around the content on all four sides.
     */
    paddingSize?: EuiPaddingSize;
    /**
     * Aligns the content within the section. `center` centers it horizontally and vertically, `horizontalCenter` only horizontally.
     */
    alignment?: (typeof ALIGNMENTS)[number];
    /**
     * Lets the section grow to fill the free space of its parent. Only has an effect when the parent is a flex container.
     */
    grow?: boolean;
    /**
     * Props passed to the inner `div` that wraps the children, for example to add a class or style to the content.
     */
    contentProps?: CommonProps & HTMLAttributes<HTMLDivElement>;
    /**
     * HTML element or component to render as the section root. Defaults to `section`.
     */
    component?: keyof JSX.IntrinsicElements | ComponentType;
  } & Omit<HTMLAttributes<Element>, 'color'>;

/**
 * A page section with its own background, padding, alignment and optional width restriction and bottom border.
 *
 * @example
 * ```tsx
 * <EuiPageSection bottomBorder="extended">
 *   Section content
 * </EuiPageSection>
 * ```
 * @see {@link https://eui.elastic.co/docs/components/page-section/|EuiPageSection documentation}
 * @see {@link https://eui.elastic.co/docs/components/page-section.md|EuiPageSection documentation as Markdown, for agents}
 */
export const EuiPageSection: FunctionComponent<EuiPageSectionProps> = ({
  children,
  alignment = 'top',
  restrictWidth = false,
  bottomBorder,
  paddingSize = 'l',
  color = 'transparent',
  grow = false,
  contentProps,
  component: Component = 'section',
  ...rest
}) => {
  // Set max-width as a style prop
  const widthStyles = setStyleForRestrictedPageWidth(
    restrictWidth,
    contentProps?.style
  );

  const useTheme = useEuiTheme();
  const styles = euiPageSectionStyles(useTheme);
  const inlinePadding = useEuiPaddingCSS('horizontal');
  const blockPadding = useEuiPaddingCSS('vertical');
  const colors = useEuiBackgroundColorCSS();

  const cssStyles = [
    styles.euiPageSection,
    grow && styles.grow,
    inlinePadding[paddingSize],
    bottomBorder === 'extended' && styles.border,
    alignment && styles[alignment],
    colors[color],
  ];

  const contentStyles = euiPageSectionContentStyles();

  const cssContentStyles = [
    contentStyles.euiPageSection__content,
    blockPadding[paddingSize],
    bottomBorder === true && styles.border,
    alignment.toLowerCase().includes('center') && contentStyles.center,
    restrictWidth && contentStyles.restrictWidth,
    contentProps?.css,
  ];

  return (
    <Component css={cssStyles} {...rest}>
      <div {...contentProps} css={cssContentStyles} style={widthStyles}>
        {children}
      </div>
    </Component>
  );
};
EuiPageSection.displayName = 'EuiPageSection';
