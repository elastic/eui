/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, {
  MouseEventHandler,
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  FunctionComponent,
  ReactNode,
  useContext,
} from 'react';
import classNames from 'classnames';

import { getSecureRelForTarget, useEuiMemoizedStyles } from '../../services';
import { CommonProps, ExclusiveUnion } from '../common';
import { validateHref } from '../../services/security/href_validator';

import { euiTabStyles, euiTabContentStyles } from './tab.styles';
import { EuiTabsContext } from './tabs_context';

export interface EuiTabProps extends CommonProps {
  /**
   * Marks the tab as the selected one. Sets `aria-selected` and makes only the selected tab part of the tab order.
   */
  isSelected?: boolean;
  /**
   * Disables the tab. A tab with an invalid `href` is also disabled.
   */
  disabled?: boolean;
  /**
   * Places content before the tab content/children.
   * Will be excluded from interactive effects.
   */
  prepend?: ReactNode;
  /**
   * Places content after the tab content/children.
   * Will be excluded from interactive effects.
   */
  append?: ReactNode;
}

type EuiTabPropsForAnchor = EuiTabProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'onClick' | 'href'> & {
    /**
     * Renders the tab as a link. Unsafe URLs are rejected and render a disabled button instead.
     */
    href?: string;
    /**
     * Called when the user clicks the tab.
     */
    onClick?: MouseEventHandler<HTMLAnchorElement>;
  };

type EuiTabPropsForButton = EuiTabProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onClick'> & {
    /**
     * Called when the user clicks the tab.
     */
    onClick?: MouseEventHandler<HTMLButtonElement>;
  };

export type Props = ExclusiveUnion<EuiTabPropsForAnchor, EuiTabPropsForButton>;

/**
 * A single tab of `EuiTabs`. Renders a button, or a link when `href` is set.
 *
 * @example
 * ```tsx
 * const [selectedId, setSelectedId] = useState('cobalt');
 *
 * <EuiTabs>
 *   <EuiTab
 *     isSelected={selectedId === 'cobalt'}
 *     onClick={() => setSelectedId('cobalt')}
 *   >
 *     Cobalt
 *   </EuiTab>
 *   <EuiTab
 *     isSelected={selectedId === 'dextrose'}
 *     onClick={() => setSelectedId('dextrose')}
 *   >
 *     Dextrose
 *   </EuiTab>
 * </EuiTabs>
 * ```
 * @see {@link https://eui.elastic.co/docs/components/tabs/|EuiTab documentation}
 * @see {@link https://eui.elastic.co/docs/components/tabs.md|EuiTab documentation as Markdown, for agents}
 */
export const EuiTab: FunctionComponent<Props> = ({
  isSelected,
  children,
  className,
  disabled: _disabled,
  href,
  target,
  rel,
  prepend,
  append,
  ...rest
}) => {
  const { size, expand } = useContext(EuiTabsContext);
  const isHrefValid = !href || validateHref(href);
  const disabled = _disabled || !isHrefValid;

  // Keep CSS classnames for reference
  const classes = classNames('euiTab', className, {
    'euiTab-isSelected': isSelected,
  });

  const tabStyles = useEuiMemoizedStyles(euiTabStyles);
  const cssTabStyles = [
    tabStyles.euiTab,
    expand && tabStyles.expanded,
    disabled && tabStyles.disabled.disabled,
    isSelected && (disabled ? tabStyles.disabled.selected : tabStyles.selected),
  ];

  const tabContentStyles = useEuiMemoizedStyles(euiTabContentStyles);
  const cssTabContentStyles = [
    tabContentStyles.euiTab__content,
    size && tabContentStyles[size],
  ];

  const prependNode = prepend && (
    <span className="euiTab__prepend">{prepend}</span>
  );
  const appendNode = append && <span className="euiTab__append">{append}</span>;

  //  <a> elements don't respect the `disabled` attribute. So if we're disabled, we'll just pretend
  //  this is a button and piggyback off its disabled styles.
  if (href && !disabled) {
    const secureRel = getSecureRelForTarget({ href, target, rel });

    return (
      <a
        role="tab"
        aria-selected={!!isSelected}
        tabIndex={isSelected ? 0 : -1}
        className={classes}
        css={cssTabStyles}
        href={href}
        target={target}
        rel={secureRel}
        {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}
      >
        {prependNode}
        <span
          className="euiTab__content eui-textTruncate"
          css={cssTabContentStyles}
        >
          {children}
        </span>
        {appendNode}
      </a>
    );
  }

  return (
    <button
      role="tab"
      aria-selected={!!isSelected}
      tabIndex={isSelected ? 0 : -1}
      type="button"
      className={classes}
      css={cssTabStyles}
      disabled={disabled}
      {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {prependNode}
      <span
        className="euiTab__content eui-textTruncate"
        css={cssTabContentStyles}
      >
        {children}
      </span>
      {appendNode}
    </button>
  );
};
