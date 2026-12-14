/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { HTMLAttributes, FunctionComponent, CSSProperties } from 'react';
import classNames from 'classnames';

import { useEuiMemoizedStyles } from '../../services';
import { CommonProps } from '../common';

import { useLoadingAriaLabel } from './_loading_strings';
import {
  euiLoadingSpinnerStyles,
  ARC_COLOR_PROPERTY,
  TRACK_COLOR_PROPERTY,
  ARC_LENGTH,
  ARC_START,
} from './loading_spinner.styles';

// One full turn: the dash values are in degrees
const PATH_LENGTH = 360;
const ringProps = {
  cx: 12,
  cy: 12,
  r: 9.5,
  pathLength: PATH_LENGTH,
};

export const SIZES = ['s', 'm', 'l', 'xl', 'xxl'] as const;
export type EuiLoadingSpinnerSize = (typeof SIZES)[number];

export type EuiLoadingSpinnerColor = {
  border?: CSSProperties['color'];
  highlight?: CSSProperties['color'];
};

export type EuiLoadingSpinnerProps = CommonProps &
  Omit<HTMLAttributes<HTMLDivElement>, 'color'> & {
    size?: EuiLoadingSpinnerSize;
    /**
     * Sets the color of the track (`border`) and of the moving arc (`highlight`).
     * Each key accepts any valid CSS color value as a `string`.
     * @default 'currentColor'
     * See {@link EuiLoadingSpinnerColor}
     */
    color?: EuiLoadingSpinnerColor;
  };

/**
 * @see {@link https://eui.elastic.co/docs/components/display/loading/|EuiLoadingSpinner documentation}
 */
export const EuiLoadingSpinner: FunctionComponent<EuiLoadingSpinnerProps> = ({
  size = 'm',
  className,
  'aria-label': ariaLabel,
  color,
  style,
  ...rest
}) => {
  const classes = classNames('euiLoadingSpinner', className);

  const styles = useEuiMemoizedStyles(euiLoadingSpinnerStyles);
  const cssStyles = [styles.euiLoadingSpinner, styles[size]];

  const track =
    color?.border && color.border.toLowerCase() !== 'currentcolor'
      ? color.border
      : undefined;
  const customColorStyle = {
    ...style,
    ...(color?.highlight
      ? {
          [ARC_COLOR_PROPERTY]: color.highlight,
        }
      : {}),
    ...(track
      ? {
          [TRACK_COLOR_PROPERTY]: track,
        }
      : {}),
  } as CSSProperties;

  const defaultLabel = useLoadingAriaLabel();
  return (
    <span
      className={classes}
      css={cssStyles}
      style={customColorStyle}
      role="progressbar"
      aria-label={ariaLabel || defaultLabel}
      {...rest}
    >
      {[0, 1].map((half) => (
        <span key={half} css={styles.clip} aria-hidden="true">
          <svg css={styles.arc} viewBox="0 0 24 24">
            {/* The track is beside the arc, not under it, to
             prevent the track bleeding through on the edges */}
            <circle
              className="euiLoadingSpinner__track"
              {...ringProps}
              strokeDasharray={`${PATH_LENGTH - ARC_LENGTH} ${ARC_LENGTH}`}
              strokeDashoffset={-(ARC_START + ARC_LENGTH)}
            />
            <circle
              className="euiLoadingSpinner__arc"
              {...ringProps}
              strokeDasharray={`${ARC_LENGTH} ${PATH_LENGTH - ARC_LENGTH}`}
              strokeDashoffset={-ARC_START}
            />
          </svg>
        </span>
      ))}
    </span>
  );
};
