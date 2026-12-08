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
  useMemo,
  useRef,
  useState,
} from 'react';
import classNames from 'classnames';

import { useEuiMemoizedStyles, useEuiTheme, UseEuiTheme } from '../../services';
import { EuiLiveAnnouncer } from '../accessibility';
import { CommonProps } from '../common';
import { useEuiI18n } from '../i18n';
import { useWindowMediaMatcher } from '../provider/system_defaults/match_media_hook';
import { icon as EuiIconLogoElastic } from '../icon/assets/logo_elastic';

import { useLoadingAriaLabel } from './_loading_strings';
import { euiLoadingDotsStyles, VIEW_BOX_SIZE } from './loading_dots.styles';

export const TYPES = ['elastic', 'default'] as const;
export type EuiLoadingDotsType = (typeof TYPES)[number];

export const SIZES = ['m', 'l', 'xl'] as const;
export type EuiLoadingDotsSize = (typeof SIZES)[number];

type LoadingDotsPhase = 'dots' | 'settled';

export type EuiLoadingDotsProps = CommonProps &
  Omit<HTMLAttributes<HTMLDivElement>, 'children'> & {
    /**
     * `elastic` morphs the dot grid into the Elastic logo.
     * `default` swaps the same grid with `children`.
     * @default elastic
     */
    type?: EuiLoadingDotsType;
    /**
     * `m` is 16px, `l` is 24px, and `xl` is 32px.
     * @default m
     */
    size?: EuiLoadingDotsSize;
    /**
     * While loading, the indicator loops. It starts on the dot grid, morphs
     * to the settled mark, then returns to the dots.
     * When loading ends, it finishes from the dots and stays on the settled mark.
     * When it mounts with `isLoading` false, it shows the settled mark right away.
     * Screen readers are told when it finishes.
     * @default true
     */
    isLoading?: boolean;
    /**
     * Shows only the animated dot grid, colored by `type`.
     * `children`, `dotsDuration` and `isLoading` have no effect.
     * @default false
     */
    isIndeterminate?: boolean;
    /**
     * How long the dot grid stays up on each loop, in milliseconds. It is also
     * the longest wait before the loader settles once loading ends.
     * Defaults to `slow` × 4.
     */
    dotsDuration?: number;
    /**
     * Settled content for `type="default"`, usually an avatar.
     * It is sized to the loader, so the avatar and the dot grid match.
     * `type="elastic"` settles on the Elastic logo and ignores `children`.
     *
     * While loading, `children` are hidden from assistive technology. Once
     * settled, the loader is no longer a `progressbar` and `children` are
     * exposed like any other content.
     */
    children?: ReactNode;
    /**
     * Accessible name of the `progressbar` while loading. It is also used to
     * announce completion ("Agent finished") and, for `type="elastic"`, to
     * name the settled logo. Without it, the settled logo is hidden.
     * Use it to identify what is loading or who it belongs to.
     * @default Loading
     */
    'aria-label'?: string;
  };

const GRID_COLUMNS = 4;
const GRID_STEP = 10;
const DOT_RADIUS = 2.5;
const CORNER_CELLS = new Set([0, 3, 12, 15]);

// Same colors and order as the paths in `logoElastic`. Centers are in its viewBox.
// The icon is generated, so keep them in sync manually.
const LOGO_PIECES = [
  { color: '#0B64DD', center: [25.49, 16.77], cell: 11 },
  { color: '#9ADC30', center: [23.88, 24.86], cell: 10 },
  { color: '#1BA9F5', center: [6.43, 15.25], cell: 4 },
  { color: '#F04E98', center: [8.14, 7.16], cell: 5 },
  { color: '#02BCB7', center: [13.02, 22.91], cell: 9 },
  { color: '#FEC514', center: [18.99, 9.26], cell: 6 },
] as const;

type LoadingDotStyle = CSSProperties & {
  // Logo dots only: color and index of the logo piece the dot becomes, and
  // the offset from the dot to the center of that piece
  '--euiLoadingDotsLogoColor'?: string;
  '--euiLoadingDotsLogoIndex'?: number;
  '--euiLoadingDotsLogoOffsetX'?: number;
  '--euiLoadingDotsLogoOffsetY'?: number;
  // Twinkle: color, duration and (negative) delay
  '--euiLoadingDotsTwinkleColor'?: string;
  '--euiLoadingDotsTwinkleDuration'?: string;
  '--euiLoadingDotsTwinkleDelay'?: string;
};

type LoadingDot = {
  cell: number;
  isCenter: boolean;
  cx: number;
  cy: number;
  isLeaf: boolean;
  style: LoadingDotStyle;
};

// Deterministic 0–1 value per cell, so the twinkle looks random but renders
// the same on every mount (SSR, snapshots and visual tests stay stable).
// Classic fract(sin(n * a) * b) hash. The constants have no special meaning,
// any large non-round pair works.
const seeded = (n: number) => {
  const x = Math.sin(n * 12.9898) * 43758.5453;
  return x - Math.floor(x);
};

type Animation = UseEuiTheme['euiTheme']['animation'];

// Every dot gets its own twinkle length and starting point, so the dots don't
// blink in step. Both are multiples of the theme's `extraSlow` animation token.
const getTwinkleStyle = (
  cell: number,
  color: string,
  animation: Animation
): LoadingDotStyle => {
  const { extraSlow } = animation;
  const MIN_LENGTH = 1.9;
  const MAX_LENGTH = 6.1;
  const MAX_START = 8;
  // Makes the first blips in the grid phase alternate between inside and
  // outside dots
  const START_SEED = 136;

  const length = (
    MIN_LENGTH +
    seeded(cell) * (MAX_LENGTH - MIN_LENGTH)
  ).toFixed(2);
  const start = (seeded(cell + START_SEED) * MAX_START).toFixed(2);

  return {
    '--euiLoadingDotsTwinkleColor': color,
    '--euiLoadingDotsTwinkleDuration': `calc(${extraSlow} * ${length})`,
    // A negative delay starts the animation part way through
    '--euiLoadingDotsTwinkleDelay': `calc(${extraSlow} * -${start})`,
  };
};

const buildDots = (animation: Animation): LoadingDot[] => {
  const dots: LoadingDot[] = [];

  for (let cell = 0; cell < GRID_COLUMNS * GRID_COLUMNS; cell++) {
    if (CORNER_CELLS.has(cell)) {
      continue;
    }

    const column = cell % GRID_COLUMNS;
    const row = Math.floor(cell / GRID_COLUMNS);
    const cx = 1 + GRID_STEP * column;
    const cy = 1 + GRID_STEP * row;
    const isCenter = column > 0 && column < 3 && row > 0 && row < 3;
    const pieceIndex = LOGO_PIECES.findIndex((piece) => piece.cell === cell);

    if (pieceIndex >= 0) {
      const piece = LOGO_PIECES[pieceIndex];

      dots.push({
        cell,
        isCenter,
        cx,
        cy,
        isLeaf: true,
        style: {
          '--euiLoadingDotsLogoColor': piece.color,
          '--euiLoadingDotsLogoIndex': pieceIndex,
          '--euiLoadingDotsLogoOffsetX': Number(
            (piece.center[0] - cx).toFixed(2)
          ),
          '--euiLoadingDotsLogoOffsetY': Number(
            (piece.center[1] - cy).toFixed(2)
          ),
          ...getTwinkleStyle(cell, piece.color, animation),
        },
      });
      continue;
    }

    dots.push({
      cell,
      isCenter,
      cx,
      cy,
      isLeaf: false,
      style: getTwinkleStyle(
        cell,
        LOGO_PIECES[Math.floor(seeded(cell + 60) * LOGO_PIECES.length)].color,
        animation
      ),
    });
  }

  return dots;
};

const toMs = (duration: string | number | undefined, fallback: number) => {
  const value = parseFloat(String(duration));
  return Number.isFinite(value) ? value : fallback;
};

/**
 * Starts on the dot grid while loading, and on the settled mark otherwise.
 * While loading, loops grid → settled mark → grid.
 * When loading ends, the current phase still runs out its hold time, then it
 * settles on the mark and stays there.
 * With reduced motion it does not loop, and the phase follows `isLoading` at
 * once. With `isIndeterminate` it stays on the dot grid.
 */
const useLoadingDotsPhase = (
  isLoading: boolean,
  isIndeterminate: boolean,
  dotsDuration?: number
): LoadingDotsPhase => {
  const { euiTheme } = useEuiTheme();
  const settledHoldMs = toMs(euiTheme.animation.slow, 350) * 4;
  const dotsHoldMs = dotsDuration ?? settledHoldMs;
  const reducedMotion = useWindowMediaMatcher(
    '(prefers-reduced-motion: reduce)'
  );
  // Starts from the prop, so a finished loader doesn't play the dots. The
  // server and the client both know it, so the first render matches.
  const [phase, setPhase] = useState<LoadingDotsPhase>(
    isLoading ? 'dots' : 'settled'
  );

  // Read at timeout time, so the timer isn't restarted when `isLoading` flips
  const isLoadingRef = useRef(isLoading);
  isLoadingRef.current = isLoading;

  useEffect(() => {
    if (isIndeterminate) return;

    if (reducedMotion) {
      setPhase(isLoading ? 'dots' : 'settled');
    } else if (isLoading) {
      // (Re)starting while settled goes straight back to the dot grid
      setPhase((current) => (current === 'settled' ? 'dots' : current));
    }
  }, [isLoading, isIndeterminate, reducedMotion]);

  useEffect(() => {
    if (isIndeterminate || reducedMotion) return;

    const timeoutId = window.setTimeout(
      () =>
        setPhase((current) =>
          current === 'dots' || !isLoadingRef.current ? 'settled' : 'dots'
        ),
      phase === 'dots' ? dotsHoldMs : settledHoldMs
    );

    return () => window.clearTimeout(timeoutId);
  }, [isIndeterminate, reducedMotion, phase, dotsHoldMs, settledHoldMs]);

  return isIndeterminate ? 'dots' : phase;
};

/**
 * Loading indicator for agent activity.
 * The dot grid is the loading state. The Elastic logo, or `children` for
 * `type="default"`, is the settled state.
 */
export const EuiLoadingDots: FunctionComponent<EuiLoadingDotsProps> = ({
  type = 'elastic',
  size = 'm',
  isLoading = true,
  isIndeterminate = false,
  dotsDuration,
  className,
  children,
  'aria-label': ariaLabel,
  ...rest
}) => {
  const { euiTheme } = useEuiTheme();
  const dotList = useMemo(
    () => buildDots(euiTheme.animation),
    [euiTheme.animation]
  );
  const phase = useLoadingDotsPhase(isLoading, isIndeterminate, dotsDuration);
  const defaultLabel = useLoadingAriaLabel();
  const styles = useEuiMemoizedStyles(euiLoadingDotsStyles);

  // once settled the element isn't a progressbar anymore
  const isDotPhase = phase === 'dots';
  const isSettled = !isLoading && !isDotPhase;
  const isLogoType = type === 'elastic';

  const label = ariaLabel || defaultLabel;
  const progressbarProps = !isSettled && {
    role: 'progressbar',
    'aria-label': label,
  };

  // The settled logo is only exposed when it has a name
  const logoProps =
    isSettled && ariaLabel
      ? { role: 'img', 'aria-label': ariaLabel }
      : { 'aria-hidden': true };
  const cssStyles = [styles.euiLoadingDots, styles[size]];
  const getDotCssStyles = (dot: LoadingDot) => [
    styles.dot.dot,
    isLogoType ? styles.dot.elastic : styles.dot.default,
    isLogoType && dot.isLeaf && styles.dot.leaf,
    dot.isCenter && styles.dot.center,
  ];
  const contentCssStyles = [
    styles.layer.layer,
    isDotPhase && styles.layer.hidden,
  ];
  const dotLayerCssStyles = [
    styles.layer.layer,
    !isDotPhase && styles.layer.hidden,
  ];
  const classes = classNames(
    'euiLoadingDots',
    `euiLoadingDots--${type}`,
    className
  );

  const dots = (
    <svg
      className="euiLoadingDots__dots"
      viewBox={`0 0 ${VIEW_BOX_SIZE} ${VIEW_BOX_SIZE}`}
      width="100%"
      height="100%"
      aria-hidden={true}
      focusable="false"
    >
      {dotList.map((dot) => (
        <circle
          key={dot.cell}
          className="euiLoadingDots__dot"
          css={getDotCssStyles(dot)}
          cx={dot.cx}
          cy={dot.cy}
          r={DOT_RADIUS}
          style={dot.style}
        />
      ))}
    </svg>
  );

  return (
    <div className={classes} css={cssStyles} data-state={phase} {...rest}>
      <span className="euiLoadingDots__progress" {...progressbarProps}>
        {isIndeterminate ? (
          dots
        ) : isLogoType ? (
          <>
            <EuiIconLogoElastic
              className="euiLoadingDots__logo"
              width="100%"
              height="100%"
              focusable={false}
              {...logoProps}
            />
            {dots}
          </>
        ) : (
          <>
            <span
              className="euiLoadingDots__content"
              css={contentCssStyles}
              aria-hidden={isSettled ? undefined : true}
            >
              {children}
            </span>
            <span
              className="euiLoadingDots__dots"
              css={dotLayerCssStyles}
              aria-hidden={true}
            >
              {dots}
            </span>
          </>
        )}
      </span>
      {!isIndeterminate && (
        <LoadingDotsAnnouncer isLoading={isLoading} label={label} />
      )}
    </div>
  );
};

const LoadingDotsAnnouncer: FunctionComponent<{
  isLoading: boolean;
  label: string;
}> = ({ isLoading, label }) => {
  const finishedLabel = useEuiI18n(
    'euiLoadingDots.finished',
    '{label} finished',
    { label }
  );

  // Announced when loading ends, never when it mounts already finished
  const hasLoadedRef = useRef(isLoading);
  if (isLoading) hasLoadedRef.current = true;
  const announcement = !isLoading && hasLoadedRef.current ? finishedLabel : '';

  // A short clear delay, so a repeated message is only dropped when loading
  // lasts less than this long
  return (
    <EuiLiveAnnouncer clearAfterMs={1000}>{announcement}</EuiLiveAnnouncer>
  );
};
