/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { HTMLAttributes, FunctionComponent, useContext } from 'react';
import classNames from 'classnames';
import { EuiPaddingSize, useEuiPaddingCSS } from '../../global_styling';
import { useEuiTheme } from '../../services';
import { CommonProps } from '../common';
import { euiPopoverTitleStyles } from './popover_title.styles';
import { EuiPopoverPanelContext } from './popover_panel/_popover_panel';

/**
 * Title section at the top of an `EuiPopover`, separated from the content by a border.
 */
export type EuiPopoverTitleProps = FunctionComponent<
  HTMLAttributes<HTMLDivElement> &
    CommonProps & {
      /**
       * Padding on all sides of the title. Inherits the `panelPaddingSize` of the containing `EuiPopover` when unset.
       */
      paddingSize?: EuiPaddingSize;
    }
>;

/**
 * Title at the top of an `EuiPopover` panel, set apart from the content by a divider.
 *
 * @example
 * ```tsx
 * const [isOpen, setIsOpen] = useState(false);
 *
 * <EuiPopover
 *   aria-label="Example popover"
 *   button={<EuiButton onClick={() => setIsOpen(!isOpen)}>Open</EuiButton>}
 *   closePopover={() => setIsOpen(false)}
 *   isOpen={isOpen}
 * >
 *   <EuiPopoverTitle>Popover title</EuiPopoverTitle>
 *   <EuiText style={{ width: 240 }}>
 *     <p>Popover content</p>
 *   </EuiText>
 * </EuiPopover>
 * ```
 * @see {@link https://eui.elastic.co/docs/components/popover/|EuiPopoverTitle documentation}
 * @see {@link https://eui.elastic.co/docs/components/popover.md|EuiPopoverTitle documentation as Markdown, for agents}
 */
export const EuiPopoverTitle: EuiPopoverTitleProps = ({
  children,
  className,
  paddingSize,
  ...rest
}) => {
  const { paddingSize: panelPadding } = useContext(EuiPopoverPanelContext);
  const euiTheme = useEuiTheme();
  const styles = euiPopoverTitleStyles(euiTheme);
  const paddingStyles = useEuiPaddingCSS();
  const cssStyles = [
    styles.euiPopoverTitle,
    styles.panelPaddingSizes[panelPadding],
    // If a paddingSize is not directly provided, inherit from the EuiPopoverPanel
    paddingStyles[paddingSize || panelPadding],
  ];

  const classes = classNames('euiPopoverTitle', className);

  return (
    <div css={cssStyles} className={classes} {...rest}>
      {children}
    </div>
  );
};
