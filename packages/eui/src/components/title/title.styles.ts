/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import { CSSProperties } from 'react';
import { css } from '@emotion/react';
import { UseEuiTheme } from '../../services';
import {
  euiTextBreakWord,
  euiFontSize,
  _EuiThemeFontScale,
  _FontScaleOptions,
  logicalCSS,
  mathWithUnits,
  EuiThemeFontWeights,
} from '../../global_styling';
import { EuiTitleSize } from './title';

/**
 * Mixin
 */
type EuiThemeTitle = {
  fontSize: CSSProperties['fontSize'];
  lineHeight: CSSProperties['lineHeight'];
  fontWeight: CSSProperties['fontWeight'];
  color: CSSProperties['color'];
  letterSpacing?: CSSProperties['letterSpacing'];
};

const LARGE_TITLE_LETTER_SPACING_OFFSET = -0.4;

/**
 * Tightens `px` letter spacing for the larger title sizes.
 * Other units and keywords are returned as is.
 */
const getLargeTitleLetterSpacing = (
  letterSpacing: CSSProperties['letterSpacing']
): CSSProperties['letterSpacing'] => {
  const isPx =
    typeof letterSpacing === 'number' ||
    (typeof letterSpacing === 'string' && /^-?[\d.]+px$/.test(letterSpacing));
  if (!isPx) return letterSpacing;

  return mathWithUnits(
    letterSpacing,
    (x) => Math.round((x + LARGE_TITLE_LETTER_SPACING_OFFSET) * 100) / 100,
    'px'
  );
};

export const euiTitle = (
  euiThemeContext: UseEuiTheme,
  scale: EuiTitleSize = 'm',
  options?: _FontScaleOptions
): EuiThemeTitle => {
  const { euiTheme } = euiThemeContext;
  const titleScaleToFontSizeScaleMap: {
    [size in EuiTitleSize]: _EuiThemeFontScale;
  } = {
    xxxs: 'xs',
    xxs: 's',
    xs: 'm',
    s: 'l',
    m: 'xl',
    l: 'xxl',
  };

  const isLargeSize = ['s', 'm', 'l'].includes(scale);
  const smallFontWeight = euiTheme.font.title.weight;
  const largeFontWeight =
    EuiThemeFontWeights[EuiThemeFontWeights.indexOf(smallFontWeight) + 1];
  const fontWeight =
    isLargeSize && euiTheme.font.weight[largeFontWeight] != null
      ? largeFontWeight
      : smallFontWeight;

  return {
    ...euiFontSize(
      euiThemeContext,
      titleScaleToFontSizeScaleMap[scale],
      options
    ),
    fontWeight: euiTheme.font.weight[fontWeight],
    color: euiTheme.colors.textHeading,
    letterSpacing: isLargeSize
      ? getLargeTitleLetterSpacing(euiTheme.font.title.letterSpacing)
      : euiTheme.font.title.letterSpacing,
  };
};

/**
 * Styles
 */
export const euiTitleStyles = (euiThemeContext: UseEuiTheme) => ({
  euiTitle: css`
    ${euiTextBreakWord()}

    & + & {
      ${logicalCSS('margin-top', euiThemeContext.euiTheme.size.l)}
    }
  `,
  uppercase: css`
    text-transform: uppercase;
  `,
  // Sizes
  xxxs: css`
    ${euiTitle(euiThemeContext, 'xxxs')}
  `,
  xxs: css`
    ${euiTitle(euiThemeContext, 'xxs')}
  `,
  xs: css`
    ${euiTitle(euiThemeContext, 'xs')}
  `,
  s: css`
    ${euiTitle(euiThemeContext, 's')}
  `,
  m: css`
    ${euiTitle(euiThemeContext, 'm')}
  `,
  l: css`
    ${euiTitle(euiThemeContext, 'l')}
  `,
});
