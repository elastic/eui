/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { FunctionComponent, HTMLAttributes, Ref } from 'react';
import classNames from 'classnames';

import {
  MARK_PATH,
  MARK_SCALE,
  PATH_LENGTH,
  R,
  SEGS,
  SEG_COLORS,
  SWEEP_ARRANGEMENTS,
  THICKNESS_PX,
  VIEWBOX_SIZE,
} from './constants';

export type EuiLoadingElasticRingMarkupProps =
  HTMLAttributes<HTMLDivElement> & {
    mode: 'sweep' | 'pulse';
    phase: 'loading' | 'settling' | 'settled';
    /** Start of the ids that the sweep mode refers to. */
    idPrefix: string;
    /** The loop starts from the settled ring, and not from nothing. */
    resumed?: boolean;
    rootRef?: Ref<HTMLDivElement>;
  };

/** Segment length without float noise, such as 37.400000000000006 */
const lengthOf = ([start, end]: [number, number]) =>
  Math.round((end - start) * 100) / 100;

const round = (value: number) => Math.round(value * 100) / 100;

const LANES = ['head1', 'head2', 'tail1', 'tail2'];

const circleProps = {
  cx: 60,
  cy: 60,
  r: R,
  pathLength: PATH_LENGTH,
  strokeWidth: THICKNESS_PX,
  fill: 'none',
};

const arrangementId = (idPrefix: string, arrangement: number) =>
  `${idPrefix}-${arrangement}`;

/**
 * The ring of every arrangement of the sweep, drawn once. The lanes show them
 * with `<use>`.
 */
const SweepArrangements = ({ idPrefix }: { idPrefix: string }) => (
  <svg
    className="euiLoadingElasticRing__defs"
    aria-hidden="true"
    width="0"
    height="0"
  >
    <defs>
      {SWEEP_ARRANGEMENTS.map(({ widths, starts }, arrangement) => (
        <g
          key={arrangement}
          id={arrangementId(idPrefix, arrangement)}
          fill="none"
          strokeWidth={THICKNESS_PX}
        >
          {SEG_COLORS.map((color, i) => (
            <circle
              key={i}
              cx={circleProps.cx}
              cy={circleProps.cy}
              r={circleProps.r}
              pathLength={PATH_LENGTH}
              stroke={color}
              strokeDasharray={`${round(widths[i])} ${PATH_LENGTH}`}
              strokeDashoffset={-round(starts[i])}
            />
          ))}
        </g>
      ))}
    </defs>
  </svg>
);

/**
 * The animated ring of the sweep: four lanes that cut the head and the tail out of
 * the ring, see `loading_elastic_ring_sweep.styles.ts`.
 */
const SweepLanes = ({ idPrefix }: { idPrefix: string }) => (
  <>
    {LANES.map((lane) => (
      <div
        key={lane}
        className={`euiLoadingElasticRing__lane euiLoadingElasticRing__lane--${lane}`}
      >
        <div className="euiLoadingElasticRing__laneBox">
          <div className="euiLoadingElasticRing__laneRing">
            {SWEEP_ARRANGEMENTS.map((_, arrangement) => (
              <svg
                key={arrangement}
                className={`euiLoadingElasticRing__arrangement euiLoadingElasticRing__arrangement--${lane.slice(
                  0,
                  -1
                )}${arrangement}`}
                viewBox={`0 0 ${VIEWBOX_SIZE} ${VIEWBOX_SIZE}`}
              >
                <use href={`#${arrangementId(idPrefix, arrangement)}`} />
              </svg>
            ))}
          </div>
        </div>
      </div>
    ))}

    {/* The ring that the settle takes over with, see settle.ts */}
    <svg
      className="euiLoadingElasticRing__settleRing"
      viewBox={`0 0 ${VIEWBOX_SIZE} ${VIEWBOX_SIZE}`}
    >
      <defs>
        <mask id={`${idPrefix}-mask`} maskUnits="userSpaceOnUse">
          {(['head', 'tail'] as const).map((part) => (
            <circle
              key={part}
              className={`euiLoadingElasticRing__sweepMask euiLoadingElasticRing__sweepMask--${part}`}
              {...circleProps}
              stroke="#fff"
              strokeWidth={THICKNESS_PX * 3}
              strokeDasharray={`0 ${PATH_LENGTH}`}
              strokeDashoffset={part === 'tail' ? -PATH_LENGTH : 0}
            />
          ))}
        </mask>
      </defs>
      <g
        className="euiLoadingElasticRing__segments"
        mask={`url(#${idPrefix}-mask)`}
      >
        {SEGS.map(([start, end], i) => (
          <circle
            key={i}
            className="euiLoadingElasticRing__circle"
            {...circleProps}
            stroke={SEG_COLORS[i]}
            strokeDasharray={`${lengthOf([start, end])} ${PATH_LENGTH}`}
            strokeDashoffset={-start}
          />
        ))}
      </g>
    </svg>
  </>
);

/**
 * The markup of the ring. It has no hooks and no styles of its own: the class
 * names are the contract with the styles. `EuiLoadingElasticRing` adds the
 * styles and the behavior, and the static version (`static/`) renders it as it
 * is, on a page without React.
 */
export const EuiLoadingElasticRingMarkup: FunctionComponent<
  EuiLoadingElasticRingMarkupProps
> = ({
  mode,
  phase,
  idPrefix,
  resumed,
  rootRef,
  className,
  children,
  ...rest
}) => {
  const isSweep = mode === 'sweep';

  return (
    <div
      className={classNames('euiLoadingElasticRing', className)}
      data-mode={mode}
      data-phase={phase}
      data-resume={resumed ? '' : undefined}
      ref={rootRef}
      {...rest}
    >
      {children}

      {isSweep && <SweepArrangements idPrefix={idPrefix} />}

      {/* Settled ring */}
      <div className="euiLoadingElasticRing__layer euiLoadingElasticRing__static">
        <svg
          aria-hidden="true"
          viewBox={`0 0 ${VIEWBOX_SIZE} ${VIEWBOX_SIZE}`}
          width="100%"
          height="100%"
        >
          {isSweep ? (
            // Arrangement 0 of the sweep is the settled ring
            <use href={`#${arrangementId(idPrefix, 0)}`} />
          ) : (
            SEGS.map(([start, end], i) => (
              <circle
                key={i}
                {...circleProps}
                stroke={SEG_COLORS[i]}
                strokeDasharray={`${lengthOf([start, end])} ${PATH_LENGTH}`}
                strokeDashoffset={-start}
              />
            ))
          )}
        </svg>
      </div>

      {/* Animated ring */}
      <div
        className="euiLoadingElasticRing__layer euiLoadingElasticRing__animated"
        aria-hidden="true"
      >
        <div className="euiLoadingElasticRing__spin">
          {isSweep ? (
            <SweepLanes idPrefix={idPrefix} />
          ) : (
            <svg
              aria-hidden="true"
              viewBox={`0 0 ${VIEWBOX_SIZE} ${VIEWBOX_SIZE}`}
              width="100%"
              height="100%"
            >
              <g className="euiLoadingElasticRing__segments">
                {SEGS.map(([start, end], i) => (
                  <circle
                    key={i}
                    className="euiLoadingElasticRing__circle"
                    {...circleProps}
                    stroke={SEG_COLORS[i]}
                    strokeDasharray={`${lengthOf([start, end])} ${PATH_LENGTH}`}
                    strokeDashoffset={-start}
                  />
                ))}
              </g>
            </svg>
          )}
        </div>
      </div>

      <svg
        className="euiLoadingElasticRing__mark"
        aria-hidden="true"
        viewBox={`0 0 ${VIEWBOX_SIZE} ${VIEWBOX_SIZE}`}
        width="100%"
        height="100%"
        fill="none"
      >
        <path
          className="euiLoadingElasticRing__markFill"
          fillRule="evenodd"
          d={MARK_PATH}
          transform={`translate(60 60) scale(${
            Math.round(MARK_SCALE * 10000) / 10000
          }) translate(-60 -60)`}
        />
      </svg>
    </div>
  );
};
