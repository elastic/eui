/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, {
  PropsWithChildren,
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  HTMLAttributes,
  FunctionComponent,
  ReactElement,
  ReactNode,
  Ref,
} from 'react';
import classNames from 'classnames';

import {
  useEuiMemoizedStyles,
  getSecureRelForTarget,
  cloneElementWithCss,
} from '../../services';
import { validateHref } from '../../services/security/href_validator';
import { type EuiDisabledProps } from '../../services/hooks/useEuiDisabledElement';
import { type _EuiExtendedButtonColor } from '../../global_styling';
import { CommonProps, keysOf } from '../common';
import { EuiIcon, type IconType } from '../icon';
import { EuiToolTipProps } from '../tool_tip';

import { euiContextMenuItemStyles } from './context_menu_item.styles';
import { EuiListItemLayout, EuiListItemLayoutProps } from '../list_item_layout';

export type EuiContextMenuItemIcon = IconType | ReactElement<any> | HTMLElement;

export type EuiContextMenuItemLayoutAlignment = 'center' | 'top' | 'bottom';

export interface EuiContextMenuItemProps
  extends PropsWithChildren,
    CommonProps,
    Pick<EuiDisabledProps, 'hasAriaDisabled'> {
  /**
   * Icon shown before the text. Accepts an icon type or an icon element.
   */
  icon?: EuiContextMenuItemIcon;
  /**
   * Shows a right chevron to signal that the item opens another panel. `EuiContextMenu` sets it for items with `panel`.
   */
  hasPanel?: boolean;
  /**
   * Disables the item. Items with an invalid `href` are disabled too. Use `hasAriaDisabled` to keep it focusable.
   */
  disabled?: boolean;
  /**
   * Called with the click event. Without `onClick`, `href` or `toolTipContent` the item renders as a non-interactive `div`.
   */
  onClick?: (event: React.MouseEvent) => void;
  /**
   * Ref to the item's element: a `button`, link or `div`, depending on the other props.
   */
  buttonRef?: Ref<HTMLButtonElement>;
  role?: HTMLAttributes<HTMLElement>['role'];
  /**
   * Content of a tooltip shown on the right of the item on hover or focus. Needed for `toolTipProps` to apply.
   */
  toolTipContent?: ReactNode;
  /**
   * Optional configuration to pass to the underlying [EuiToolTip](https://eui.elastic.co/docs/components/display/tooltip/).
   * Accepts any prop that EuiToolTip does, except for `content` and `children`.
   */
  toolTipProps?: Partial<Omit<EuiToolTipProps, 'content' | 'children'>>;
  /**
   * Renders the item as a link to this URL. A disabled item renders as a disabled button instead.
   */
  href?: string;
  /**
   * Link target. `_blank` also adds the external link icon and a secure `rel`.
   */
  target?: string;
  rel?: string;
  /**
   * @deprecated - will be removed in the future and handled statically as `center`
   * How to align icon with content of button
   */
  layoutAlign?: EuiContextMenuItemLayoutAlignment;
  /**
   * Applies a color to the text and icon of the item.
   *
   * Deprecated: This won't match all `EuiButtonEmpty` colors in the near future.
   * Use supported variants "text" and "danger".
   *
   */
  color?: _EuiExtendedButtonColor;
  /**
   * Shows an icon indicating an external link. Only applies to links (`href`), and is on by default for `target="_blank"`; set `false` to hide it.
   */
  external?: boolean;
}

type Props = CommonProps &
  Omit<
    ButtonHTMLAttributes<HTMLButtonElement>,
    'type' | 'onClick' | 'disabled'
  > &
  EuiContextMenuItemProps;

const layoutAlignToClassNames: {
  [align in EuiContextMenuItemLayoutAlignment]: string | null;
} = {
  center: null,
  top: 'euiContextMenu__itemLayout--top',
  bottom: 'euiContextMenu__itemLayout--bottom',
};

export const LAYOUT_ALIGN = keysOf(layoutAlignToClassNames);

/**
 * An item of a context menu panel: a button, link or plain row, optionally with an icon, tooltip or arrow to another panel.
 *
 * @example
 * ```tsx
 * const [isPopoverOpen, setIsPopoverOpen] = useState(false);
 *
 * const [rowSize, setRowSize] = useState(50);
 *
 * const closePopover = () => setIsPopoverOpen(false);
 *
 * const items = [10, 20, 50, 100].map((size) => (
 *   <EuiContextMenuItem
 *     key={size}
 *     icon={size === rowSize ? 'check' : 'empty'}
 *     aria-current={size === rowSize ? 'true' : undefined}
 *     onClick={() => {
 *       closePopover();
 *       setRowSize(size);
 *     }}
 *   >
 *     {size} rows
 *   </EuiContextMenuItem>
 * ));
 *
 * <EuiPopover
 *   aria-label="Rows per page"
 *   button={
 *     <EuiButtonEmpty
 *       size="s"
 *       iconType="chevronSingleDown"
 *       iconSide="right"
 *       onClick={() => setIsPopoverOpen(!isPopoverOpen)}
 *     >
 *       Rows per page: {rowSize}
 *     </EuiButtonEmpty>
 *   }
 *   isOpen={isPopoverOpen}
 *   closePopover={closePopover}
 *   panelPaddingSize="none"
 *   anchorPosition="downLeft"
 * >
 *   <EuiContextMenuPanel items={items} />
 * </EuiPopover>
 * ```
 * @see {@link https://eui.elastic.co/docs/components/context-menu/|EuiContextMenuItem documentation}
 * @see {@link https://eui.elastic.co/docs/components/context-menu.md|EuiContextMenuItem documentation as Markdown, for agents}
 */
export const EuiContextMenuItem: FunctionComponent<Props> = ({
  children,
  className,
  hasPanel,
  icon,
  buttonRef,
  disabled: _disabled,
  layoutAlign = 'center',
  toolTipContent,
  toolTipProps,
  href,
  target,
  rel,
  color = 'text',
  external,
  hasAriaDisabled,
  ...rest
}) => {
  const isHrefValid = !href || validateHref(href);
  const disabled = _disabled || !isHrefValid;

  const classes = classNames('euiContextMenuItem', className);
  const anchorClasses = classNames(
    'eui-displayBlock',
    toolTipProps?.anchorClassName
  );

  const styles = useEuiMemoizedStyles(euiContextMenuItemStyles);
  const cssStyles = [
    styles.euiContextMenuItem,
    styles.layoutAlign[layoutAlign],
    !disabled && color !== 'text' && styles.colors[color],
  ];
  const textStyles = [styles.text.euiContextMenuItem__text];

  const iconInstance =
    icon &&
    (typeof icon === 'string' ? (
      <EuiIcon
        type={icon}
        size="m"
        className="euiContextMenu__icon"
        css={styles.euiContextMenu__icon}
        color="inherit" // forces the icon to inherit its parent color
        aria-hidden={true}
      />
    ) : (
      // Assume it's already an instance of an icon.
      cloneElementWithCss(icon, {
        css: styles.euiContextMenu__icon,
      })
    ));

  const arrow = hasPanel && (
    <EuiIcon
      type="chevronSingleRight"
      size="m"
      className="euiContextMenu__arrow"
      css={styles.euiContextMenuItem__arrow}
      aria-hidden={true}
    />
  );

  const isLink = href && !disabled;
  const isButton = !isLink && (href || rest.onClick || toolTipContent);

  const commonProps = {
    css: cssStyles,
    className: classes,
  };

  const buttonProps = isButton
    ? {
        element: 'button',
        type: 'button',
        ref: buttonRef,
        ...rest,
      }
    : {};

  const secureRel = isLink
    ? getSecureRelForTarget({ href, target, rel })
    : undefined;

  const linkProps = isLink
    ? {
        element: 'a',
        href,
        target,
        rel: secureRel,
        ref: buttonRef as Ref<HTMLAnchorElement>,
        external,
        ...(rest as AnchorHTMLAttributes<HTMLAnchorElement>),
      }
    : {};

  const divProps =
    !isButton && !isLink
      ? {
          element: 'div',
          ref: buttonRef as Ref<HTMLDivElement>,
          ...(rest as HTMLAttributes<HTMLDivElement>),
        }
      : {};

  const props = {
    ...commonProps,
    ...divProps,
    ...buttonProps,
    ...linkProps,
  } as EuiListItemLayoutProps;

  return (
    <EuiListItemLayout
      {...props}
      role={props.role}
      showIndicator={false}
      prepend={iconInstance}
      append={arrow}
      textWrap="wrap"
      isDisabled={disabled}
      hasAriaDisabled={hasAriaDisabled}
      textProps={{
        className: 'euiContextMenuItem__text',
        css: textStyles,
      }}
      tooltipProps={
        toolTipContent
          ? {
              ...toolTipProps,
              position: 'right',
              anchorClassName: anchorClasses,
              content: toolTipContent,
            }
          : undefined
      }
    >
      {children}
    </EuiListItemLayout>
  );
};
