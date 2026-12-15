/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import { FunctionComponent, ReactElement } from 'react';
import classNames from 'classnames';

import { useEuiMemoizedStyles, cloneElementWithCss } from '../../services';
import { CommonProps } from '../common';

import { euiTitleStyles } from './title.styles';

export const TITLE_SIZES = ['xxxs', 'xxs', 'xs', 's', 'm', 'l'] as const;
export type EuiTitleSize = (typeof TITLE_SIZES)[number];

export const TEXT_TRANSFORM = ['uppercase'] as const;
export type EuiTitleTextTransform = (typeof TEXT_TRANSFORM)[number];

export type EuiTitleProps = CommonProps & {
  /**
   * ReactElement to render as this component's content
   */
  children: ReactElement<any>;
  /**
   * Sets the font size and line height of the title. It does not change the heading level.
   */
  size?: EuiTitleSize;
  /**
   * Transforms the text of the title to uppercase.
   */
  textTransform?: EuiTitleTextTransform;
  /**
   * Adds an `id` to the child element, for example to reference it with `aria-labelledby`.
   */
  id?: string;
};

/**
 * Applies title styles to its single child element. It does not render a heading itself.
 *
 * @example
 * ```tsx
 * <EuiTitle>
 *   <h2>Lorem ipsum dolor sit</h2>
 * </EuiTitle>
 * ```
 * @see {@link https://eui.elastic.co/docs/components/title/|EuiTitle documentation}
 * @see {@link https://eui.elastic.co/docs/components/title.md|EuiTitle documentation as Markdown, for agents}
 */
export const EuiTitle: FunctionComponent<EuiTitleProps> = ({
  size = 'm',
  children,
  className,
  textTransform,
  ...rest
}) => {
  const styles = useEuiMemoizedStyles(euiTitleStyles);
  const cssStyles = [
    styles.euiTitle,
    textTransform ? styles[textTransform] : undefined,
    styles[size],
  ];
  const classes = classNames('euiTitle', className, children.props.className);

  const props = {
    css: cssStyles,
    className: classes,
    ...rest,
  };

  return cloneElementWithCss(children, props);
};
