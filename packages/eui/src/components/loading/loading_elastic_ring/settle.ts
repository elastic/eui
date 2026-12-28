/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

/*
 * Settling hands the running CSS animations over to CSS transitions, so the ring
 * carries on from where it is, and eases into the settled ring.
 *
 * A removed animation makes values jump, so the current values are frozen first.
 * The transitions are in the styles, under `data-settling`. The targets are the
 * values that the script writes on the elements (inline), because they depend on
 * where the ring is.
 *
 * The static build turns this file into a plain script. Its only import is the
 * settings in `constants.ts`, and the build puts those values in the script, so the
 * script has no imports. Each one has to be a single `export const NAME = value;`.
 */

import {
  EXIT_MS,
  SETTLE_MS,
  SLOWDOWN_PROPERTY,
  TURN_PROPERTY,
} from './constants';

// ---------------------------------------------------------------------------
// Settings
// ---------------------------------------------------------------------------

const SETTLING_ATTRIBUTE = 'data-settling';
const HANDOVER_ATTRIBUTE = 'data-handover';
const FULL_TURN = 360;
/** The ring turns at least this much more while it settles. */
const MIN_TURN = 120;

const slowdownOf = (root: HTMLElement) =>
  parseFloat(getComputedStyle(root).getPropertyValue(SLOWDOWN_PROPERTY)) || 1;

const SPIN_SELECTOR = '.euiLoadingElasticRing__spin';
const CIRCLE_SELECTOR =
  '.euiLoadingElasticRing__settleRing .euiLoadingElasticRing__circle';
const HEAD_SELECTOR = '.euiLoadingElasticRing__sweepMask--head';
const TAIL_SELECTOR = '.euiLoadingElasticRing__sweepMask--tail';
const ARRANGEMENT_SELECTOR = '.euiLoadingElasticRing__defs g';
// Arrangement 0 of the sweep is the settled ring
const SETTLED_CIRCLES_SELECTOR = `${ARRANGEMENT_SELECTOR}:first-child circle`;

/** The first angle after `angle + MIN_TURN` where the ring is at `anchor`. */
const turnAfter = (angle: number, anchor = 0) =>
  anchor + FULL_TURN * Math.ceil((angle + MIN_TURN - anchor) / FULL_TURN);

const clearInlineStyles = (root: HTMLElement) =>
  root
    .querySelectorAll<HTMLElement>('[style]')
    .forEach((element) => element.removeAttribute('style'));

// ---------------------------------------------------------------------------
// Arcs. Every segment, and every mask, is a circle with a dash: a piece of the
// circle path, which is 360 long, so a length is an angle in degrees.
// ---------------------------------------------------------------------------

type Arc = { start: number; length: number };

const arcOf = (element: Element): Arc => {
  const style = getComputedStyle(element);

  return {
    start: -(parseFloat(style.strokeDashoffset) || 0),
    length: parseFloat(style.strokeDasharray) || 0,
  };
};

const setArc = (element: SVGElement, { start, length }: Arc) => {
  element.style.strokeDasharray = `${length}px ${FULL_TURN - length}px 0px 0px`;
  element.style.strokeDashoffset = `${-start}px`;
};

const setMaskArc = (element: SVGElement, { start, length }: Arc) => {
  element.style.strokeDasharray = `${length}px ${FULL_TURN}px`;
  element.style.strokeDashoffset = `${-start}px`;
};

// ---------------------------------------------------------------------------
// The sweep mode. While it loops, only `transform` and `opacity` animate (see
// `loading_elastic_ring_sweep.styles.ts`), so it runs while the page is busy. The
// settle is short, but it is not compositor-only: it is done with transitions of
// the stroke dashes of a ring of circles with a mask, that is hidden until now. It
// is set to the ring as it is, and takes over. It needs the main thread, so it
// can stall while the page is busy, for example on a slow Kibana boot.
// ---------------------------------------------------------------------------

/** The angle of the box of a lane, from its matrix. */
const boxAngleOf = (root: HTMLElement, lane: string) => {
  const { a, b } = new DOMMatrix(
    getComputedStyle(
      root.querySelector(
        `.euiLoadingElasticRing__lane--${lane} .euiLoadingElasticRing__laneBox`
      )!
    ).transform
  );

  return (Math.atan2(b, a) * 180) / Math.PI;
};

/** A matrix can not tell -180 from 180: the head lanes are from -180 to 0 … */
const inHeadRange = (angle: number) =>
  angle > 90 ? angle - FULL_TURN : Math.min(angle, 0);
/** … and the tail lanes from 0 to 180. */
const inTailRange = (angle: number) =>
  angle < -90 ? angle + FULL_TURN : Math.max(angle, 0);

/** The arrangement that a head or a tail of the ring shows now. */
const arrangementOf = (
  root: HTMLElement,
  lane: string,
  kind: 'head' | 'tail'
) => {
  for (let i = 0; ; i++) {
    const copy = root.querySelector(
      `.euiLoadingElasticRing__lane--${lane} .euiLoadingElasticRing__arrangement--${kind}${i}`
    );
    if (!copy) return 0;
    if (parseFloat(getComputedStyle(copy).opacity) > 0.5) return i;
  }
};

/**
 * Where the head and the tail are, in degrees from the seam, and which
 * arrangement each one shows.
 */
const readSweep = (root: HTMLElement) => {
  const headEnd =
    inHeadRange(boxAngleOf(root, 'head1')) +
    inHeadRange(boxAngleOf(root, 'head2')) +
    FULL_TURN;
  const tailStart =
    inTailRange(boxAngleOf(root, 'tail1')) +
    inTailRange(boxAngleOf(root, 'tail2'));
  // Right after the mount the tail is hidden, and there is none
  const tailHidden =
    parseFloat(
      getComputedStyle(
        root.querySelector('.euiLoadingElasticRing__lane--tail1')!
      ).opacity
    ) < 0.5;
  const hasHead = headEnd > 0.5;
  const hasTail = !tailHidden && tailStart < FULL_TURN - 0.5;

  return {
    headEnd,
    tailStart,
    hasHead,
    hasTail,
    arrangement: hasHead
      ? arrangementOf(root, 'head1', 'head')
      : arrangementOf(root, 'tail1', 'tail'),
  };
};

/**
 * When a cycle starts, its head draws while the tail of the cycle before still
 * erases, and the two show different arrangements. The settle waits for the tail
 * to go, which takes at most 0.15 of a cycle.
 */
const hasTwoArrangements = (root: HTMLElement) => {
  if (root.getAttribute('data-mode') !== 'sweep') return false;
  const { hasHead, hasTail } = readSweep(root);

  return hasHead && hasTail;
};

/** Sets the ring of circles to the ring as it is: the arcs of the arrangement, cut by the head and the tail. */
const setSettleRing = (root: HTMLElement) => {
  const { headEnd, tailStart, hasTail, arrangement } = readSweep(root);
  const segments = Array.from(
    root.querySelectorAll(ARRANGEMENT_SELECTOR)[arrangement].children
  ).map((circle) => ({
    start: -(parseFloat(circle.getAttribute('stroke-dashoffset')!) || 0),
    length: parseFloat(circle.getAttribute('stroke-dasharray')!) || 0,
  }));
  root
    .querySelectorAll<SVGElement>(CIRCLE_SELECTOR)
    .forEach((circle, i) => setArc(circle, segments[i]));
  setMaskArc(root.querySelector<SVGElement>(HEAD_SELECTOR)!, {
    start: 0,
    length: headEnd,
  });
  setMaskArc(
    root.querySelector<SVGElement>(TAIL_SELECTOR)!,
    hasTail
      ? { start: tailStart, length: FULL_TURN - tailStart }
      : { start: FULL_TURN, length: 0 }
  );
};

/**
 * The settled arrangement in the frame of the ring. The segment that starts at
 * the seam stays there, and the ring turns until that segment is where it is in
 * the settled ring. So the other segments only move between positions on one side
 * of the seam, and keep tiling the ring.
 */
const planArrangement = (root: HTMLElement, poses: Arc[], angle: number) => {
  const settled = Array.from(
    root.querySelectorAll(SETTLED_CIRCLES_SELECTOR)
  ).map(arcOf);
  const starts = poses.map((arc) => arc.start);
  const lead = starts.indexOf(Math.min(...starts));
  const leadStart = settled[lead].start;

  return {
    turn: turnAfter(angle, leadStart),
    targets: settled.map(({ start, length }) => ({
      start: (start - leadStart + FULL_TURN) % FULL_TURN,
      length,
    })),
  };
};

const planSweep = (root: HTMLElement, angle: number) => {
  const circles = Array.from(
    root.querySelectorAll<SVGElement>(CIRCLE_SELECTOR)
  );
  const head = root.querySelector<SVGElement>(HEAD_SELECTOR)!;
  const tail = root.querySelector<SVGElement>(TAIL_SELECTOR)!;
  const headPose = arcOf(head);
  const tailPose = arcOf(tail);
  const { turn, targets } = planArrangement(root, circles.map(arcOf), angle);

  // The ring always fills forward. The tail (an arc that ends at the seam, because
  // the ring was erasing) stays where it is, and keeps turning with the ring. The
  // head advances from the seam until it meets the tail, or closes the ring when
  // there is no tail. The two never overlap, and no arc grows backward.
  const hasTail = tailPose.length > 0.5 && tailPose.start < FULL_TURN - 0.5;
  const headLength = hasTail
    ? Math.max(tailPose.start, headPose.length)
    : FULL_TURN;

  return {
    turn,
    /** The values to animate to. */
    apply: () => {
      circles.forEach((circle, i) => setArc(circle, targets[i]));
      setMaskArc(head, { start: 0, length: headLength });
      setMaskArc(tail, tailPose);
    },
  };
};

// ---------------------------------------------------------------------------
// The settle
// ---------------------------------------------------------------------------

/** Whether the handover can run here (not in non-browser environments). */
export const canSettle = () =>
  typeof window !== 'undefined' &&
  typeof window.matchMedia === 'function' &&
  typeof DOMMatrix !== 'undefined' &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const startSettle = (root: HTMLElement) => {
  const spin = root.querySelector<HTMLElement>(SPIN_SELECTOR);
  if (!spin) return;

  const isSweep = root.getAttribute('data-mode') === 'sweep';
  const { a, b } = new DOMMatrix(getComputedStyle(spin).transform);
  const angle = ((Math.atan2(b, a) * 180) / Math.PI + FULL_TURN) % FULL_TURN;
  // Read where everything is, before anything is frozen
  if (isSweep) setSettleRing(root);

  // 1. Freeze every animated value inline. The rotation is frozen as an angle, not
  // as a matrix, so that it turns the long way round to the target.
  root.getAnimations({ subtree: true }).forEach((animation) => {
    animation.commitStyles();
    animation.cancel();
  });
  spin.style.transform = `rotate(${angle}deg)`;
  // The ring of circles takes over from the lanes, as they are. The transitions
  // are not on yet: they would run from the animated values to the frozen ones.
  if (isSweep) root.setAttribute(HANDOVER_ATTRIBUTE, '');
  void root.offsetWidth; // commit the frozen pose before the targets apply

  // 2. Set the targets. The frozen values are inline, which would beat them.
  const sweep = isSweep ? planSweep(root, angle) : undefined;
  if (sweep) {
    spin.style.removeProperty('transform');
    sweep.apply();
  } else {
    clearInlineStyles(root);
  }
  root.style.setProperty(
    TURN_PROPERTY,
    `${sweep?.turn ?? turnAfter(angle)}deg`
  );
  root.setAttribute(SETTLING_ATTRIBUTE, '');
};

/** Back to the stylesheet (animations restart from the beginning). */
const clearSettle = (root: HTMLElement) => {
  root.removeAttribute(SETTLING_ATTRIBUTE);
  root.removeAttribute(HANDOVER_ATTRIBUTE);
  clearInlineStyles(root);
  root.style.removeProperty(TURN_PROPERTY);
};

/**
 * Runs the whole settle: the handover, then the styles back to normal after the
 * transitions. It waits for the head and the tail to show one arrangement first.
 * Returns a function that cancels what is pending.
 */
export const settleRing = (root: HTMLElement, onSettled: () => void) => {
  let timer: ReturnType<typeof setTimeout> | undefined;
  let frame = 0;
  let cancelled = false;

  // The loop goes on meanwhile, so nothing is seen
  const start = () => {
    if (cancelled) return;
    if (hasTwoArrangements(root)) {
      frame = requestAnimationFrame(start);
      return;
    }
    startSettle(root);
    timer = setTimeout(() => {
      clearSettle(root);
      onSettled();
    }, SETTLE_MS * slowdownOf(root));
  };
  start();

  return () => {
    cancelled = true;
    cancelAnimationFrame(frame);
    clearTimeout(timer);
  };
};

// ---------------------------------------------------------------------------
// For pages without React
// ---------------------------------------------------------------------------

/**
 * For pages without React, such as a boot screen. The markup and styles come from
 * the static build (see `scripts/build-static-assets.js`). Attach to the root element:
 * `exit()` settles the ring and fades the ring and its centre mark out together.
 * It is set on the element via `attachElasticRing`, so a page can call it from it directly.
 * It returns a promise that resolves when the fade ends, so the page can wait
 * before it takes the ring away. While it fades, the element has `data-exiting`,
 * which a page can use to fade the content around the ring at the same time.
 */
export const attachElasticRing = (root: HTMLElement) => {
  const wait = (ms: number) =>
    new Promise<void>((resolve) => setTimeout(resolve, ms));
  // Without motion there is nothing to wait for
  const fadeMs = () => (canSettle() ? EXIT_MS : 0);
  let exiting: Promise<void> | undefined;

  return Object.assign(root, {
    exit: () => {
      // As in the component: it is complete as soon as it is told so, not when the
      // settle ends, and whatever the motion preference
      root.setAttribute('aria-valuemin', '0');
      root.setAttribute('aria-valuemax', '100');
      root.setAttribute('aria-valuenow', '100');

      exiting =
        exiting ??
        new Promise<void>((resolve) => {
          const done = () => {
            root.setAttribute('data-phase', 'settled');
            root.setAttribute('data-exiting', '');
            wait(fadeMs()).then(resolve);
          };

          if (canSettle()) {
            settleRing(root, done);
          } else {
            done();
          }
        });

      return exiting;
    },
  });
};
