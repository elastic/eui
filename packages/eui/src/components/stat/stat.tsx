/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, {
  HTMLAttributes,
  FunctionComponent,
  ReactNode,
  createElement,
  useMemo,
} from 'react';
import { CommonProps } from '../common';
import classNames from 'classnames';

import { EuiText } from '../text';
import { EuiTitle, EuiTitleSize } from '../title/title';
import { useEuiI18n } from '../i18n';

import { useEuiMemoizedStyles } from '../../services';
import { euiStatStyles, euiStatTitleStyles } from './stat.styles';

export const COLORS = [
  'default',
  'subdued',
  'primary',
  'success',
  'warning',
  'danger',
  'accent',
] as const;
type TitleColor = (typeof COLORS)[number];

export const ALIGNMENTS = ['left', 'center', 'right'] as const;

export interface EuiStatProps {
  /**
   * The label shown above the title, or below it when `reverse` is set.
   */
  description: ReactNode;
  /**
   * Replaces the title with `--` and a pulsing animation, and sets a loading `aria-label` on it, until `false`.
   */
  isLoading?: boolean;
  /**
   * Renders the title before the description instead of after it.
   */
  reverse?: boolean;
  /**
   * Horizontal alignment of the title and description.
   */
  textAlign?: (typeof ALIGNMENTS)[number];
  /**
   * The statistic value, shown in large text. Replaced by `--` while `isLoading` is `true`.
   */
  title: ReactNode;
  /**
   * A named color, or any CSS color value (applied as an inline `color` style on the title element).
   */
  titleColor?: TitleColor | string;
  /**
   * Size of the title, using the `EuiTitle` size scale from `xxxs` to `l`.
   */
  titleSize?: EuiTitleSize;
  /**
   * HTML tag name of the element wrapping the title text.
   */
  titleElement?: string;
  /**
   * HTML tag name of the element wrapping the description.
   */
  descriptionElement?: string;
}

/**
 * Displays a single statistic as a title (value) with a descriptive label.
 *
 * @example
 * ```tsx
 * <EuiStat description="description" title="999,999" />
 * ```
 * @see {@link https://eui.elastic.co/docs/components/stat/|EuiStat documentation}
 * @see {@link https://eui.elastic.co/docs/components/stat.md|EuiStat documentation as Markdown, for agents}
 */
export const EuiStat: FunctionComponent<
  CommonProps & Omit<HTMLAttributes<HTMLDivElement>, 'title'> & EuiStatProps
> = ({
  children,
  className,
  description,
  isLoading = false,
  reverse = false,
  textAlign = 'left',
  title,
  titleColor = 'default',
  titleSize = 'l',
  titleElement = 'p',
  descriptionElement = 'p',
  ...rest
}) => {
  const classes = classNames('euiStat', className);
  const styles = useEuiMemoizedStyles(euiStatStyles);
  const cssStyles = [styles.euiStat, styles[textAlign]];

  const loadingStatsAriaLabel = useEuiI18n(
    'euiStat.loadingText',
    'Statistic is loading'
  );

  const titleStyles = useEuiMemoizedStyles(euiStatTitleStyles);
  const titleDisplay = useMemo(() => {
    const isNamedTitleColor = COLORS.includes(titleColor as TitleColor);
    const titleCssStyles = [
      titleStyles.euiStat__title,
      isNamedTitleColor && titleStyles[titleColor as TitleColor],
      isLoading && titleStyles.isLoading,
    ];

    return (
      <EuiTitle
        size={titleSize}
        className="euiStat__title"
        css={titleCssStyles}
        aria-label={isLoading ? loadingStatsAriaLabel : undefined}
      >
        {createElement(
          titleElement,
          isNamedTitleColor ? null : { style: { color: titleColor } },
          isLoading ? '--' : title
        )}
      </EuiTitle>
    );
  }, [
    title,
    titleElement,
    titleColor,
    titleSize,
    titleStyles,
    isLoading,
    loadingStatsAriaLabel,
  ]);

  const descriptionDisplay = useMemo(
    () => (
      <EuiText size="s" className="euiStat__description">
        {createElement(descriptionElement, null, description)}
      </EuiText>
    ),
    [description, descriptionElement]
  );

  return (
    <div css={cssStyles} className={classes} {...rest}>
      {!reverse && descriptionDisplay}
      {titleDisplay}
      {reverse && descriptionDisplay}
      {children}
    </div>
  );
};
