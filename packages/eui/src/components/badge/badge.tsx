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
  Ref,
  useMemo,
} from 'react';
import classNames from 'classnames';

import {
  useEuiTheme,
  useEuiMemoizedStyles,
  getSecureRelForTarget,
} from '../../services';
import { validateHref } from '../../services/security/href_validator';
import { CommonProps, ExclusiveUnion, PropsOf } from '../common';
import { EuiInnerText } from '../inner_text';
import { EuiIcon, IconType } from '../icon';
import {
  getTextColor,
  getIsValidColor,
  getCustomInteractiveColors,
} from './color_utils';
import {
  warnIfContrastBelowMin,
  wcagContrastMin,
} from '../../services/color/contrast';

import { euiBadgeStyles } from './badge.styles';

export const ICON_SIDES = ['left', 'right'] as const;
type IconSide = (typeof ICON_SIDES)[number];

export const COLORS = [
  'default',
  'hollow',
  'primary',
  'accent',
  'neutral',
  'success',
  'warning',
  'risk',
  'danger',
] as const;
export type BadgeColor = (typeof COLORS)[number];

type WithButtonProps = {
  /**
   * Makes the badge a button and is called with the click event. Needs `onClickAriaLabel`.
   */
  onClick: MouseEventHandler<HTMLButtonElement>;

  /**
   * Accessible label of the clickable badge. Needed with `onClick`, which logs a warning without it.
   */
  onClickAriaLabel: AriaAttributes['aria-label'];
} & Omit<HTMLAttributes<HTMLButtonElement>, 'onClick' | 'color'>;

type WithAnchorProps = {
  /**
   * Renders the badge as a link to this URL. Ignored when the badge is disabled.
   */
  href: string;
  /**
   * Where to open the link, such as `_blank`. Only applies when `href` is set.
   */
  target?: string;
  /**
   * Link `rel` attribute. `noreferrer` is always added, and `noopener` is added for `_blank` targets. Only applies when `href` is set.
   */
  rel?: string;
} & Omit<HTMLAttributes<HTMLAnchorElement>, 'href' | 'color' | 'onClick'>;

type WithSpanProps = Omit<HTMLAttributes<HTMLSpanElement>, 'onClick' | 'color'>;

interface WithIconOnClick {
  /**
   * Turns the icon into a separate button and is called with the click event. Needs `iconType` and `iconOnClickAriaLabel`.
   */
  iconOnClick: MouseEventHandler<HTMLButtonElement>;

  /**
   * Accessible label and tooltip of the icon button. Needed with `iconOnClick`, which logs a warning without it.
   */
  iconOnClickAriaLabel: AriaAttributes['aria-label'];
}

export type EuiBadgeProps = {
  /**
   * Icon shown in the badge. Accepts any `type` that EuiIcon accepts. Without `children`, the badge renders as icon only.
   */
  iconType?: IconType;

  /**
   * Side of the text where the icon is shown.
   */
  iconSide?: IconSide;

  /**
   * Named palette color, or a custom CSS color such as a hex value (`#FFFFFF`). Custom colors get an automatically chosen text color and warn when contrast is too low.
   */
  color?: BadgeColor | string;

  /**
   * Whether the badge should use filled (more intense) colors.
   * It has no effect when a non-named color is passed to the `color` prop.
   * @default false
   */
  fill?: boolean;

  /**
   * Disables the badge, including its click buttons, and applies the disabled style instead of `color`. An invalid `href` disables it too.
   */
  isDisabled?: boolean;

  /**
   * Props passed to the `EuiIcon` inside the `iconOnClick` button. Only applies when `iconOnClick` is set.
   */
  closeButtonProps?: Partial<PropsOf<typeof EuiIcon>>;
} & CommonProps &
  ExclusiveUnion<WithIconOnClick, {}> &
  ExclusiveUnion<
    ExclusiveUnion<WithButtonProps, WithAnchorProps>,
    WithSpanProps
  >;

/**
 * A small label for status, category or metadata. Can be a plain label, a link, a button, or have a clickable icon.
 *
 * @example
 * ```tsx
 * <EuiBadge>Badge text</EuiBadge>
 * ```
 * @see {@link https://eui.elastic.co/docs/components/badge/|EuiBadge documentation}
 * @see {@link https://eui.elastic.co/docs/components/badge.md|EuiBadge documentation as Markdown, for agents}
 */
export const EuiBadge: FunctionComponent<EuiBadgeProps> = ({
  children,
  color = 'default',
  fill = false,
  iconType,
  iconSide = 'left',
  className,
  isDisabled: _isDisabled,
  onClick,
  iconOnClick,
  onClickAriaLabel,
  iconOnClickAriaLabel,
  closeButtonProps,
  href,
  rel,
  target,
  style,
  ...rest
}) => {
  const isHrefValid = !href || validateHref(href);
  const isDisabled = _isDisabled || !isHrefValid;
  const isNamedColor = COLORS.includes(color as BadgeColor);
  const isIconOnly = !children && !!iconType;

  const euiThemeContext = useEuiTheme();

  const customColorStyles = useMemo(() => {
    // Disabled badges should not have custom colors
    if (isDisabled) return style;
    // Named colors set their styles via Emotion CSS and not inline styles
    if (isNamedColor) return style;

    // Do our best to ensure custom colors provide sufficient contrast
    try {
      // Set dark or light text color based upon best contrast
      const textColor = getTextColor(euiThemeContext, color);
      // These values are approximations as we don't know what custom color is passed
      const customInteractiveColors = getCustomInteractiveColors(
        euiThemeContext,
        color
      );

      // Emit a warning if contrast is below WCAG threshold (centralized util)
      warnIfContrastBelowMin(textColor, color, wcagContrastMin);

      return {
        '--euiBadgeBackgroundColor': color,
        '--euiBadgeTextColor': textColor,
        '--euiBadgeBackgroundHoverColor':
          customInteractiveColors.backgroundHover,
        '--euiBadgeBackgroundActiveColor':
          customInteractiveColors.backgroundActive,
        ...style,
      };
    } catch (err) {
      if (!getIsValidColor(color)) {
        console.warn(
          'EuiBadge expects a valid color. This can either be a three or six ' +
            `character hex value, rgb(a) value, hsv value, hollow, or one of the following: ${COLORS}. ` +
            `Instead got ${color}.`
        );
      }
    }
  }, [color, isNamedColor, isDisabled, style, euiThemeContext]);

  const styles = useEuiMemoizedStyles(euiBadgeStyles);

  const clickableCssStyles =
    styles.clickable[
      isNamedColor
        ? color === 'hollow'
          ? 'hollow'
          : !fill
          ? 'base'
          : 'fill'
        : 'custom'
    ];
  const iconOnClickCssStyles = isNamedColor
    ? styles.iconClickable[
        color === 'hollow' ? 'hollow' : !fill ? 'base' : 'fill'
      ]
    : styles.iconClickable.custom;

  const cssStyles = [
    styles.euiBadge,
    isIconOnly && styles.iconOnly,
    ...(isDisabled
      ? [styles.disabled]
      : [
          isNamedColor && fill && styles.colors.fill[color as BadgeColor],
          isNamedColor && !fill && styles.colors.base[color as BadgeColor],
          !iconOnClick && (onClick || href) && clickableCssStyles,
          iconOnClick && !(onClick || href) && iconOnClickCssStyles,
        ]),
  ];

  const iconCssStyles = [styles.icon.euiBadge__icon, styles.icon[iconSide]];
  const iconButtonCssStyles = [
    styles.iconButton.euiBadge__iconButton,
    styles.iconButton[iconSide],
  ];

  const classes = classNames('euiBadge', className);

  const closeClassNames = classNames(
    'euiBadge__icon',
    closeButtonProps?.className
  );

  const Element = href && !isDisabled ? 'a' : 'button';
  const relObj: {
    href?: string;
    target?: string;
    rel?: string;
    onClick?:
      | ((event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void)
      | ((event: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => void);
  } = {};

  if (href && !isDisabled) {
    relObj.href = href;
    relObj.target = target;
    relObj.rel = getSecureRelForTarget({ href, target, rel });
  }
  if (onClick) {
    relObj.onClick = onClick;
  }

  let optionalIcon: ReactNode = null;
  if (iconType) {
    if (iconOnClick) {
      if (!iconOnClickAriaLabel) {
        console.warn(
          'When passing the iconOnClick props to EuiBadge, you must also provide iconOnClickAriaLabel'
        );
      }
      optionalIcon = (
        <button
          type="button"
          className="euiBadge__iconButton"
          css={iconButtonCssStyles}
          aria-label={iconOnClickAriaLabel}
          disabled={isDisabled}
          title={iconOnClickAriaLabel}
          onClick={iconOnClick}
        >
          <EuiIcon
            type={iconType}
            size="s"
            color="inherit" // forces the icon to inherit its parent color
            {...closeButtonProps}
            className={closeClassNames}
            css={[...iconCssStyles, closeButtonProps?.css]}
          />
        </button>
      );
    } else {
      optionalIcon = (
        <EuiIcon
          type={iconType}
          size="s"
          className="euiBadge__icon"
          css={iconCssStyles}
          color="inherit" // forces the icon to inherit its parent color
          aria-hidden={true}
        />
      );
    }
  }

  if (onClick && !onClickAriaLabel) {
    console.warn(
      'When passing onClick to EuiBadge, you must also provide onClickAriaLabel'
    );
  }

  const content = (
    <span className="euiBadge__content" css={styles.euiBadge__content}>
      {iconSide === 'left' && optionalIcon}
      {children && (
        <span className="euiBadge__text" css={styles.text.euiBadge__text}>
          {children}
        </span>
      )}
      {iconSide === 'right' && optionalIcon}
    </span>
  );

  if (iconOnClick) {
    return onClick || href ? (
      <span className={classes} css={cssStyles} style={customColorStyles}>
        <span className="euiBadge__content" css={styles.euiBadge__content}>
          {iconSide === 'left' && optionalIcon}
          <EuiInnerText>
            {(ref, innerText) => (
              <Element
                className="euiBadge__childButton"
                css={styles.euiBadge__childButton}
                disabled={isDisabled}
                aria-label={onClickAriaLabel}
                ref={ref}
                title={innerText}
                {...(relObj as HTMLAttributes<HTMLElement>)}
                {...(rest as HTMLAttributes<HTMLElement>)}
              >
                {children}
              </Element>
            )}
          </EuiInnerText>
          {iconSide === 'right' && optionalIcon}
        </span>
      </span>
    ) : (
      <EuiInnerText>
        {(ref, innerText) => (
          <span
            className={classes}
            css={cssStyles}
            style={customColorStyles}
            ref={ref}
            title={innerText}
            {...rest}
          >
            {content}
          </span>
        )}
      </EuiInnerText>
    );
  } else if (onClick || href) {
    return (
      <EuiInnerText>
        {(ref, innerText) => (
          <Element
            disabled={isDisabled}
            aria-label={onClickAriaLabel}
            className={classes}
            css={cssStyles}
            style={customColorStyles}
            ref={ref as Ref<HTMLButtonElement & HTMLAnchorElement>}
            title={innerText}
            {...(relObj as HTMLAttributes<HTMLElement>)}
            {...(rest as HTMLAttributes<HTMLElement>)}
          >
            {content}
          </Element>
        )}
      </EuiInnerText>
    );
  } else {
    return (
      <EuiInnerText>
        {(ref, innerText) => (
          <span
            className={classes}
            css={cssStyles}
            style={customColorStyles}
            ref={ref}
            title={innerText}
            {...rest}
          >
            {content}
          </span>
        )}
      </EuiInnerText>
    );
  }
};
