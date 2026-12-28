/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import {
  euiPaletteColorBlind,
  _EuiThemeVisColors,
} from '@elastic/eui-theme-common';

import { colors } from './index';
import { overrides } from '../_overrides';

const INDICES = Array.from({ length: 10 }, (_, i) => i);

const pickVisColors = (vis: _EuiThemeVisColors) => ({
  euiColorVis: Object.fromEntries(
    INDICES.map((i) => [`euiColorVis${i}`, (vis as any)[`euiColorVis${i}`]])
  ),
  euiColorVisText: Object.fromEntries(
    INDICES.map((i) => [
      `euiColorVisText${i}`,
      (vis as any)[`euiColorVisText${i}`],
    ])
  ),
  euiPaletteColorBlind: euiPaletteColorBlind({ colors: vis }),
});

// Mirrors how HCM overrides are applied on top of each color mode
const hcmVis = (mode: 'LIGHT' | 'DARK'): _EuiThemeVisColors => ({
  ...colors[mode].vis,
  ...overrides.HCM?.colors?.[mode]?.vis,
});

describe('Borealis vis colors', () => {
  it('light', () => {
    expect(pickVisColors(colors.LIGHT.vis)).toMatchSnapshot();
  });

  it('dark', () => {
    expect(pickVisColors(colors.DARK.vis)).toMatchSnapshot();
  });

  it('light high contrast', () => {
    expect(pickVisColors(hcmVis('LIGHT'))).toMatchSnapshot();
  });

  // Inherits dark today: HCM only overrides `vis` for light
  it('dark high contrast', () => {
    expect(pickVisColors(hcmVis('DARK'))).toMatchSnapshot();
  });
});
