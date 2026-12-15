/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, {
  cloneElement,
  FunctionComponent,
  ReactElement,
  ReactNode,
  useRef,
} from 'react';
import classNames from 'classnames';
import {
  useEuiMemoizedStyles,
  useGeneratedHtmlId,
  useIsWithinMinBreakpoint,
  useCombinedRefs,
} from '../../services';
import { EuiFlyout, EuiFlyoutProps } from '../flyout';
import { euiCollapsibleNavStyles } from './collapsible_nav.styles';

// Extend all the flyout props except `onClose` because we handle this internally
export type EuiCollapsibleNavProps = Omit<
  EuiFlyoutProps<'nav' | 'div'>,
  'type' | 'pushBreakpoint'
> & {
  /**
   * ReactNode to render as this component's content
   */
  children?: ReactNode;
  /**
   * Shows the navigation flyout. The flyout is not rendered when `false`, unless it is docked.
   */
  isOpen?: boolean;
  /**
   * Keeps the nav always visible and pushes `<body>` content via padding, and hides the close button. Only applies at or above `dockedBreakpoint`; below it the nav stays an overlay controlled by `isOpen`.
   */
  isDocked?: boolean;
  /**
   * Named breakpoint (`xs` through `xl`) for the minimum window width at which `isDocked` takes effect.
   */
  dockedBreakpoint?: EuiFlyoutProps['pushMinBreakpoint'];
  /**
   * Toggle button element, rendered next to the nav. It is cloned with `aria-controls`, `aria-expanded` and `aria-pressed` set from `isOpen`. You still need to handle its `onClick`.
   */
  button?: ReactElement;
  /**
   * Keeps the `button` rendered while the nav is docked. By default the button is removed when docked.
   */
  showButtonIfDocked?: boolean;
};

/**
 * A navigation flyout that opens from the side of the page and can dock to push page content.
 *
 * @example
 * ```tsx
 * const [isOpen, setIsOpen] = useState(false);
 *
 * <EuiCollapsibleNav
 *   isOpen={isOpen}
 *   onClose={() => setIsOpen(false)}
 *   button={
 *     <EuiButton onClick={() => setIsOpen(!isOpen)}>Toggle nav</EuiButton>
 *   }
 * >
 *   <EuiCollapsibleNavGroup title="Nav group" iconType="logoElastic">
 *     <EuiText size="s">
 *       <p>Nav content</p>
 *     </EuiText>
 *   </EuiCollapsibleNavGroup>
 * </EuiCollapsibleNav>
 * ```
 * @see {@link https://eui.elastic.co/docs/components/collapsible-nav/|EuiCollapsibleNav documentation}
 * @see {@link https://eui.elastic.co/docs/components/collapsible-nav.md|EuiCollapsibleNav documentation as Markdown, for agents}
 */
export const EuiCollapsibleNav: FunctionComponent<EuiCollapsibleNavProps> = ({
  id,
  children,
  className,
  isDocked = false,
  isOpen = false,
  button,
  showButtonIfDocked = false,
  dockedBreakpoint = 'l',
  // Setting different EuiFlyout defaults
  as = 'nav',
  size = 320,
  side = 'left',
  ownFocus = true,
  outsideClickCloses = true,
  closeButtonPosition = 'outside',
  paddingSize = 'none',
  focusTrapProps: _focusTrapProps = {},
  ...rest
}) => {
  const flyoutID = useGeneratedHtmlId({
    conditionalId: id,
    suffix: 'euiCollapsibleNav',
  });
  const buttonRef = useRef();
  const combinedButtonRef = useCombinedRefs([button?.props.ref, buttonRef]);
  const focusTrapProps: EuiFlyoutProps['focusTrapProps'] = {
    ..._focusTrapProps,
    shards: [buttonRef, ...(_focusTrapProps.shards || [])],
  };

  const windowIsLargeEnoughToPush = useIsWithinMinBreakpoint(dockedBreakpoint);
  const navIsDocked = isDocked && windowIsLargeEnoughToPush;
  const flyoutType = navIsDocked ? 'push' : 'overlay';

  const classes = classNames('euiCollapsibleNav', className);
  const styles = useEuiMemoizedStyles(euiCollapsibleNavStyles);
  const cssStyles = [styles.euiCollapsibleNav, styles[flyoutType]];

  // Show a trigger button if one was passed but
  // not if navIsDocked and showButtonIfDocked is false
  const trigger =
    navIsDocked && !showButtonIfDocked
      ? undefined
      : button &&
        cloneElement(button as ReactElement, {
          'aria-controls': flyoutID,
          'aria-expanded': isOpen,
          'aria-pressed': isOpen,
          // When EuiOutsideClickDetector is enabled, we don't want both the toggle button and document touches/clicks to happen, they'll cancel eachother out
          onTouchEnd: (e: React.MouseEvent<HTMLElement>) => {
            e.nativeEvent.stopImmediatePropagation();
          },
          onMouseUpCapture: (e: React.MouseEvent<HTMLElement>) => {
            e.nativeEvent.stopImmediatePropagation();
          },
          ref: combinedButtonRef,
        });

  const flyout = (
    <EuiFlyout
      id={flyoutID}
      session="never"
      css={cssStyles}
      className={classes}
      // Flyout props we set different defaults for
      as={as}
      size={size}
      side={side}
      ownFocus={ownFocus}
      outsideClickCloses={outsideClickCloses}
      closeButtonPosition={closeButtonPosition}
      paddingSize={paddingSize}
      focusTrapProps={focusTrapProps}
      {...rest}
      // Props dependent on internal docked status
      type={flyoutType}
      hideCloseButton={navIsDocked}
      pushMinBreakpoint={dockedBreakpoint}
    >
      {children}
    </EuiFlyout>
  );

  return (
    <>
      {trigger}
      {(isOpen || navIsDocked) && flyout}
    </>
  );
};
