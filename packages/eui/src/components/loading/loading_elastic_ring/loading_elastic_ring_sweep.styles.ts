/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import { css, keyframes } from '@emotion/react';

import { euiCanAnimate } from '../../../global_styling';

import { SWEEP_ARRANGEMENTS, SWEEP_CYCLE_S } from './constants';
import { easeAt, easePart, progressAt, scaled } from './utils';

/*
 * The styles of the sweep mode: the ring is drawn on, held, and erased.
 *
 * Only `transform` and `opacity` animate, so the browser runs the whole loop off
 * the main thread. It keeps going while the page is busy, for example while an
 * app boots. (An arc that grows by `stroke-dasharray` stops then.)
 *
 * What is visible is two arcs that both start at the seam, the angle 0:
 *
 *   head: from 0 to `h`, which grows while the ring draws on
 *   tail: from `s` to 360, which shrinks while the ring erases
 *
 * The next cycle starts to draw while the tail of the cycle before still erases
 * (it carries on 0.15 into the next cycle), so the ring is never empty.
 *
 * An arc is cut out of the ring by two half planes. A half plane is a box that is
 * a half of the ring, with `overflow: hidden`, rotated around the center of the
 * ring. The ring inside it is rotated back, so it stays upright. An arc of up
 * to 180 degrees is the part that two half planes share: one fixed (the first or
 * the second half of the ring) and one that turns. A longer arc takes two such
 * lanes. A lane shows nothing when its turning half plane is at one end:
 *
 *   head1: the head, up to 180      head2: the head, from 180 to 360
 *   tail1: the tail, up to 180      tail2: the tail, from 180 to 360
 *
 * The segments have a different arrangement in every cycle. Each lane has a copy
 * of the ring for every arrangement, and `opacity` switches them in steps. The
 * head shows the arrangement of its cycle, and the tail keeps the arrangement of
 * the cycle that drew it, until it has gone.
 */

/** The ring is drawn at this point of the cycle (in cycles) … */
const DRAW_END = 0.44;
/** … it holds until this, and then it starts to erase … */
const HOLD_END = 0.56;
/** … and the erase ends here: 0.15 into the next cycle. */
const ERASE_END = 1.15;
/** When a cycle starts, the tail is still visible for this long. */
const TAIL_GONE = ERASE_END - 1;
/** An arc of one lane is at most this long. */
const HALF = 180;
const FULL = 360;
/** The step that makes a jump: the value before it holds until just before. */
const JUMP = 0.0001;

const CYCLES = SWEEP_ARRANGEMENTS.length;

const round = (value: number) => Math.round(value * 100) / 100;
const percent = (cycles: number) => round(cycles * 100);

// ---------------------------------------------------------------------------
// The head and the tail
// ---------------------------------------------------------------------------

/**
 * Where the head ends, or the tail starts, over time, in degrees from the seam.
 * From a stop that is `eased`, the arc moves to the next stop with the ease.
 * Times are in cycles. What is past 1 carries on at the start of the cycle.
 */
type ArcStop = { at: number; arc: number; eased?: boolean };

/** The head draws the ring on, holds it full, and goes when the tail takes over. */
const HEAD: ArcStop[] = [
  { at: 0, arc: 0, eased: true },
  { at: DRAW_END, arc: FULL },
  { at: HOLD_END - JUMP, arc: FULL },
  { at: HOLD_END, arc: 0 },
  { at: 1, arc: 0 },
];

/** The tail is not there (it starts at 360) until the ring holds. Then it erases. */
const TAIL: ArcStop[] = [
  { at: HOLD_END - JUMP, arc: FULL },
  { at: HOLD_END, arc: 0, eased: true },
  { at: ERASE_END, arc: FULL },
];

// ---------------------------------------------------------------------------
// The lanes
// ---------------------------------------------------------------------------

/**
 * A stop of a lane: at `at` (of the cycle) the turning half plane is at `angle`.
 * `ease` is how it gets to the next stop.
 */
type Stop = { at: number; angle: number; ease?: string };

const atTime = (at: number) => Math.round(at * 1e6) / 1e6;

/**
 * The stops of a lane for an arc, where `angleOf` says how the lane shows the arc.
 * An eased move is cut in pieces, each with the part of the ease that belongs to
 * it, where the lane stops changing (the arc is at 180) and where the cycle ends.
 */
const laneStops = (
  arc: ArcStop[],
  angleOf: (arc: number) => number
): Stop[] => {
  const stops: Stop[] = [];
  const add = (at: number, value: number, ease?: string) =>
    stops.push({ at: atTime(at), angle: round(angleOf(value)), ease });

  arc.forEach((from, i) => {
    const to = arc[i + 1];
    if (!from.eased || !to) return add(from.at, from.arc);

    const distance = to.arc - from.arc;
    const span = to.at - from.at;
    const cuts = [
      0,
      progressAt((HALF - from.arc) / distance),
      (1 - from.at) / span,
      1,
    ]
      .filter((progress) => progress >= 0 && progress <= 1)
      .sort((a, b) => a - b);
    cuts
      .slice(0, -1)
      .forEach((start, piece) =>
        add(
          from.at + span * start,
          from.arc + distance * easeAt(start),
          easePart(start, cuts[piece + 1])
        )
      );
  });

  // What is past the end of the cycle carries on at its start
  return stops
    .flatMap((stop) => {
      const wraps = stop.at > 1 || (stop.at === 1 && stop.ease);

      return [
        ...(stop.at <= 1
          ? [{ ...stop, ease: stop.at === 1 ? undefined : stop.ease }]
          : []),
        ...(wraps ? [{ ...stop, at: atTime(stop.at - 1) }] : []),
      ];
    })
    .sort((a, b) => a.at - b.at)
    .map((stop, i, all) =>
      // An ease between two equal angles changes nothing
      i < all.length - 1 && stop.angle === all[i + 1].angle
        ? { ...stop, ease: undefined }
        : stop
    )
    .filter(
      (stop, i, all) =>
        // A stop between two equal angles changes nothing
        i === 0 ||
        i === all.length - 1 ||
        stop.angle !== all[i - 1].angle ||
        stop.angle !== all[i + 1].angle
    );
};

/**
 * Each lane covers half of the ring (`fixed` is where its fixed half plane starts),
 * and shows the part of the arc that is in it. The turning half plane is at the
 * angle that cuts the arc off.
 *
 *   head1: the head, up to 180      head2: the head, from 180 to 360
 *   tail1: the tail, up to 180      tail2: the tail, from 180 to 360
 */
const LANES = {
  head1: {
    fixed: 0,
    stops: laneStops(HEAD, (end) => Math.min(end, HALF) - HALF),
  },
  head2: {
    fixed: HALF,
    stops: laneStops(HEAD, (end) => Math.max(end - HALF, 0)),
  },
  tail1: { fixed: 0, stops: laneStops(TAIL, (start) => Math.min(start, HALF)) },
  tail2: {
    fixed: HALF,
    stops: laneStops(TAIL, (start) => Math.max(start, HALF)),
  },
};

const laneKeyframes = (
  { stops }: { stops: Stop[] },
  angleOf: (angle: number) => number
) =>
  keyframes`${stops
    .map(
      ({ at, angle, ease }) => `${percent(at)}% {
        transform: rotate(${angleOf(angle)}deg);
        ${ease ? `animation-timing-function: ${ease};` : ''}
      }`
    )
    .join('\n')}`;

/** The box of a lane turns, and the ring in it turns back. */
const laneAnimations = (Object.keys(LANES) as Array<keyof typeof LANES>).map(
  (name) => {
    const lane = LANES[name];

    return {
      name,
      fixed: lane.fixed,
      // The box is in the frame of its fixed half plane
      box: laneKeyframes(lane, (angle) => angle - lane.fixed),
      ring: laneKeyframes(lane, (angle) => -angle),
    };
  }
);

// ---------------------------------------------------------------------------
// The arrangements
// ---------------------------------------------------------------------------

/** On while the head of a cycle draws and holds. */
const visibleFor = (from: number, to: number) => {
  const start = from % CYCLES;
  const end = to % CYCLES;
  const stop = (at: number, opacity: 0 | 1) =>
    `${round((at / CYCLES) * 100)}% { opacity: ${opacity}; }`;

  return start < end
    ? [...(start > 0 ? [stop(0, 0)] : []), stop(start, 1), stop(end, 0)]
    : [stop(0, 1), stop(end, 0), stop(start, 1)];
};

const arrangementKeyframes = (kind: 'head' | 'tail') =>
  SWEEP_ARRANGEMENTS.map((_, cycle) => {
    const stops =
      kind === 'head'
        ? visibleFor(cycle, cycle + HOLD_END)
        : visibleFor(cycle + HOLD_END, cycle + ERASE_END);

    return keyframes`${stops.join('\n')}`;
  });

const headArrangements = arrangementKeyframes('head');
const tailArrangements = arrangementKeyframes('tail');

// ---------------------------------------------------------------------------
// The rest of the sweep
// ---------------------------------------------------------------------------

// A ring that resumes from the settled one starts at this point of the cycle: full
// (it has drawn, and not yet started to erase), at a whole turn.
const RESUME_CYCLE = 0.5;

// Resuming from the settled ring: every animation starts where the ring is full
const resumeStyles = css`
  &[data-resume] {
    .euiLoadingElasticRing__spin,
    .euiLoadingElasticRing__lane,
    .euiLoadingElasticRing__lane .euiLoadingElasticRing__laneBox,
    .euiLoadingElasticRing__lane .euiLoadingElasticRing__laneRing,
    .euiLoadingElasticRing__arrangement {
      animation-delay: ${scaled(-RESUME_CYCLE * SWEEP_CYCLE_S)};
    }
  }
`;

// Two turns per cycle, so the loop is seamless. The ring is at a whole turn (the
// orientation of the settled ring) in the middle of the cycle, while it is full
// and slow. A ring that resumes from the settled one starts there.
const sweepSpin = keyframes`
  0% {
    transform: rotate(0deg);
    animation-timing-function: cubic-bezier(0, 0, 0.5, 1);
  }
  50% {
    transform: rotate(360deg);
    animation-timing-function: cubic-bezier(0.5, 0, 1, 1);
  }
  100% {
    transform: rotate(720deg);
  }
`;

/**
 * Right after the mount there is no cycle before, so there is no tail to carry on.
 * The tail is hidden for that time.
 */
const sweepTailFirst = keyframes`
  from,
  to {
    opacity: 0;
  }
`;

const CYCLE = scaled(SWEEP_CYCLE_S);

/** The rules of the sweep mode. They come before the base and settling styles: the settling rules must win. */
export const sweepStyles = css`
  &[data-mode='sweep'] {
    .euiLoadingElasticRing__defs {
      position: absolute;
    }

    .euiLoadingElasticRing__lane {
      position: absolute;
      inset-inline: 0;
      inset-block-start: 50%;
      block-size: 50%;
      overflow: hidden;
      transform-origin: 50% 0;
    }

    .euiLoadingElasticRing__laneBox {
      position: absolute;
      inset: 0;
      overflow: hidden;
      transform-origin: 50% 0;
    }

    .euiLoadingElasticRing__laneRing {
      position: absolute;
      inset-inline: 0;
      inset-block-start: -100%;
      block-size: 200%;
      transform-origin: 50% 50%;
    }

    .euiLoadingElasticRing__arrangement {
      position: absolute;
      inset: 0;
      inline-size: 100%;
      block-size: 100%;
      opacity: 0;
    }

    ${euiCanAnimate} {
      .euiLoadingElasticRing__spin {
        animation: ${sweepSpin} ${CYCLE} linear infinite;
      }

      ${laneAnimations.map(
        ({ name, fixed, box, ring }) => css`
          .euiLoadingElasticRing__lane--${name} {
            ${fixed ? `transform: rotate(${fixed}deg);` : ''}

            .euiLoadingElasticRing__laneBox {
              animation: ${box} ${CYCLE} linear infinite;
            }

            .euiLoadingElasticRing__laneRing {
              animation: ${ring} ${CYCLE} linear infinite;
            }
          }
        `
      )}

      .euiLoadingElasticRing__arrangement {
        animation-duration: ${scaled(SWEEP_CYCLE_S * CYCLES)};
        animation-timing-function: step-end;
        animation-iteration-count: infinite;
      }

      ${SWEEP_ARRANGEMENTS.map(
        (_, cycle) => css`
          .euiLoadingElasticRing__arrangement--head${cycle} {
            animation-name: ${headArrangements[cycle]};
          }

          .euiLoadingElasticRing__arrangement--tail${cycle} {
            animation-name: ${tailArrangements[cycle]};
          }
        `
      )}

      .euiLoadingElasticRing__lane--tail1,
      .euiLoadingElasticRing__lane--tail2 {
        animation: ${sweepTailFirst} ${scaled(SWEEP_CYCLE_S * TAIL_GONE)} linear
          1;
      }

      ${resumeStyles}
    }

    .euiLoadingElasticRing__settleRing {
      position: absolute;
      inset: 0;
      inline-size: 100%;
      block-size: 100%;
      display: none;
    }

    /* Handover and settling (see settle.ts): the ring of circles takes over from
       the lanes */
    &[data-handover],
    &[data-settling] {
      .euiLoadingElasticRing__lane,
      .euiLoadingElasticRing__laneBox,
      .euiLoadingElasticRing__laneRing,
      .euiLoadingElasticRing__arrangement {
        animation: none;
      }

      .euiLoadingElasticRing__lane {
        visibility: hidden;
      }

      .euiLoadingElasticRing__settleRing {
        display: block;
      }
    }
  }
`;
