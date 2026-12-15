/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, {
  AriaAttributes,
  FunctionComponent,
  HTMLAttributes,
  MouseEventHandler,
  ReactNode,
  JSX,
} from 'react';
import classNames from 'classnames';

import { getSecureRelForTarget, useEuiMemoizedStyles } from '../../../services';
import { CommonProps, ExclusiveUnion } from '../../common';
import { EuiToolTip, EuiToolTipProps, ToolTipPositions } from '../../tool_tip';
import { EuiIcon, IconType } from '../../icon';

import { euiBetaBadgeStyles } from './beta_badge.styles';

export const COLORS = ['accent', 'subdued', 'hollow', 'warning'] as const;
export type BetaBadgeColor = (typeof COLORS)[number];

export const SIZES = ['s', 'm'] as const;
export type BetaBadgeSize = (typeof SIZES)[number];

export const ALIGNMENTS = ['baseline', 'middle'] as const;
export type BetaBadgeAlignment = (typeof ALIGNMENTS)[number];

type WithButtonProps = {
  /**
   * Called when the user clicks the badge. Renders the badge as a button.
   */
  onClick?: MouseEventHandler<HTMLButtonElement>;

  /**
   * Accessible name for the badge when it is a button or link. Replaces the `label` for assistive technology.
   */
  onClickAriaLabel?: AriaAttributes['aria-label'];
} & Omit<HTMLAttributes<HTMLButtonElement>, 'onClick' | 'color'>;

type WithAnchorProps = {
  /**
   * Renders the badge as a link to this URL.
   */
  href: string;
  /**
   * Where to open the link, for example `_blank`. Only applies with `href`.
   */
  target?: string;
  /**
   * Link `rel` attribute. `noreferrer` is always added, and `noopener` when `target` is `_blank`. Only applies with `href`.
   */
  rel?: string;
} & Omit<HTMLAttributes<HTMLAnchorElement>, 'href' | 'color' | 'onClick'>;

type WithSpanProps = Omit<
  HTMLAttributes<HTMLSpanElement>,
  'onClick' | 'color' | 'title'
>;

// `label` prop can be a `ReactNode` only if `title` or `tooltipContent` is provided
type LabelAsNode = ExclusiveUnion<
  {
    title: string;
    tooltipContent?: ReactNode;
  },
  {
    tooltipContent: ReactNode;
    title?: string;
  }
> & {
  label: ReactNode;
};

// Must be `type` instead of `interface`
// https://github.com/elastic/eui/issues/6085
type LabelAsString = {
  /**
   * One word label like "Beta" or "Lab"
   */
  label: string;
};

type BadgeProps = {
  /**
   * Shows this icon instead of the `label`, and renders the badge as a circle. The `label` is still used for the `title` and tooltip.
   */
  iconType?: IconType;

  /**
   * One word label like "Beta" or "Lab"
   */
  label: ReactNode;

  /**
   * Content of a tooltip shown on hover and focus. Makes a badge without `onClick` or `href` focusable.
   */
  tooltipContent?: ReactNode;

  /**
   * Where the tooltip appears relative to the badge.
   */
  tooltipPosition?: ToolTipPositions;

  /**
   * Props passed to the `span` that wraps the badge, or to the tooltip anchor when `tooltipContent` is set.
   */
  anchorProps?: EuiToolTipProps['anchorProps'];

  /**
   * Sets the tooltip title, or the native `title` attribute when there is no tooltip. Defaults to the `label`. Required when `label` is not a string.
   */
  title?: string;
  /**
   * Sets the color of the badge.
   */
  color?: BetaBadgeColor;
  /**
   * Sets the size of the badge.
   */
  size?: BetaBadgeSize;
  /**
   * Sets the `vertical-align` of the badge to align it with surrounding text (`baseline`) or its middle (`middle`).
   */
  alignment?: BetaBadgeAlignment;
} & ExclusiveUnion<LabelAsNode, LabelAsString>;

export type EuiBetaBadgeProps = CommonProps &
  ExclusiveUnion<
    ExclusiveUnion<WithButtonProps, WithAnchorProps>,
    WithSpanProps
  > &
  BadgeProps;

/**
 * A badge that marks a feature as not yet generally available.
 *
 * @example
 * ```tsx
 * <EuiBetaBadge
 *   label="Beta"
 *   tooltipContent="This functionality is still under development and not ready for production usage."
 * />
 * ```
 * @see {@link https://eui.elastic.co/docs/components/beta-badge/|EuiBetaBadge documentation}
 * @see {@link https://eui.elastic.co/docs/components/beta-badge.md|EuiBetaBadge documentation as Markdown, for agents}
 */
export const EuiBetaBadge: FunctionComponent<EuiBetaBadgeProps> = ({
  className,
  label,
  color = 'hollow',
  tooltipContent,
  tooltipPosition = 'top',
  anchorProps,
  title,
  iconType,
  onClick,
  onClickAriaLabel,
  href,
  rel,
  target,
  size = 'm',
  alignment = 'baseline',
  ...rest
}) => {
  const singleLetter = !!(typeof label === 'string' && label.length === 1);
  const isCircular = iconType || singleLetter;

  const classes = classNames('euiBetaBadge', className);

  const styles = useEuiMemoizedStyles(euiBetaBadgeStyles);
  const cssStyles = [
    styles.euiBetaBadge,
    styles[color],
    styles[size],
    styles[alignment],
    isCircular
      ? styles.badgeSizes.circle[size]
      : styles.badgeSizes.default[size],
  ];

  let icon: JSX.Element | undefined;
  if (iconType) {
    icon = (
      <EuiIcon
        css={styles.euiBetaBadge__icon}
        className="euiBetaBadge__icon"
        type={iconType}
        size={size === 'm' ? 'm' : 's'}
        aria-hidden="true"
        color="inherit" // forces the icon to inherit its parent color
      />
    );
  }

  const Element = href ? 'a' : 'button';
  const relObj: {
    href?: string;
    target?: string;
    rel?: string;
    onClick?:
      | ((event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void)
      | ((event: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => void);
  } = {};

  if (href) {
    relObj.href = href;
    relObj.target = target;
    relObj.rel = getSecureRelForTarget({ href, target, rel });
  }
  if (onClick) {
    relObj.onClick = onClick;
  }

  let content;
  if (onClick || href) {
    content = (
      <Element
        aria-label={onClickAriaLabel}
        css={cssStyles}
        className={classes}
        title={typeof label === 'string' ? label : title}
        {...(relObj as HTMLAttributes<HTMLElement>)}
        {...(rest as HTMLAttributes<HTMLElement>)}
      >
        {icon || label}
      </Element>
    );
    if (tooltipContent) {
      return (
        <EuiToolTip
          position={tooltipPosition}
          content={tooltipContent}
          title={title || label}
          anchorProps={anchorProps}
        >
          {content}
        </EuiToolTip>
      );
    } else {
      return <span {...anchorProps}>{content}</span>;
    }
  } else {
    if (tooltipContent) {
      return (
        <EuiToolTip
          position={tooltipPosition}
          content={tooltipContent}
          title={title || label}
          anchorProps={anchorProps}
        >
          <span
            tabIndex={0}
            role="button"
            css={cssStyles}
            className={classes}
            {...rest}
          >
            {icon || label}
          </span>
        </EuiToolTip>
      );
    } else {
      const spanTitle = title || label;
      if (spanTitle && typeof spanTitle !== 'string') {
        console.warn(
          `Only string titles are permitted on badges that do not use tooltips. Found: ${typeof spanTitle}`
        );
      }
      return (
        <span {...anchorProps}>
          <span
            className={classes}
            title={spanTitle as string}
            css={cssStyles}
            {...rest}
          >
            {icon || label}
          </span>
        </span>
      );
    }
  }
};
