/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, {
  CSSProperties,
  FunctionComponent,
  HTMLAttributes,
  ReactNode,
  useEffect,
  useRef,
  useState,
} from 'react';
import classNames from 'classnames';

import { useEuiMemoizedStyles, useEuiTheme } from '../../services';
import { CommonProps } from '../common';
import { icon as EuiIconLogoElastic } from '../icon/assets/logo_elastic';

import { useLoadingAriaLabel } from './_loading_strings';
import { euiAgenticLoaderStyles } from './agentic_loader.styles';

export const TYPES = ['elastic', 'default'] as const;
export type EuiAgenticLoaderType = (typeof TYPES)[number];

export const SIZES = ['m', 'l', 'xl'] as const;
export type EuiAgenticLoaderSize = (typeof SIZES)[number];

type AgenticLoaderPhase = 'dots' | 'settled';

export type EuiAgenticLoaderProps = CommonProps &
  Omit<HTMLAttributes<HTMLSpanElement>, 'children'> & {
    /**
     * `elastic` morphs the dot grid into the Elastic logo.
     * `default` swaps the same grid with `children`.
     */
    type?: EuiAgenticLoaderType;
    /**
     * `m` is 16px, `l` is 24px, and `xl` is 32px.
     */
    size?: EuiAgenticLoaderSize;
    /**
     * While loading, the indicator loops. It starts on the dot grid, morphs
     * to the settled mark, then returns to the dots.
     * When loading ends, it finishes from the dots and stays on the settled mark.
     */
    isLoading?: boolean;
    /**
     * How long the dot grid stays up on each loop, in milliseconds.
     * Defaults to `slow` × 4.
     */
    dotsDuration?: number;
    /**
     * Settled content for `type="default"`, usually an avatar.
     * It is sized to the loader, so the avatar and the dot grid match.
     * `type="elastic"` settles on the Elastic logo and ignores `children`.
     */
    children?: ReactNode;
  };

const GRID_COLUMNS = 4;
const GRID_STEP = 10;
const DOT_RADIUS = 2.5;
const CORNER_CELLS = new Set([0, 3, 12, 15]);

// Same colors and order as the paths in `logoElastic`. Centers are in its 32 viewBox.
const LOGO_PIECES = [
  { color: '#0B64DD', center: [25.49, 16.77], cell: 11 },
  { color: '#9ADC30', center: [23.88, 24.86], cell: 10 },
  { color: '#1BA9F5', center: [6.43, 15.25], cell: 4 },
  { color: '#F04E98', center: [8.14, 7.16], cell: 5 },
  { color: '#02BCB7', center: [13.02, 22.91], cell: 9 },
  { color: '#FEC514', center: [18.99, 9.26], cell: 6 },
] as const;

type AgenticDotStyle = CSSProperties & {
  '--pc'?: string;
  '--pk'?: number;
  '--dx'?: number;
  '--dy'?: number;
  '--din'?: string;
  '--dout'?: string;
};

type AgenticDot = {
  cell: number;
  cx: number;
  cy: number;
  isLeaf: boolean;
  style: AgenticDotStyle;
};

const buildDots = (): AgenticDot[] => {
  const dots: AgenticDot[] = [];

  for (let cell = 0; cell < GRID_COLUMNS * GRID_COLUMNS; cell++) {
    if (CORNER_CELLS.has(cell)) {
      continue;
    }

    const column = cell % GRID_COLUMNS;
    const row = Math.floor(cell / GRID_COLUMNS);
    const cx = 1 + GRID_STEP * column;
    const cy = 1 + GRID_STEP * row;
    const pieceIndex = LOGO_PIECES.findIndex((piece) => piece.cell === cell);

    if (pieceIndex >= 0) {
      const piece = LOGO_PIECES[pieceIndex];

      dots.push({
        cell,
        cx,
        cy,
        isLeaf: true,
        style: {
          '--pc': piece.color,
          '--pk': pieceIndex,
          '--dx': Number((piece.center[0] - cx).toFixed(2)),
          '--dy': Number((piece.center[1] - cy).toFixed(2)),
        },
      });
      continue;
    }

    const distance = Math.hypot(20 * column - 30, 20 * row - 30);

    dots.push({
      cell,
      cx,
      cy,
      isLeaf: false,
      style: {
        '--din': `calc(var(--agenticSpeedSlow) + ${distance.toFixed(
          2
        )} * var(--agenticSpeedExtraFast) / 20)`,
        '--dout': `calc(${(44 - distance).toFixed(
          2
        )} * var(--agenticSpeedExtraFast) / 22)`,
      },
    });
  }

  return dots;
};

const DOTS = buildDots();

const toMs = (duration: string | number | undefined, fallback: number) => {
  const value = parseFloat(String(duration));
  return Number.isFinite(value) ? value : fallback;
};

const asHex = (color: string) =>
  /^#[0-9a-f]{6}$/i.test(color) ? color : '#D3DAE6';

const mixColors = (from: string, to: string, amount: number) => {
  const channels = (hex: string) => {
    const value = parseInt(hex.slice(1), 16);
    return [(value >> 16) & 255, (value >> 8) & 255, value & 255];
  };
  const start = channels(from);
  const end = channels(to);

  return `#${start
    .map((channel, index) =>
      Math.round(channel + (end[index] - channel) * amount)
        .toString(16)
        .padStart(2, '0')
    )
    .join('')}`;
};

const mixAmount = (roll: number) =>
  roll < 0.35 ? 1 : roll < 0.75 ? 0.72 : 0.45;

/**
 * Same twinkle for both types. Elastic lights logo colors. Default lights gray.
 * Logo-piece dots start lit, then random dots blink one or two at a time.
 */
const useDotTwinkle = (active: boolean, type: EuiAgenticLoaderType) => {
  const { euiTheme } = useEuiTheme();
  const restColor = asHex(String(euiTheme.colors.borderBasePlain));
  const grayColor = asHex(String(euiTheme.colors.textSubdued));
  const extraFast = toMs(euiTheme.animation.extraFast, 90);
  const fast = toMs(euiTheme.animation.fast, 150);
  const normal = toMs(euiTheme.animation.normal, 250);
  const slow = toMs(euiTheme.animation.slow, 350);
  const extraSlow = toMs(euiTheme.animation.extraSlow, 500);
  const [lit, setLit] = useState<Record<number, string>>({});

  useEffect(() => {
    if (!active) {
      setLit({});
      return;
    }

    const slowDown = window.matchMedia('(prefers-reduced-motion: reduce)')
      .matches
      ? 1.6
      : 1;
    const timers: number[] = [];
    const later = (fn: () => void, ms: number) => {
      timers.push(window.setTimeout(fn, ms));
    };
    const current: Record<number, string> = {};
    const recent: number[] = [];
    const commit = () => setLit({ ...current });
    const release = (cell: number) => {
      delete current[cell];
      commit();
    };
    const pickColor = () => {
      const roll = Math.random();
      const target =
        type === 'elastic'
          ? LOGO_PIECES[Math.floor(Math.random() * LOGO_PIECES.length)].color
          : grayColor;

      return mixColors(restColor, target, mixAmount(roll));
    };

    LOGO_PIECES.forEach(({ cell, color }) => {
      current[cell] = type === 'elastic' ? color : grayColor;
      later(() => release(cell), normal * 5);
    });
    commit();

    const tick = () => {
      const roll = Math.random();
      const picks = roll < 0.12 ? 0 : roll < 0.82 ? 1 : 2;

      for (let pick = 0; pick < picks; pick++) {
        const free: number[] = [];

        for (let cell = 0; cell < GRID_COLUMNS * GRID_COLUMNS; cell++) {
          if (
            !CORNER_CELLS.has(cell) &&
            current[cell] == null &&
            !recent.includes(cell)
          ) {
            free.push(cell);
          }
        }

        if (!free.length) {
          break;
        }

        const cell = free[Math.floor(Math.random() * free.length)];
        current[cell] = pickColor();
        recent.push(cell);
        if (recent.length > 8) {
          recent.shift();
        }
        later(() => release(cell), slow + Math.random() * fast);
      }

      commit();
      later(tick, extraFast * slowDown * (0.7 + Math.random() * 0.6));
    };

    later(tick, extraSlow + normal + extraFast);

    return () => {
      timers.forEach((timerId) => window.clearTimeout(timerId));
    };
  }, [
    active,
    extraFast,
    extraSlow,
    fast,
    grayColor,
    normal,
    restColor,
    slow,
    type,
  ]);

  return lit;
};

/**
 * Starts on the dot grid. While loading, loops grid → settled mark → grid.
 * When loading ends during the grid, waits out the minimum grid time, then
 * morphs to the settled mark and stays there.
 */
const useAgenticLoaderPhase = (
  isLoading: boolean,
  dotsDuration?: number
): AgenticLoaderPhase => {
  const { euiTheme } = useEuiTheme();
  const dotsHoldMs = dotsDuration ?? toMs(euiTheme.animation.slow, 350) * 4;
  const settledHoldMs = toMs(euiTheme.animation.slow, 350) * 4;
  const [phase, setPhase] = useState<AgenticLoaderPhase>('dots');
  const phaseStartedAt = useRef(Date.now());

  useEffect(() => {
    phaseStartedAt.current = Date.now();
  }, [phase]);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (reducedMotion) {
      setPhase(isLoading ? 'dots' : 'settled');
      return;
    }

    if (!isLoading && phase === 'settled') {
      return;
    }

    const elapsed = Date.now() - phaseStartedAt.current;
    const hold = !isLoading || phase === 'dots' ? dotsHoldMs : settledHoldMs;
    const nextPhase: AgenticLoaderPhase =
      !isLoading || phase === 'dots' ? 'settled' : 'dots';
    const timeoutId = window.setTimeout(() => {
      setPhase(nextPhase);
    }, Math.max(0, hold - elapsed));

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [dotsHoldMs, isLoading, phase, settledHoldMs]);

  return phase;
};

/**
 * Loading indicator for agent activity.
 * The dot grid is the loading state. The Elastic logo, or `children` for
 * `type="default"`, is the settled state.
 */
export const EuiAgenticLoader: FunctionComponent<EuiAgenticLoaderProps> = ({
  type = 'elastic',
  size = 'm',
  isLoading = true,
  dotsDuration,
  className,
  children,
  'aria-label': ariaLabel,
  ...rest
}) => {
  const styles = useEuiMemoizedStyles(euiAgenticLoaderStyles);
  const phase = useAgenticLoaderPhase(isLoading, dotsDuration);
  const lit = useDotTwinkle(phase === 'dots', type);
  const defaultLabel = useLoadingAriaLabel();
  const classes = classNames(
    'euiAgenticLoader',
    `euiAgenticLoader--${type}`,
    className
  );

  const dots = (
    <svg
      className="euiAgenticLoader__dots"
      viewBox="0 0 32 32"
      width="100%"
      height="100%"
      aria-hidden={true}
      focusable="false"
    >
      {DOTS.map((dot) => {
        const color = lit[dot.cell];

        return (
          <circle
            key={dot.cell}
            className={classNames('euiAgenticLoader__dot', {
              'euiAgenticLoader__dot--leaf': type === 'elastic' && dot.isLeaf,
            })}
            cx={dot.cx}
            cy={dot.cy}
            r={DOT_RADIUS}
            data-lit={color ? true : undefined}
            style={color ? { ...dot.style, fill: color } : dot.style}
          />
        );
      })}
    </svg>
  );

  return (
    <span
      className={classes}
      css={[styles.euiAgenticLoader, styles[size]]}
      data-state={phase}
      role={isLoading ? 'progressbar' : undefined}
      aria-label={isLoading ? ariaLabel || defaultLabel : undefined}
      aria-hidden={type === 'elastic' && !isLoading ? true : undefined}
      {...rest}
    >
      {type === 'elastic' ? (
        <>
          <EuiIconLogoElastic
            className="euiAgenticLoader__logo"
            width="100%"
            height="100%"
            aria-hidden={true}
            focusable={false}
          />
          {dots}
        </>
      ) : (
        <>
          <span
            className={classNames('euiAgenticLoader__layer', {
              'euiAgenticLoader__layer--hidden': phase === 'dots',
            })}
            aria-hidden={isLoading || phase === 'dots' ? true : undefined}
          >
            {children}
          </span>
          <span
            className={classNames('euiAgenticLoader__layer', {
              'euiAgenticLoader__layer--hidden': phase === 'settled',
            })}
            aria-hidden={true}
          >
            {dots}
          </span>
        </>
      )}
    </span>
  );
};
