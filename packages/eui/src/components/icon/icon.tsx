/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, {
  FunctionComponent,
  ImgHTMLAttributes,
  ComponentType,
  SVGAttributes,
  CSSProperties,
  memo,
  useEffect,
  useRef,
  useState,
} from 'react';
import classNames from 'classnames';

import { CommonProps, keysOf } from '../common';

import { typeToPathMap } from './icon_map';
import { icon as empty } from './assets/empty';
import { enqueueStateChange } from '../../services/react';

import { htmlIdGenerator, useEuiMemoizedStyles } from '../../services';
export { COLORS } from './named_colors';
import { isNamedColor, NamedColor } from './named_colors';
import { euiIconStyles } from './icon.styles';

const getIsAppIcon = (iconType: IconType) => {
  if (typeof iconType !== 'string') return false;
  if (iconType === 'dataVisualizer') return true; // Special case
  if (iconType.indexOf('data:') === 0) return false; // Inline data URIs should be short-circuited for performance
  return iconType.endsWith('App') || iconType.endsWith('Job');
};

export const TYPES = keysOf(typeToPathMap);

export type EuiIconType = keyof typeof typeToPathMap;

export type IconType = EuiIconType | string | ComponentType;

// We accept arbitrary color strings, which are impossible to type.
export type IconColor = string | NamedColor;

export const SIZES = ['original', 's', 'm', 'l', 'xl', 'xxl'] as const;
export type IconSize = (typeof SIZES)[number];

export type EuiIconProps = CommonProps &
  Omit<SVGAttributes<SVGElement>, 'type' | 'color' | 'size'> & {
    /**
     * `Enum` is any of the named icons listed in the docs, `string` is usually a URL to an SVG file, and `elementType` is any React SVG component
     */
    type: IconType;
    /**
     * One of EUI's color palette or a valid CSS color value https://developer.mozilla.org/en-US/docs/Web/CSS/color_value.
     * Note that coloring only works if your SVG is removed of fill attributes.
     */
    color?: IconColor;
    /**
     * Note that every size other than `original` assumes the provided SVG sits on a square viewbox.
     */
    size?: IconSize;
    /**
     * Descriptive title for naming the icon based on its use
     */
    title?: string;
    /**
     * A unique identifier for the title element
     */
    titleId?: string;
    /**
     * Its value should be one or more element IDs
     */
    'aria-labelledby'?: string;
    /**
     * Callback when the icon has been loaded & rendered
     */
    onIconLoad?: () => void;
  };

interface IconState {
  icon: undefined | ComponentType | string;
  iconTitle: undefined | string;
  isLoading: boolean;
  neededLoading: boolean; // controls the fade-in animation, cached icons are immediately rendered
}

function isEuiIconType(x: EuiIconProps['type']): x is EuiIconType {
  return typeof x === 'string' && typeToPathMap.hasOwnProperty(x);
}

function getInitialIcon(icon: EuiIconProps['type']) {
  if (icon == null) {
    return undefined;
  }
  if (isEuiIconType(icon)) {
    if (iconComponentCache.hasOwnProperty(icon)) {
      return iconComponentCache[icon];
    }
    return undefined;
  }

  return icon;
}

const generateId = htmlIdGenerator();

let iconComponentCache: { [iconType: string]: ComponentType } = {};

export const clearIconComponentCache = (iconType?: EuiIconType) => {
  if (iconType != null) {
    delete iconComponentCache[iconType];
  } else {
    iconComponentCache = {};
  }
};

export const appendIconComponentCache = (iconTypeToIconComponentMap: {
  [iconType: string]: ComponentType;
}) => {
  for (const iconType in iconTypeToIconComponentMap) {
    if (iconTypeToIconComponentMap.hasOwnProperty(iconType)) {
      iconComponentCache[iconType] = iconTypeToIconComponentMap[iconType];
    }
  }
};

/**
 * @see {@link https://eui.elastic.co/docs/components/display/icons/|EuiIcon documentation}
 */
export const EuiIcon: FunctionComponent<EuiIconProps> = memo(
  ({
    type,
    size = 'm',
    color,
    className,
    tabIndex,
    title,
    role,
    onIconLoad,
    style,
    'aria-hidden': ariaHidden,
    titleId,
    ...rest
  }) => {
    const styles = useEuiMemoizedStyles(euiIconStyles);

    const [state, setState] = useState<IconState>(() => {
      const initialIcon = getInitialIcon(type);
      const needsAsyncLoad = isEuiIconType(type) && initialIcon == null;

      return {
        icon: initialIcon,
        iconTitle: undefined,
        isLoading: needsAsyncLoad,
        neededLoading: needsAsyncLoad,
      };
    });

    const onIconLoadRef = useRef(onIconLoad);
    onIconLoadRef.current = onIconLoad;
    const pendingOnLoadRef = useRef(false);

    useEffect(() => {
      let isCancelled = false;

      if (isEuiIconType(type)) {
        if (iconComponentCache.hasOwnProperty(type)) {
          const cachedIcon = iconComponentCache[type];
          pendingOnLoadRef.current = true;
          setState((prev) =>
            prev.icon === cachedIcon && !prev.isLoading && !prev.neededLoading
              ? prev
              : {
                  icon: cachedIcon,
                  iconTitle: undefined,
                  isLoading: false,
                  neededLoading: false,
                }
          );
        } else {
          pendingOnLoadRef.current = false;
          setState((prev) =>
            prev.isLoading && prev.neededLoading
              ? prev
              : {
                  ...prev,
                  isLoading: true,
                  neededLoading: true,
                }
          );

          typeToPathMap[type]().then(({ icon: loadedIcon }) => {
            iconComponentCache[type] = loadedIcon;
            enqueueStateChange(() => {
              if (!isCancelled) {
                pendingOnLoadRef.current = true;
                setState({
                  icon: loadedIcon,
                  iconTitle: type,
                  isLoading: false,
                  neededLoading: true,
                });
              }
            });
          });
        }
      } else {
        pendingOnLoadRef.current = true;
        setState((prev) =>
          prev.icon === type && !prev.isLoading && !prev.neededLoading
            ? prev
            : {
                icon: type,
                iconTitle: undefined,
                isLoading: false,
                neededLoading: false,
              }
        );
      }

      return () => {
        isCancelled = true;
      };
    }, [type]);

    useEffect(() => {
      if (!state.isLoading && pendingOnLoadRef.current) {
        pendingOnLoadRef.current = false;
        onIconLoadRef.current?.();
      }
    }, [type, state.icon, state.isLoading]);

    const { isLoading, neededLoading, iconTitle } = state;
    const isLoaded = !isLoading && neededLoading;

    const isCustomColor = color && !isNamedColor(color);

    const optionalCustomStyles: CSSProperties | undefined = isCustomColor
      ? {
          color: color,
          ...style,
        }
      : style;

    // These icons are a little special and get some extra CSS flexibility
    const isAppIcon = getIsAppIcon(type);
    // App color styles are only applied if no color is passed or if color="default" is passed
    const appIconHasColor = color && color !== 'default';

    // The Elastic logo should be an outline in text and ghost mode
    const isElasticLogoOutline =
      type === 'logoElastic' && (color === 'ghost' || color === 'text');

    const classes = classNames('euiIcon', className);

    // Emotion styles
    const cssStyles = [
      styles.euiIcon,
      styles[size],
      color && isNamedColor(color) && styles[color as NamedColor],
      isCustomColor && styles.customColor,
      isElasticLogoOutline && styles.logoElasticOutline,
      isAppIcon && !appIconHasColor && styles.app,
      isLoading && styles.isLoading,
      !isLoading && neededLoading && styles.isLoaded,
    ];

    const icon = state.icon || empty;

    const isAriaHidden = [true, 'true'].includes(ariaHidden ?? false);
    const isPresentationOnly =
      !(title || rest['aria-label'] || rest['aria-labelledby']) ||
      ['none', 'presentation'].includes(role ?? '') ||
      isAriaHidden;

    const accessibleTitle = isPresentationOnly ? undefined : title;

    // implicitly set the ARIA role for the icon only if:
    // - The user did NOT provide a `role` prop
    // - `aria-hidden` is NOT true
    // This ensures user-supplied `role` and `aria-hidden` always take precedence.
    // If set, role is:
    // - 'presentation' for decorative icons
    // - 'img' for meaningful icons
    const accessibleRole = (() => {
      if (isAriaHidden) return undefined;
      if (isPresentationOnly) return 'presentation';
      return 'img';
    })();

    if (typeof icon === 'string') {
      return (
        <img
          alt={accessibleTitle}
          src={icon}
          className={classes}
          css={cssStyles}
          style={style}
          tabIndex={tabIndex}
          role={role ?? accessibleRole}
          aria-hidden={ariaHidden}
          {...(rest as ImgHTMLAttributes<HTMLImageElement>)}
        />
      );
    } else {
      const Svg = icon;

      // If no aria-label or aria-labelledby is provided but there's a title, a titleId is generated
      //  The svg aria-labelledby attribute gets this titleId
      //  The svg title element gets this titleId as an id
      const accessibleTitleId =
        !rest['aria-label'] && !rest['aria-labelledby'] && title
          ? { titleId: titleId || generateId() }
          : undefined;

      return (
        <Svg
          className={classes}
          style={optionalCustomStyles}
          css={cssStyles}
          tabIndex={tabIndex}
          title={accessibleTitle}
          role={role ?? accessibleRole}
          aria-hidden={ariaHidden}
          {...accessibleTitleId}
          data-icon-type={iconTitle}
          data-is-loaded={isLoaded || undefined}
          data-is-loading={isLoading || undefined}
          {...rest}
        />
      );
    }
  }
);
EuiIcon.displayName = 'EuiIcon';
