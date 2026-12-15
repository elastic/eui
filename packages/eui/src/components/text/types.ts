/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import type { HTMLAttributes, CSSProperties } from 'react';
import type { CommonProps } from '../common';

import type { TextColor } from './text_color';
import type { TextAlignment } from './text_align';

export type SharedTextProps = CommonProps &
  Omit<HTMLAttributes<HTMLElement>, 'color'> & {
    /**
     * The HTML element to render. `span` is valid inside any tag, but block tags like `div` are not valid inside `p`, so pass only text when using `p`.
     */
    component?: 'div' | 'span' | 'p';
  };

export type CloneElement = {
  /**
   * Applies text styling to the child element instead of rendering a parent wrapper.
   * Can only be used when wrapping a *single* child element/tag, and not raw text.
   */
  cloneElement?: boolean;
};

export type EuiTextColors = {
  /**
   * A named color, or any CSS color value (applied as an inline style). When unset, `EuiTextColor` uses `default` and `EuiText` inherits the color.
   */
  color?: TextColor | CSSProperties['color'];
};

export type EuiTextAlignment = {
  /**
   * Applies horizontal text alignment
   * @default left
   */
  textAlign?: TextAlignment;
};
