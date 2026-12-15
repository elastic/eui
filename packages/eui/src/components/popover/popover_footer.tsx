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
import { euiPopoverFooterStyles } from './popover_footer.styles';
import { EuiPopoverPanelContext } from './popover_panel/_popover_panel';

/**
 * Footer section at the bottom of an `EuiPopover`, separated from the content by a border.
 */
export type EuiPopoverFooterProps = FunctionComponent<
  HTMLAttributes<HTMLDivElement> &
    CommonProps & {
      /**
       * Padding on all sides of the footer. Inherits the `panelPaddingSize` of the containing `EuiPopover` when unset.
       */
      paddingSize?: EuiPaddingSize;
    }
>;

/**
 * Footer at the bottom of an `EuiPopover` panel, set apart from the content by a divider.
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
 *   <EuiPopoverFooter>
 *     <EuiText size="xs">Footer caption</EuiText>
 *   </EuiPopoverFooter>
 * </EuiPopover>
 * ```
 * @see {@link https://eui.elastic.co/docs/components/popover/|EuiPopoverFooter documentation}
 * @see {@link https://eui.elastic.co/docs/components/popover.md|EuiPopoverFooter documentation as Markdown, for agents}
 */
export const EuiPopoverFooter: EuiPopoverFooterProps = ({
  children,
  className,
  paddingSize,
  ...rest
}) => {
  const { paddingSize: panelPadding } = useContext(EuiPopoverPanelContext);
  const euiTheme = useEuiTheme();
  const styles = euiPopoverFooterStyles(euiTheme);
  const paddingStyles = useEuiPaddingCSS();
  const cssStyles = [
    styles.euiPopoverFooter,
    styles.panelPaddingSizes[panelPadding],
    paddingStyles[paddingSize || panelPadding], // If a paddingSize is not directly provided, inherit from the EuiPopoverPanel
  ];

  const classes = classNames('euiPopoverFooter', className);

  return (
    <div css={cssStyles} className={classes} {...rest}>
      {children}
    </div>
  );
};
