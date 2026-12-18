/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import { SLOWDOWN_PROPERTY } from './constants';

// ---------------------------------------------------------------------------
// POC: see `SLOWDOWN_PROPERTY` in the constants. All durations scale together,
// so the parts stay in step. Remove with the slowdown, when the design is done.
// ---------------------------------------------------------------------------
export const scaled = (seconds: number) =>
  `calc(${seconds}s * var(${SLOWDOWN_PROPERTY}, 1))`;
export const scaledMs = (ms: number) =>
  `calc(${ms}ms * var(${SLOWDOWN_PROPERTY}, 1))`;

// ---------------------------------------------------------------------------
// The ease of the sweep (ease-in-out), as a curve that can be cut. A move that
// the browser eases as one can be cut in pieces where the ring changes lane. Each
// piece needs the part of the ease that belongs to it, as its own `cubic-bezier()`.
// ---------------------------------------------------------------------------

type Point = [number, number];

const CURVE: Point[] = [
  [0, 0],
  [0.65, 0],
  [0.35, 1],
  [1, 1],
];

const mix = (a: Point, b: Point, amount: number): Point => [
  a[0] + (b[0] - a[0]) * amount,
  a[1] + (b[1] - a[1]) * amount,
];

/**
 * A point of the curve, or of a part of it. With the three the same, it is the
 * point at that parameter. With two different, it is a control point of the part
 * between them.
 */
const blossom = (u: number, v: number, w: number): Point => {
  const [p0, p1, p2, p3] = CURVE;
  const q = [mix(p0, p1, u), mix(p1, p2, u), mix(p2, p3, u)];
  const r = [mix(q[0], q[1], v), mix(q[1], q[2], v)];

  return mix(r[0], r[1], w);
};

const X = 0;
const Y = 1;

/** The parameter of the curve where its `axis` has the value. */
const parameterWhere = (axis: typeof X | typeof Y, value: number) => {
  let low = 0;
  let high = 1;
  for (let i = 0; i < 40; i++) {
    const t = (low + high) / 2;
    if (blossom(t, t, t)[axis] < value) low = t;
    else high = t;
  }

  return (low + high) / 2;
};

/** How far the ease has come (0 to 1) at the progress `x` (0 to 1). */
export const easeAt = (x: number) => {
  const t = parameterWhere(X, x);

  return blossom(t, t, t)[Y];
};

/** The progress (0 to 1) at which the ease has come `y` of the way (0 to 1). */
export const progressAt = (y: number) => {
  const t = parameterWhere(Y, y);

  return blossom(t, t, t)[X];
};

/** The part of the ease between two progresses, as a `cubic-bezier()`. */
export const easePart = (from: number, to: number) => {
  const t0 = parameterWhere(X, from);
  const t1 = parameterWhere(X, to);
  const [c0, c1, c2, c3] = [
    blossom(t0, t0, t0),
    blossom(t0, t0, t1),
    blossom(t0, t1, t1),
    blossom(t1, t1, t1),
  ];
  // The part, scaled to fit the unit square
  const scale = (value: number, axis: typeof X | typeof Y) =>
    Math.round(((value - c0[axis]) / (c3[axis] - c0[axis])) * 10000) / 10000;

  return `cubic-bezier(${[
    scale(c1[X], X),
    scale(c1[Y], Y),
    scale(c2[X], X),
    scale(c2[Y], Y),
  ].join(', ')})`;
};
