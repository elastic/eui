/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, {
  HTMLAttributes,
  FunctionComponent,
  useContext,
  useMemo,
} from 'react';
import { CommonProps, ExclusiveUnion } from '../common';
import {
  warnIfContrastBelowMin,
  wcagContrastMin,
} from '../../services/color/contrast';

import {
  isColorDark,
  hexToRgb,
  isValidHex,
  useEuiPaletteColorBlindBehindText,
} from '../../services/color';
import { toInitials, useEuiTheme } from '../../services';
import { MAX_INITIALS, toGraphemes } from '../../services/string/to_initials';
import { IconType, EuiIcon, IconSize, IconColor } from '../icon';

import { EuiAvatarDisplay } from './_avatar_display';
import { EuiAvatarContext } from './avatar_context';

export const SIZES = ['s', 'm', 'l', 'xl'] as const;
export type EuiAvatarSize = (typeof SIZES)[number];

export const TYPES = ['space', 'user'] as const;
export type EuiAvatarType = (typeof TYPES)[number];

export const CASING = ['capitalize', 'uppercase', 'lowercase', 'none'] as const;
export type EuiAvatarCasing = (typeof CASING)[number];

/**
 * The avatar can only display one type of content,
 * initials, or image, or iconType
 */
type _EuiAvatarContent = ExclusiveUnion<
  ExclusiveUnion<
    {
      /**
       * Custom initials (max 2 characters).
       * Characters are counted as graphemes, so an emoji sequence such as 👍🏽 counts as one.
       * By default will take the first character (of each word).
       */
      initials?: string;

      /**
       * Specify how many characters to show (1 or 2).
       * By default, will show based on number of words (max first 2).
       */
      initialsLength?: 1 | 2;
    },
    {
      /**
       * Path to an image to display instead of initials
       */
      imageUrl: string;
    }
  >,
  {
    /**
     * Any EUI glyph, logo or custom icon to display instead of initials
     */
    iconType: IconType;
    /**
     * Manually change icon size
     */
    iconSize?: IconSize;
    /**
     * Manually change icon color
     */
    iconColor?: IconColor | null;
  }
>;

export type EuiAvatarProps = Omit<HTMLAttributes<HTMLDivElement>, 'color'> &
  CommonProps &
  _EuiAvatarContent & {
    /**
     * Full name of the avatar. Used as the accessible label (`aria-label`),
     * tooltip content and used to derive initials when `initials` is not provided.
     */
    name: string;

    /**
     * Accepts hex values like `#FFFFFF`, `#000` otherwise a viz palette color will be assigned.
     * Or pass `'plain'` for an empty shade, `'subdued'` for a light gray shade or `null` to remove entirely and the text/icon color will `inherit`
     */
    color?: string | 'plain' | 'subdued' | null;

    /**
     * The type of avatar mainly controlling the shape.
     * `user` = circle
     * `space` = rounded square
     *
     * {@link EuiAvatarGroup} supplies the default type for entries in `avatars`.
     */
    type?: EuiAvatarType;
    /**
     * The size of the avatar.
     * {@link EuiAvatarGroup} sets the size for every entry in `avatars`.
     * @default m
     */
    size?: EuiAvatarSize;

    /**
     * Sets the letter casing of the displayed initials.
     * Defaults to `uppercase` for `type="user"` avatars.
     * Defaults to `none` (uses the existing casing of the passed `name` or `initials`) for `type="space"` avatars.
     * @default uppercase
     */
    casing?: EuiAvatarCasing;

    /**
     * Grays out the avatar to simulate being disabled
     */
    isDisabled?: boolean;
  };

/**
 * @see {@link https://eui.elastic.co/docs/components/display/avatar/|EuiAvatar documentation}
 */
export const EuiAvatar: FunctionComponent<EuiAvatarProps> = ({
  className,
  color,
  imageUrl,
  initials,
  initialsLength,
  iconType,
  iconSize,
  iconColor,
  name,
  size: sizeProp,
  type: typeProp,
  isDisabled = false,
  style,
  ...props
}) => {
  const { size: groupSize, type: groupType } = useContext(EuiAvatarContext);
  const size = groupSize ?? sizeProp ?? 'm';
  const type = typeProp ?? groupType ?? 'user';

  checkValidInitials(initials);
  const { casing = type === 'space' ? 'none' : 'uppercase', ...rest } = props;
  const { highContrastMode, euiTheme } = useEuiTheme();

  const visColors = useEuiPaletteColorBlindBehindText();

  const namedColor =
    color === 'plain' || color === 'subdued' ? color : undefined;
  const isNamedColor = namedColor !== undefined || color === null;
  const isForcedColors = highContrastMode === 'forced';

  const avatarStyle = useMemo(() => {
    if (imageUrl) {
      return {
        backgroundImage: `url(${imageUrl})`,
      };
    }
    if (!isNamedColor) {
      checkValidColor(color);

      const assignedColor =
        color || visColors[Math.floor(name.length % visColors.length)];
      const textColor = isColorDark(...hexToRgb(assignedColor))
        ? '#FFFFFF'
        : '#000000';
      warnIfContrastBelowMin(textColor, assignedColor, wcagContrastMin);

      return {
        backgroundColor: assignedColor,
        color: textColor,
      };
    }
  }, [imageUrl, color, isNamedColor, name.length, visColors]);

  const iconCustomColor = useMemo(() => {
    // Force icons to single colors in forced high contrast mode
    if (isForcedColors) return euiTheme.colors.fullShade;
    // `null` allows icons to keep their default color (e.g. app icons)
    if (iconColor === null) return undefined;
    // Otherwise continue to pass on `iconColor`
    if (iconColor) return iconColor;
    // Fall back to the adjusted text color if it exists
    return avatarStyle?.color;
  }, [iconColor, avatarStyle?.color, isForcedColors, euiTheme]);

  return (
    <EuiAvatarDisplay
      {...rest}
      label={name}
      size={size}
      type={type}
      casing={casing}
      color={namedColor}
      isDisabled={isDisabled}
      isDecorative={isDisabled && !groupSize}
      className={className}
      style={{ ...style, ...avatarStyle }}
    >
      {!imageUrl &&
        (iconType ? (
          <EuiIcon
            className="euiAvatar__icon"
            size={iconSize || size}
            type={iconType}
            color={iconCustomColor}
            aria-hidden={true}
          />
        ) : (
          <span aria-hidden="true">
            {toInitials(name, initialsLength, initials)}
          </span>
        ))}
    </EuiAvatarDisplay>
  );
};

// TODO: Migrate to a service
export const checkValidColor = (color: EuiAvatarProps['color']) => {
  const validHex =
    (color && isValidHex(color)) || color === 'plain' || color === 'subdued';
  if (color && !validHex) {
    throw new Error(
      'EuiAvatar needs to pass a valid color. This can either be a three ' +
        'or six character hex value'
    );
  }
};

function checkValidInitials(initials: EuiAvatarProps['initials']) {
  // Must be a string of 1 or 2 characters, counted as graphemes
  if (initials && toGraphemes(initials).length > MAX_INITIALS) {
    console.warn(
      'EuiAvatar only accepts a max of 2 characters for the initials as a string. It is displaying only the first 2 characters.'
    );
  }
}
