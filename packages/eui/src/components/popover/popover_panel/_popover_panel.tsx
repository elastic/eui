/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { createContext, FunctionComponent } from 'react';
import classNames from 'classnames';
import { useEuiMemoizedStyles, useEuiTheme } from '../../../services';
import { EuiPaddingSize } from '../../../global_styling';
import { EuiPanel, _EuiPanelDivlike } from '../../panel/panel';
import { EuiPopoverArrowPositions } from '../popover_arrow';
import { euiPopoverPanelStyles } from './_popover_panel.styles';

const DEFAULT_PANEL_PADDING_SIZE = 'l';

export const EuiPopoverPanelContext = createContext<{
  paddingSize: EuiPaddingSize;
}>({
  paddingSize: DEFAULT_PANEL_PADDING_SIZE,
});

export type EuiPopoverPanelProps = _EuiPanelDivlike;

type EuiPopoverPanelInternalProps = {
  isOpen?: boolean;
  /**
   * Whether the panel is ready for interaction, exposed as `data-popover-open`.
   * Defaults to `isOpen`.
   */
  isInteractive?: boolean;
  isAttached?: boolean;
  position?: EuiPopoverArrowPositions | null;
};

/**
 * This component is purely for re-use of styling. It is not intended to be used directly in your application.
 * If your use case requires a popover, use the `EuiPopover` component instead.
 * If you need to style a panel that is not a popover, use the `EuiPanel` component directly.
 *
 * @internal
 */
export const EuiPopoverPanel: FunctionComponent<
  EuiPopoverPanelProps & EuiPopoverPanelInternalProps
> = ({
  children,
  className,
  isOpen,
  isInteractive = isOpen,
  isAttached,
  position,
  ...rest
}) => {
  const classes = classNames('euiPopover__panel', className);

  const euiThemeContext = useEuiTheme();
  const styles = useEuiMemoizedStyles(euiPopoverPanelStyles);
  const colorMode = euiThemeContext.colorMode.toLowerCase() as Lowercase<
    'LIGHT' | 'DARK'
  >;
  const sharedStyles = [
    styles.euiPopover__panel,
    styles[colorMode],
    isOpen && styles.isOpen,
  ];
  const cssStyles = isAttached
    ? [
        ...sharedStyles,
        styles.isAttached.isAttached,
        position && styles.isAttached[position],
      ]
    : [
        ...sharedStyles,
        styles.hasTransform.hasTransform,
        isOpen && position && styles.hasTransform[position],
      ];

  return (
    <EuiPopoverPanelContext.Provider
      value={{ paddingSize: rest.paddingSize || DEFAULT_PANEL_PADDING_SIZE }}
    >
      <EuiPanel
        className={classes}
        css={cssStyles}
        data-popover-panel
        data-popover-open={isInteractive || undefined}
        {...rest}
      >
        {children}
      </EuiPanel>
    </EuiPopoverPanelContext.Provider>
  );
};
