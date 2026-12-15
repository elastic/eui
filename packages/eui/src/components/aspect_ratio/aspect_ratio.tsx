/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, {
  FunctionComponent,
  HTMLAttributes,
  ReactElement,
  CSSProperties,
  useMemo,
} from 'react';
import classNames from 'classnames';

import { CommonProps } from '../common';
import { logicalStyles } from '../../global_styling';

export type EuiAspectRatioProps = HTMLAttributes<HTMLDivElement> &
  CommonProps & {
    /**
     * Height part of the ratio, for example `9` in `16:9` widescreen video.
     */
    height: number;
    /**
     * Width part of the ratio, for example `16` in `16:9` widescreen video.
     */
    width: number;
    /**
     * Caps the width of the child, which otherwise fills its container. Accepts a CSS width, or a number in `px`.
     */
    maxWidth?: CSSProperties['width'];
    /**
     * A single element that is sized to the ratio. Props, class names and styles are applied to it directly.
     */
    children: ReactElement<any>;
  };

/**
 * Keeps its single child at a fixed width-to-height ratio.
 *
 * @example
 * ```tsx
 * <EuiAspectRatio height={9} maxWidth="100%" width={16}>
 *   <div
 *     style={{
 *       backgroundColor: 'gray',
 *       display: 'flex',
 *       alignItems: 'center',
 *       justifyContent: 'center',
 *     }}
 *   >
 *     Resize the demo window
 *   </div>
 * </EuiAspectRatio>
 * ```
 * @see {@link https://eui.elastic.co/docs/components/aspect-ratio/|EuiAspectRatio documentation}
 * @see {@link https://eui.elastic.co/docs/components/aspect-ratio.md|EuiAspectRatio documentation as Markdown, for agents}
 */
export const EuiAspectRatio: FunctionComponent<EuiAspectRatioProps> = ({
  children,
  className,
  style,
  height,
  width,
  maxWidth,
  ...rest
}) => {
  const classes = classNames(
    'euiAspectRatio',
    className,
    children.props.className
  );

  const euiAspectRatioStyle = useMemo(
    () =>
      logicalStyles({
        aspectRatio: `${width} / ${height}`,
        height: 'auto',
        width: '100%',
        maxWidth,
      }),
    [height, width, maxWidth]
  );

  return React.cloneElement(children, {
    ...rest,
    className: classes,
    style: { ...children.props.style, ...euiAspectRatioStyle, ...style },
  });
};
