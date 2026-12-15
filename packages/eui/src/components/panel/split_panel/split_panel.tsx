/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, {
  FunctionComponent,
  ReactNode,
  HTMLAttributes,
  createContext,
  useContext,
} from 'react';
import classNames from 'classnames';

import {
  EuiBreakpointSize,
  useIsWithinBreakpoints,
} from '../../../services/breakpoint';
import { useEuiMemoizedStyles } from '../../../services';

import {
  EuiPanel,
  _EuiPanelProps,
  _canRenderHighContrastBorder,
} from '../panel';
import {
  euiSplitPanelOuterStyles,
  euiSplitPanelInnerStyles,
} from './split_panel.styles';

export type _EuiSplitPanelInnerProps = HTMLAttributes<HTMLDivElement> &
  Omit<_EuiPanelProps, 'hasShadow' | 'hasBorder' | 'borderRadius'>;

/**
 * Consumed via `EuiSplitPanel.Inner`.
 * Extends most `EuiPanelProps`.
 *
 * @see {@link https://eui.elastic.co/docs/components/split-panel/|_EuiSplitPanelInner documentation}
 * @see {@link https://eui.elastic.co/docs/components/split-panel.md|_EuiSplitPanelInner documentation as Markdown, for agents}
 */
export const _EuiSplitPanelInner: FunctionComponent<
  _EuiSplitPanelInnerProps
> = ({ children, className, ...rest }) => {
  const borderDirection = useContext(SplitPanelInnerBorderDirection);

  const classes = classNames('euiSplitPanel__inner', className);
  const styles = useEuiMemoizedStyles(euiSplitPanelInnerStyles);
  const cssStyles = [
    styles.euiSplitPanelInner,
    borderDirection && styles.highContrastBorders[borderDirection],
  ];

  const panelProps: _EuiPanelProps = {
    hasShadow: false,
    color: 'transparent',
    borderRadius: 'none',
    hasBorder: false,
  };

  return (
    <EuiPanel
      element="div"
      className={classes}
      css={cssStyles}
      {...panelProps}
      {...(rest as _EuiPanelProps)}
    >
      {children}
    </EuiPanel>
  );
};

export type _EuiSplitPanelOuterProps = HTMLAttributes<HTMLDivElement> & {
  /**
   * Any number of `EuiSplitPanel.Inner` panels
   */
  children?: ReactNode;
  /**
   * Sets how the inner panels are laid out: `column` stacks them vertically and `row` places them side by side.
   */
  direction?: 'column' | 'row';
  /**
   * Stacks a `row` layout vertically while the viewport is within the listed breakpoints (`xs` and `s` by default). Pass `false` to never stack.
   */
  responsive?: false | EuiBreakpointSize[];
} & Omit<_EuiPanelProps, 'paddingSize'>;

/**
 * Consumed via `EuiSplitPanel.Outer`.
 * Extends most `EuiPanelProps`.
 *
 * @see {@link https://eui.elastic.co/docs/components/split-panel/|_EuiSplitPanelOuter documentation}
 * @see {@link https://eui.elastic.co/docs/components/split-panel.md|_EuiSplitPanelOuter documentation as Markdown, for agents}
 */
export const _EuiSplitPanelOuter: FunctionComponent<
  _EuiSplitPanelOuterProps
> = ({
  children,
  className,
  direction = 'column',
  responsive = ['xs', 's'],
  ...rest
}) => {
  const isResponsive = useIsWithinBreakpoints(
    responsive as EuiBreakpointSize[],
    !!responsive
  );
  const responsiveDirection =
    direction === 'row' && !isResponsive ? 'row' : 'column';
  const innerBorderDirection = _canRenderHighContrastBorder({ ...rest })
    ? responsiveDirection
    : undefined;

  const styles = euiSplitPanelOuterStyles;
  const cssStyles = [styles.euiSplitPanelOuter, styles[responsiveDirection]];

  const classes = classNames('euiSplitPanel', className);

  return (
    <EuiPanel
      paddingSize="none"
      grow={false}
      className={classes}
      css={cssStyles}
      {...(rest as _EuiPanelProps)}
    >
      <SplitPanelInnerBorderDirection.Provider value={innerBorderDirection}>
        {children}
      </SplitPanelInnerBorderDirection.Provider>
    </EuiPanel>
  );
};

const SplitPanelInnerBorderDirection =
  createContext<_EuiSplitPanelOuterProps['direction']>(undefined);

export const EuiSplitPanel = {
  Outer: _EuiSplitPanelOuter,
  Inner: _EuiSplitPanelInner,
};
