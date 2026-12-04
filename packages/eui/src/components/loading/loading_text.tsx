/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { FunctionComponent, HTMLAttributes, ReactNode } from 'react';
import classNames from 'classnames';

import { useEuiMemoizedStyles } from '../../services';
import { CommonProps } from '../common';

import { euiLoadingTextStyles } from './loading_text.styles';

export type EuiLoadingTextProps = CommonProps &
  Omit<HTMLAttributes<HTMLSpanElement>, 'color'> & {
    /**
     * Text shown inside the sweep. Size, color, and wrapping come from the parent.
     */
    children?: ReactNode;
    /**
     * Sweeps a highlight across the text.
     * @default true
     */
    isLoading?: boolean;
  };

/**
 * A text run with a highlight sweeping across it while something is still in progress.
 * The sweep uses the parent text color, and the text stays in normal flow.
 *
 * @see {@link https://eui.elastic.co/docs/components/display/loading/|EuiLoadingText documentation}
 */
export const EuiLoadingText: FunctionComponent<EuiLoadingTextProps> = ({
  children,
  isLoading = true,
  className,
  ...rest
}) => {
  const styles = useEuiMemoizedStyles(euiLoadingTextStyles);
  const classes = classNames(
    'euiLoadingText',
    { 'euiLoadingText-isLoading': isLoading },
    className
  );

  return (
    <span
      className={classes}
      css={[styles.euiLoadingText, isLoading && styles.loading]}
      {...rest}
    >
      {children}
    </span>
  );
};
