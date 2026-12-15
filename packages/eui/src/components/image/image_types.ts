/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import {
  HTMLAttributes,
  ReactNode,
  ImgHTMLAttributes,
  PropsWithChildren,
} from 'react';
import { CommonProps, ExclusiveUnion } from '../common';

export const SIZES = ['s', 'm', 'l', 'xl', 'fullWidth', 'original'] as const;
export type EuiImageSize = (typeof SIZES)[number];

const FLOATS = ['left', 'right'] as const;
export type EuiImageWrapperFloat = (typeof FLOATS)[number];

const MARGINS = ['s', 'm', 'l', 'xl'] as const;
export type EuiImageWrapperMargin = (typeof MARGINS)[number];

export type EuiImageButtonIconColor = 'light' | 'dark';

type _EuiImageSrcOrUrl = ExclusiveUnion<
  {
    /**
     * Requires either `src` or `url` but defaults to using `src` if both are provided
     */
    src: string;
  },
  {
    /**
     * Image source. Use `src` instead, which takes precedence if both are provided.
     */
    url: string;
  }
>;

/**
 * Image with optional caption, shadow, sizing and a full screen view.
 */
export type EuiImageProps = CommonProps &
  Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'alt'> &
  _EuiImageSrcOrUrl & {
    /**
     * Alt text should describe the image to aid screen reader users. See
     * https://webaim.org/techniques/alttext/ for a guide on writing
     * effective alt text.
     *
     * If no meaningful description exists, or if the image is adequately
     * described by the surrounding text, pass an empty string.
     */
    alt: string;
    /**
     * Visible caption shown below the image. Its text also labels the wrapping `<figure>`.
     */
    caption?: ReactNode;
    /**
     * Predefined size, or a custom size as a number (pixels) or CSS string that caps both the width and height of the image. `original` keeps the image size, `fullWidth` stretches the figure to its container.
     */
    size?: EuiImageSize | number | string;
    /**
     * Floats the figure to the left or right so text wraps around it.
     */
    float?: EuiImageWrapperFloat;
    /**
     * Adds margin around the figure.
     */
    margin?: EuiImageWrapperMargin;
    /**
     * Adds a slight shadow to the image.
     */
    hasShadow?: boolean;
    /**
     * Makes the image a button that opens a larger version in a full screen overlay.
     */
    allowFullScreen?: boolean;
    /**
     * Called with `true` when the full screen view opens and `false` when it closes. Needs `allowFullScreen`.
     */
    onFullScreen?: (isFullScreen: boolean) => void;
    /**
     * Color of the full screen icon shown over the image. Use `dark` for images with a light background. Needs `allowFullScreen`.
     * @default 'light'
     */
    fullScreenIconColor?: EuiImageButtonIconColor;
    /**
     * Props passed to the wrapping `<figure>` element. In full screen view they also apply to the overlay wrapper.
     */
    wrapperProps?: CommonProps & HTMLAttributes<HTMLDivElement>;
  };

export type EuiImageWrapperProps = PropsWithChildren &
  Pick<
    EuiImageProps,
    | 'alt'
    | 'caption'
    | 'float'
    | 'margin'
    | 'hasShadow'
    | 'wrapperProps'
    | 'fullScreenIconColor'
    | 'allowFullScreen'
    | 'onFullScreen'
  > & {
    isFullWidth: boolean;
    setIsFullScreen: (isFullScreen: boolean) => void;
  };

export type EuiImageButtonProps = PropsWithChildren &
  Pick<EuiImageProps, 'hasShadow' | 'fullScreenIconColor'> & {
    hasAlt: boolean;
    onClick: () => void;
    onKeyDown?: (e: React.KeyboardEvent) => void;
    isFullWidth: boolean;
    isFullScreen?: boolean;
  };

export type EuiImageCaptionProps = Pick<EuiImageProps, 'caption'> & {
  isOnOverlayMask?: boolean;
};
