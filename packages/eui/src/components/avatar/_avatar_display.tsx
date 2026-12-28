/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { FunctionComponent, HTMLAttributes } from 'react';
import classNames from 'classnames';

import { useEuiMemoizedStyles, useEuiTheme } from '../../services';
import { CommonProps } from '../common';
import { EuiToolTip } from '../tool_tip';

import type { EuiAvatarCasing, EuiAvatarSize, EuiAvatarType } from './avatar';
import { euiAvatarStyles } from './avatar.styles';

type EuiAvatarDisplayProps = CommonProps &
  Omit<HTMLAttributes<HTMLDivElement>, 'color'> & {
    label: string;
    size: EuiAvatarSize;
    type: EuiAvatarType;
    casing?: EuiAvatarCasing;
    color?: 'plain' | 'subdued';
    isDisabled?: boolean;
    isDecorative?: boolean;
  };

export const EuiAvatarDisplay: FunctionComponent<EuiAvatarDisplayProps> = ({
  label,
  size,
  type,
  casing,
  color,
  isDisabled,
  isDecorative,
  className,
  style,
  children,
  ...rest
}) => {
  const { highContrastMode, euiTheme } = useEuiTheme();
  const styles = useEuiMemoizedStyles(euiAvatarStyles);
  const cssStyles = [
    styles.euiAvatar,
    styles[type],
    styles[size],
    casing && styles[casing],
    color && styles[color],
    isDisabled && styles.isDisabled,
  ];
  const classes = classNames(
    'euiAvatar',
    {
      [`euiAvatar--${size}`]: size,
      [`euiAvatar--${type}`]: type,
      'euiAvatar-isDisabled': isDisabled,
    },
    className
  );

  // Background colors are ignored in Windows forced colors mode.
  const avatarStyle =
    highContrastMode === 'forced'
      ? { ...style, border: euiTheme.border.thin }
      : style;

  const avatar = (
    <div
      css={cssStyles}
      className={classes}
      style={avatarStyle}
      aria-label={isDecorative ? undefined : label}
      role={isDecorative ? 'presentation' : 'img'}
      {...rest}
    >
      {children}
    </div>
  );

  // The avatar has its own accessible label, so the tooltip is visual only.
  return label ? (
    <EuiToolTip
      content={label}
      anchorProps={{ css: [styles.tooltip[type]] }}
      disableScreenReaderOutput
    >
      {avatar}
    </EuiToolTip>
  ) : (
    avatar
  );
};
