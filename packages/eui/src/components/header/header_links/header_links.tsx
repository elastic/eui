/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, {
  ReactNode,
  HTMLAttributes,
  FunctionComponent,
  useState,
  useEffect,
  useCallback,
  MouseEventHandler,
} from 'react';
import classNames from 'classnames';

import { useEuiMemoizedStyles } from '../../../services';
import { CommonProps } from '../../common';
import { EuiIcon, IconType } from '../../icon';
import { EuiPopover, EuiPopoverProps } from '../../popover';
import { EuiI18n } from '../../i18n';
import {
  EuiHeaderSectionItemButton,
  EuiHeaderSectionItemButtonProps,
} from '../header_section';
import { EuiBreakpointSize } from '../../../services/breakpoint';
import { EuiHideFor, EuiShowFor } from '../../responsive';

import { euiHeaderLinksStyles } from './header_links.styles';

export const GUTTER_SIZES = ['xxs', 'xs', 's', 'm', 'l'] as const;
type EuiHeaderLinksGutterSize = (typeof GUTTER_SIZES)[number];

type EuiHeaderLinksPopoverButtonProps =
  Partial<EuiHeaderSectionItemButtonProps> & {
    iconType?: IconType;
  };

export type EuiHeaderLinksProps = CommonProps &
  Omit<HTMLAttributes<HTMLElement>, 'children'> & {
    /**
     * Links to render, typically `EuiHeaderLink`s. Can be a function that receives a callback to close the popover shown at small sizes.
     */
    children?: ReactNode | ((closeMobilePopover: () => void) => ReactNode);
    /**
     * Space between the links. Only applies outside the popover.
     */
    gutterSize?: EuiHeaderLinksGutterSize;
    /**
     * Breakpoints at which the links collapse into a popover menu. Use `all` to always show the popover and `none` to never show it.
     */
    popoverBreakpoints?: EuiBreakpointSize[] | 'all' | 'none';
    /**
     * Props for the button that opens the popover (an `EuiHeaderSectionItemButton`). `iconType` sets its icon, `apps` by default.
     */
    popoverButtonProps?: EuiHeaderLinksPopoverButtonProps;
    /**
     * Props passed to the `EuiPopover` shown at small sizes. `button` and `closePopover` are set by the component.
     */
    popoverProps?: Omit<EuiPopoverProps, 'button' | 'closePopover'>;
  };

/**
 * Navigation list of header links that collapses into a popover menu at small screen sizes.
 *
 * @example
 * ```tsx
 * <EuiHeader
 *   sections={[
 *     {
 *       items: [<EuiHeaderLogo href="#" aria-label="Go to home page" />],
 *       breadcrumbs: [{ text: 'Management', href: '#' }, { text: 'Users' }],
 *     },
 *     {
 *       items: [
 *         <EuiHeaderLinks>
 *           <EuiHeaderLink>Docs</EuiHeaderLink>
 *           <EuiHeaderLink>Support</EuiHeaderLink>
 *         </EuiHeaderLinks>,
 *       ],
 *     },
 *   ]}
 * />
 * ```
 * @see {@link https://eui.elastic.co/docs/components/header/|EuiHeaderLinks documentation}
 * @see {@link https://eui.elastic.co/docs/components/header.md|EuiHeaderLinks documentation as Markdown, for agents}
 */
export const EuiHeaderLinks: FunctionComponent<EuiHeaderLinksProps> = ({
  children,
  className,
  gutterSize = 's',
  popoverBreakpoints = ['xs', 's'],
  popoverButtonProps,
  popoverProps,
  ...rest
}) => {
  const styles = useEuiMemoizedStyles(euiHeaderLinksStyles);

  const {
    onClick,
    iconType = 'apps',
    ...popoverButtonRest
  } = popoverButtonProps || {};

  const [mobileMenuIsOpen, setMobileMenuIsOpen] = useState(false);

  const onMenuButtonClick: MouseEventHandler<
    HTMLButtonElement & HTMLAnchorElement
  > = useCallback(
    (e) => {
      onClick?.(e);
      setMobileMenuIsOpen((mobileMenuIsOpen) => !mobileMenuIsOpen);
    },
    [onClick]
  );

  const closeMenu = useCallback(() => {
    setMobileMenuIsOpen(false);
  }, []);

  useEffect(() => {
    window.addEventListener('resize', closeMenu);
    return () => {
      window.removeEventListener('resize', closeMenu);
    };
  }, [closeMenu]);

  const classes = classNames('euiHeaderLinks', className);

  const renderedChildren =
    typeof children === 'function' ? children(closeMenu) : children;

  return (
    <EuiI18n token="euiHeaderLinks.appNavigation" default="App menu">
      {(appNavigation: string) => (
        <nav
          className={classes}
          css={styles.euiHeaderLinks}
          aria-label={appNavigation}
          {...rest}
        >
          <EuiHideFor sizes={popoverBreakpoints}>
            <div
              className="euiHeaderLinks__list"
              css={[
                styles.euiHeaderLinks__list,
                styles.gutterSizes[gutterSize],
              ]}
            >
              {renderedChildren}
            </div>
          </EuiHideFor>

          <EuiShowFor sizes={popoverBreakpoints}>
            <EuiPopover
              button={
                <EuiI18n
                  token="euiHeaderLinks.openNavigationMenu"
                  default="Open menu"
                >
                  {(openNavigationMenu: string) => (
                    <EuiHeaderSectionItemButton
                      aria-label={openNavigationMenu}
                      onClick={onMenuButtonClick}
                      {...popoverButtonRest}
                    >
                      <EuiIcon type={iconType} size="m" aria-hidden={true} />
                    </EuiHeaderSectionItemButton>
                  )}
                </EuiI18n>
              }
              isOpen={mobileMenuIsOpen}
              anchorPosition="downRight"
              closePopover={closeMenu}
              panelPaddingSize="s"
              repositionOnScroll
              {...popoverProps}
            >
              <div
                className="euiHeaderLinks__mobileList"
                css={styles.euiHeaderLinks__mobileList}
              >
                {renderedChildren}
              </div>
            </EuiPopover>
          </EuiShowFor>
        </nav>
      )}
    </EuiI18n>
  );
};
