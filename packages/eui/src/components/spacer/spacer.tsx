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

import { euiSpacerStyles } from './spacer.styles';

export const SIZES = ['xs', 's', 'm', 'l', 'xl', 'xxl'] as const;
export type SpacerSize = (typeof SIZES)[number];

export type EuiSpacerProps = HTMLAttributes<HTMLDivElement> &
  CommonProps & {
    /**
     * Height of the spacer, taken from the theme's size scale.
     */
    size?: SpacerSize;
  };

/**
 * An empty block that adds vertical space between elements.
 *
 * @example
 * ```tsx
 * <EuiSpacer size="m" />
 * ```
 * @see {@link https://eui.elastic.co/docs/components/spacer/|EuiSpacer documentation}
 * @see {@link https://eui.elastic.co/docs/components/spacer.md|EuiSpacer documentation as Markdown, for agents}
 */
export const EuiSpacer: FunctionComponent<EuiSpacerProps> = ({
  className,
  size = 'm',
  ...rest
}) => {
  const styles = useEuiMemoizedStyles(euiSpacerStyles);
  const classes = classNames(
    'euiSpacer',
    { [`euiSpacer--${size}`]: size },
    className
  );

  const cssStyles = [styles.euiSpacer, styles[size]];

  return <div className={classes} css={cssStyles} {...rest} />;
};
