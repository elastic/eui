/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import { useMemo } from 'react';
import { useEuiTheme } from '../theme/hooks';
import {
  EuiPalette,
  euiPaletteColorBlind,
  euiPaletteColorBlindBehindText,
  EuiPaletteColorBlindProps,
  EuiPaletteCommonProps,
  euiPaletteComplementary,
  euiPaletteCool,
  euiPaletteForStatus,
  euiPaletteForTemperature,
  euiPaletteGray,
  euiPaletteGreen,
  euiPaletteOrange,
  euiPaletteRed,
  EuiPaletteRotationProps,
  euiPaletteSkyBlue,
  euiPaletteWarm,
  euiPaletteYellow,
} from './eui_palettes';

export const useEuiPaletteColorBlind = (args?: EuiPaletteColorBlindProps) => {
  return useEuiPaletteFn(euiPaletteColorBlind, args);
};

export const useEuiPaletteColorBlindBehindText = (
  args?: EuiPaletteColorBlindProps
) => {
  return useEuiPaletteFn(euiPaletteColorBlindBehindText, args);
};

export const useEuiPaletteForStatus = (steps: number) => {
  return useEuiPaletteWithStepsFn(euiPaletteForStatus, steps);
};

export const useEuiPaletteForTemperature = (steps: number) => {
  return useEuiPaletteWithStepsFn(euiPaletteForTemperature, steps);
};

export const useEuiPaletteComplementary = (steps: number) => {
  return useEuiPaletteWithStepsFn(euiPaletteComplementary, steps);
};

export const useEuiPaletteRed = (steps: number) => {
  return useEuiPaletteWithStepsFn(euiPaletteRed, steps);
};

export const useEuiPaletteGreen = (steps: number) => {
  return useEuiPaletteWithStepsFn(euiPaletteGreen, steps);
};

export const useEuiPaletteSkyBlue = (steps: number) => {
  return useEuiPaletteWithStepsFn(euiPaletteSkyBlue, steps);
};

export const useEuiPaletteYellow = (steps: number) => {
  return useEuiPaletteWithStepsFn(euiPaletteYellow, steps);
};

export const useEuiPaletteOrange = (steps: number) => {
  return useEuiPaletteWithStepsFn(euiPaletteOrange, steps);
};

export const useEuiPaletteCool = (steps: number) => {
  return useEuiPaletteWithStepsFn(euiPaletteCool, steps);
};

export const useEuiPaletteWarm = (steps: number) => {
  return useEuiPaletteWithStepsFn(euiPaletteWarm, steps);
};

export const useEuiPaletteGray = (steps: number) => {
  return useEuiPaletteWithStepsFn(euiPaletteGray, steps);
};

/* Internal helper utils */

const useEuiPaletteFn = (
  palleteFn: (args: EuiPaletteColorBlindProps) => EuiPalette,
  args?: EuiPaletteRotationProps
) => {
  const { euiTheme } = useEuiTheme();
  const { colors } = euiTheme;

  return useMemo(() => {
    return palleteFn({
      ...args,
      colors: colors.vis,
    });
  }, [colors, args, palleteFn]);
};

const useEuiPaletteWithStepsFn = (
  palleteFn: (steps: number, args: EuiPaletteCommonProps) => EuiPalette,
  steps: number
) => {
  const { euiTheme } = useEuiTheme();
  const { colors } = euiTheme;

  return useMemo(
    () =>
      palleteFn(steps, {
        colors: colors.vis,
      }),
    [colors, steps, palleteFn]
  );
};
