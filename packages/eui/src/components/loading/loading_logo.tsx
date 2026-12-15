/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { HTMLAttributes, FunctionComponent } from 'react';
import classNames from 'classnames';

import { useEuiMemoizedStyles } from '../../services';
import { CommonProps } from '../common';
import { EuiIcon, IconType } from '../icon';

import { useLoadingAriaLabel } from './_loading_strings';
import { euiLoadingLogoStyles } from './loading_logo.styles';

export const SIZES = ['m', 'l', 'xl'] as const;
export type EuiLoadingLogoSize = (typeof SIZES)[number];

export type EuiLoadingLogoProps = CommonProps &
  HTMLAttributes<HTMLDivElement> & {
    /**
     * Sets the size of the logo and its animation.
     */
    size?: EuiLoadingLogoSize;
    /**
     * Icon type to animate. Meant for logo icons, but any `IconType` works. Defaults to the Kibana logo.
     */
    logo?: IconType;
  };

/**
 * A loading indicator that shows an Elastic logo.
 *
 * @example
 * ```tsx
 * <EuiLoadingLogo />
 * ```
 * @see {@link https://eui.elastic.co/docs/components/loading-logo/|EuiLoadingLogo documentation}
 * @see {@link https://eui.elastic.co/docs/components/loading-logo.md|EuiLoadingLogo documentation as Markdown, for agents}
 */
export const EuiLoadingLogo: FunctionComponent<EuiLoadingLogoProps> = ({
  size = 'm',
  logo = 'logoKibana',
  'aria-label': ariaLabel,
  className,
  ...rest
}) => {
  const classes = classNames('euiLoadingLogo', className);

  const styles = useEuiMemoizedStyles(euiLoadingLogoStyles);
  const cssStyles = [styles.euiLoadingLogo, styles[size]];

  const defaultLabel = useLoadingAriaLabel();

  return (
    <span
      className={classes}
      css={cssStyles}
      role="progressbar"
      aria-label={ariaLabel || defaultLabel}
      {...rest}
    >
      <span css={styles.euiLoadingLogo__icon}>
        <EuiIcon type={logo} size={size} aria-hidden={true} />
      </span>
    </span>
  );
};
EuiLoadingLogo.displayName = 'EuiLoadingLogo';
