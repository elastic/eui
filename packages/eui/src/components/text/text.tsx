/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { FunctionComponent } from 'react';
import classNames from 'classnames';

import { useEuiMemoizedStyles } from '../../services';

import type { SharedTextProps, EuiTextColors, EuiTextAlignment } from './types';
import { EuiTextColor } from './text_color';
import { EuiTextAlign } from './text_align';
import { euiTextStyles } from './text.styles';

export const TEXT_SIZES = ['xs', 's', 'm', 'relative'] as const;
export type TextSize = (typeof TEXT_SIZES)[number];

export type EuiTextProps = SharedTextProps &
  EuiTextColors &
  EuiTextAlignment & {
    /**
     * Determines the text size. Choose `relative` to control the `font-size` based on the value of a parent container.
     * @default 's'
     */
    size?: TextSize;
    /**
     * When `false`, limits the text width to `max(64ch, 75%)` to keep lines readable. By default the text fills its container.
     */
    grow?: boolean;
  };

/**
 * Wrapper that applies EUI typography styles to the text and markup inside it.
 *
 * @example
 * ```tsx
 * <EuiText>
 *   <h2>Heading</h2>
 *   <p>
 *     A paragraph with a <a href="#">link</a> and <code>inline code</code>.
 *   </p>
 *   <ul>
 *     <li>List item one</li>
 *     <li>List item two</li>
 *   </ul>
 * </EuiText>
 * ```
 * @see {@link https://eui.elastic.co/docs/components/text/|EuiText documentation}
 * @see {@link https://eui.elastic.co/docs/components/text.md|EuiText documentation as Markdown, for agents}
 */
export const EuiText: FunctionComponent<EuiTextProps> = ({
  component = 'div',
  size = 's',
  color,
  grow = true,
  textAlign,
  children,
  className,
  ...rest
}) => {
  const styles = useEuiMemoizedStyles(euiTextStyles);
  const cssStyles = [
    styles.euiText,
    !grow ? styles.constrainedWidth : undefined,
    styles[size],
  ];

  const classes = classNames('euiText', className);
  const Component = component;

  let text = (
    <Component css={cssStyles} className={classes} {...rest}>
      {children}
    </Component>
  );

  if (color) {
    text = (
      <EuiTextColor
        component={component}
        color={color}
        className={classes}
        cloneElement
      >
        {text}
      </EuiTextColor>
    );
  }

  if (textAlign) {
    text = (
      <EuiTextAlign
        component={component}
        textAlign={textAlign}
        className={classes}
        cloneElement
      >
        {text}
      </EuiTextAlign>
    );
  }

  return text;
};
