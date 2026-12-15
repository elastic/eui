/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, {
  HTMLAttributes,
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
  ReactElement,
  MouseEventHandler,
  FunctionComponent,
} from 'react';
import classNames from 'classnames';

import {
  getSecureRelForTarget,
  useEuiMemoizedStyles,
  cloneElementWithCss,
  EuiDisabledProps,
} from '../../services';
import { validateHref } from '../../services/security/href_validator';
import { ExclusiveUnion, CommonProps } from '../common';
import { useInnerText } from '../inner_text';
import { EuiIcon, IconType, EuiIconProps } from '../icon';
import { EuiToolTipProps } from '../tool_tip';
import {
  EuiListItemLayout,
  EuiListItemLayoutAsAnchor,
  EuiListItemLayoutAsButton,
  EuiListItemLayoutAsLi,
  type EuiListItemLayoutProps,
} from '../list_item_layout/_list_item_layout';

import {
  EuiListGroupItemExtraAction,
  EuiListGroupItemExtraActionProps,
} from './list_group_item_extra_action';
import {
  euiListGroupItemStyles,
  euiListGroupItemTooltipStyles,
} from './list_group_item.styles';

export const COLORS = ['primary', 'text', 'subdued'] as const;
export type EuiListGroupItemColor = (typeof COLORS)[number];

export type EuiListGroupItemProps = CommonProps &
  Omit<
    ExclusiveUnion<
      ExclusiveUnion<
        ButtonHTMLAttributes<HTMLButtonElement>,
        Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'>
      >,
      HTMLAttributes<HTMLSpanElement>
    >,
    'onClick' | 'color' | 'target' | 'rel'
  > &
  EuiDisabledProps & {
    /**
     * Color of the item label and icon. Ignored while the item is active or disabled.
     * @default 'text'
     */
    color?: EuiListGroupItemColor;

    /**
     * Content of the item. Also used as the tooltip text unless `toolTipText` is set.
     */
    label: ReactNode;

    /**
     * Marks the item as selected and applies the active styles, which override `color`.
     */
    isActive?: boolean;

    /**
     * Renders the item as a link. An invalid or unsafe URL renders the item as a disabled button.
     * Avoid combining it with `onClick`.
     */
    href?: string;
    /**
     * Link `rel` attribute. Secure values are added automatically when `target` is `_blank`.
     */
    rel?: string;
    /**
     * Link `target` attribute, for example `_blank` to open in a new tab.
     */
    target?: string;
    /**
     * Shows an icon indicating an external link. Only applies with `href`. Defaults to `true` when `target` is `_blank`.
     */
    external?: boolean;

    /**
     * Type of the `EuiIcon` shown before the label. Takes precedence over `icon`.
     */
    iconType?: IconType;

    /**
     * Extra props passed to the `EuiIcon` rendered for `iconType`. Its `css` also applies to a custom `icon`.
     */
    iconProps?: Omit<EuiIconProps, 'type'>;

    /**
     * Custom element shown before the label instead of an `EuiIcon`. Ignored when `iconType` is set.
     */
    icon?: ReactElement;

    /**
     * Shows a tooltip on the item. Also removes the native `title` attribute from the label.
     */
    showToolTip?: boolean;

    /**
     * Props for an `EuiButtonIcon` shown at the end of the item. `iconType` is required. Set `alwaysShow` to keep it visible instead of showing on hover.
     */
    extraAction?: EuiListGroupItemExtraActionProps;

    /**
     * Renders the item as a button and is called when it is clicked. Avoid combining it with `href`.
     */
    onClick?: MouseEventHandler<HTMLButtonElement>;

    /**
     * Wraps a long label onto multiple lines instead of truncating it.
     */
    wrapText?: boolean;

    /**
     * Ref to the `button` element. Only set when the item renders as a button, for example with `onClick`.
     */
    buttonRef?: React.Ref<HTMLButtonElement>;

    /**
     * Text to be displayed in the tooltip when `showToolTip` is true.
     * By default the text will be same as the label text.
     */
    toolTipText?: string;

    /**
     * Allows customizing the tooltip shown when `showToolTip` is true.
     * Accepts any props that [EuiToolTip](https://eui.elastic.co/docs/components/display/tooltip/) accepts.
     */
    toolTipProps?: Partial<EuiToolTipProps>;
  };

/**
 * A single item of an `EuiListGroup`, rendered as a link, a button or plain text depending on `href` and `onClick`.
 *
 * @example
 * ```tsx
 * <EuiListGroup>
 *   <EuiListGroupItem label="First item" />
 *   <EuiListGroupItem label="Second item" />
 *   <EuiListGroupItem label="Third item" isActive />
 *   <EuiListGroupItem label="Fourth item" isDisabled />
 * </EuiListGroup>
 * ```
 * @see {@link https://eui.elastic.co/docs/components/list-group/|EuiListGroupItem documentation}
 * @see {@link https://eui.elastic.co/docs/components/list-group.md|EuiListGroupItem documentation as Markdown, for agents}
 */
export const EuiListGroupItem: FunctionComponent<EuiListGroupItemProps> = ({
  label,
  isActive = false,
  isDisabled: _isDisabled = false,
  href,
  rel,
  target,
  external,
  className,
  css: customCss,
  style,
  iconType,
  icon,
  iconProps,
  extraAction,
  onClick,
  color = 'text',
  showToolTip = false,
  wrapText,
  buttonRef,
  toolTipText,
  toolTipProps,
  ...rest
}) => {
  const isHrefValid = !href || validateHref(href);
  const isDisabled = _isDisabled || !isHrefValid;

  let iconNode;

  if (iconType) {
    iconNode = (
      <EuiIcon
        color="inherit" // forces the icon to inherit its parent color
        {...iconProps}
        type={iconType}
        className={classNames('euiListGroupItem__icon', iconProps?.className)}
        css={iconProps?.css}
      />
    );

    if (icon) {
      console.warn(
        'Both `iconType` and `icon` were passed to EuiListGroupItem but only one can exist. The `iconType` was used.'
      );
    }
  } else if (icon) {
    iconNode = cloneElementWithCss(icon, {
      css: iconProps?.css,
      className: classNames('euiListGroupItem__icon', icon.props.className),
    });
  }

  let extraActionNode;

  if (extraAction) {
    const {
      iconType,
      alwaysShow,
      isDisabled: actionIsDisabled,
      ...rest
    } = extraAction;

    extraActionNode = (
      <EuiListGroupItemExtraAction
        color={color === 'subdued' ? 'text' : color}
        iconType={iconType}
        alwaysShow={alwaysShow}
        {...rest}
        isDisabled={actionIsDisabled}
        parentIsDisabled={isDisabled}
      />
    );
  }

  // Only add the label as the title attribute if it's possibly truncated
  // Also ensure the value of the title attribute is a string
  const [ref, innerText] = useInnerText();
  const shouldRenderTitle = !wrapText && !showToolTip;
  const labelProps = {
    ref: shouldRenderTitle ? ref : undefined,
    className: 'euiListGroupItem__label',
    title: shouldRenderTitle
      ? typeof label === 'string'
        ? label
        : innerText
      : undefined,
  };

  const styles = useEuiMemoizedStyles(euiListGroupItemStyles);
  const cssInnerStyles = [
    styles.euiListGroupItem__inner,
    !isDisabled && !isActive && styles[color],
  ];

  let itemProps = {} as EuiListItemLayoutProps;

  if (href && !isDisabled) {
    itemProps = {
      element: 'a',
      className: 'euiListGroupItem__button',
      css: cssInnerStyles,
      href,
      target,
      rel: getSecureRelForTarget({ href, rel, target }),
      external,
      onClick: onClick as AnchorHTMLAttributes<HTMLAnchorElement>['onClick'],
      ...(rest as AnchorHTMLAttributes<HTMLAnchorElement>),
    } as EuiListItemLayoutAsAnchor;
  } else if ((href && isDisabled) || onClick) {
    itemProps = {
      element: 'button',
      type: 'button',
      className: 'euiListGroupItem__button',
      css: cssInnerStyles,
      onClick: onClick,
      ref: buttonRef,
      ...(rest as ButtonHTMLAttributes<HTMLButtonElement>),
    } as EuiListItemLayoutAsButton;
  } else {
    itemProps = {
      element: 'li',
      className: 'euiListGroupItem__text',
      css: cssInnerStyles,
      ...rest,
    } as EuiListItemLayoutAsLi;
  }

  const {
    className: itemClassName,
    css: itemCss,
    ...restItemProps
  } = itemProps;
  const classes = classNames('euiListGroupItem', className, itemClassName);

  const cssStyles = [styles.euiListGroupItem, itemCss, customCss];
  const tooltipStyles = euiListGroupItemTooltipStyles;

  const _tooltipProps = showToolTip
    ? ({
        content: toolTipText ?? label,
        position: 'right',
        ...toolTipProps,
        anchorClassName: classNames(
          'euiListGroupItem__tooltip',
          toolTipProps?.anchorClassName
        ),
        anchorProps: {
          ...toolTipProps?.anchorProps,
          css: [
            tooltipStyles.euiListGroupItem__tooltip,
            toolTipProps?.anchorProps?.css,
          ],
        },
      } as EuiToolTipProps)
    : undefined;

  return (
    <EuiListItemLayout
      className={classes}
      wrapperElement="li"
      css={cssStyles}
      style={style}
      {...restItemProps}
      tooltipProps={_tooltipProps}
      showIndicator={false}
      isSelected={isActive}
      isDisabled={isDisabled}
      prepend={iconNode}
      extraAction={extraActionNode}
      textWrap={wrapText ? 'wrap' : 'truncate'}
      textProps={labelProps}
    >
      {label}
    </EuiListItemLayout>
  );
};
