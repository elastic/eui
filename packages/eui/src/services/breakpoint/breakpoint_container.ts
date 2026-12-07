/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import { createContext } from 'react';

/**
 * Shared CSS container name queried by EUI breakpoint mixins inside a
 * breakpoint container scope.
 */
export const EUI_BREAKPOINT_CONTAINER = 'euiBreakpointContainer';

/**
 * Marks a DOM element as an EUI breakpoint container for nearest-ancestor JS
 * lookups (`closest`).
 */
export const EUI_BREAKPOINT_CONTAINER_ATTRIBUTE =
  'data-eui-breakpoint-container';

/**
 * Whether EUI breakpoint CSS mixins emit `@container euiBreakpointContainer`
 * instead of `@media`. Kept separate from `EuiBreakpointContainerContext` so
 * resolving a container element does not invalidate `useEuiTheme()` consumers.
 */
export const EuiBreakpointContainerEnabledContext = createContext(false);

/**
 * Nearest breakpoint container element measured by EUI breakpoint hooks, or
 * `null` when hooks measure `window`.
 */
export const EuiBreakpointContainerContext = createContext<HTMLElement | null>(
  null
);

/**
 * Finds the nearest ancestor breakpoint container element, or `null` if the
 * element is outside any `EuiBreakpointContainer`.
 */
export const getEuiBreakpointContainer = (
  element: Element
): HTMLElement | null =>
  element.closest<HTMLElement>(`[${EUI_BREAKPOINT_CONTAINER_ATTRIBUTE}]`);

/**
 * Returns the element's fractional content-box inline size, matching CSS
 * `inline-size` container queries.
 */
export const getContentInlineSize = (element: HTMLElement): number => {
  const view = element.ownerDocument.defaultView;
  if (!view) {
    return element.clientWidth;
  }

  const rect = element.getBoundingClientRect();
  const computed = view.getComputedStyle(element);
  const borders =
    (parseFloat(computed.borderLeftWidth) || 0) +
    (parseFloat(computed.borderRightWidth) || 0);
  const padding =
    (parseFloat(computed.paddingLeft) || 0) +
    (parseFloat(computed.paddingRight) || 0);
  // Exclude classic vertical scrollbar thickness while keeping `rect.width` unrounded.
  const scrollbar =
    element.clientWidth > 0
      ? Math.max(
          0,
          element.offsetWidth - element.clientWidth - Math.round(borders)
        )
      : 0;

  return Math.max(0, rect.width - borders - padding - scrollbar);
};

type InlineSizeListener = (inlineSize: number) => void;

let resizeObserver: ResizeObserver | undefined;
const listeners = new Map<Element, Set<InlineSizeListener>>();

export const observeInlineSize = (
  element: HTMLElement,
  listener: InlineSizeListener
): (() => void) => {
  if (typeof ResizeObserver === 'undefined') {
    return () => {};
  }

  resizeObserver ??= new ResizeObserver((entries) => {
    entries.forEach(({ target, contentBoxSize }) => {
      const inlineSize = contentBoxSize?.[0]?.inlineSize;
      if (typeof inlineSize === 'number') {
        listeners.get(target)?.forEach((callback) => callback(inlineSize));
      }
    });
  });

  let elementListeners = listeners.get(element);
  if (!elementListeners) {
    elementListeners = new Set();
    listeners.set(element, elementListeners);
    resizeObserver.observe(element);
  }
  elementListeners.add(listener);

  return () => {
    elementListeners?.delete(listener);
    if (!elementListeners?.size) {
      listeners.delete(element);
      resizeObserver?.unobserve(element);
    }
  };
};

const bodyFallbackCounts = new WeakMap<
  Document,
  { count: number; styleElement: HTMLStyleElement }
>();

/**
 * Reference-counts `body` as the fallback `euiBreakpointContainer` while any
 * `EuiBreakpointContainer` is mounted on `doc`, so styles computed above portals
 * (e.g. modals and flyouts) still match a container when portaled to `body`.
 */
export const retainBodyBreakpointContainer = (doc: Document): (() => void) => {
  let entry = bodyFallbackCounts.get(doc);
  if (!entry) {
    const styleElement = doc.createElement('style');
    styleElement.setAttribute('data-eui-breakpoint-body-fallback', '');
    styleElement.textContent = `body { container: ${EUI_BREAKPOINT_CONTAINER} / inline-size; }`;
    doc.head.appendChild(styleElement);
    entry = { count: 0, styleElement };
    bodyFallbackCounts.set(doc, entry);
  }
  entry.count += 1;

  return () => {
    const current = bodyFallbackCounts.get(doc);
    if (!current) return;
    current.count -= 1;
    if (current.count <= 0) {
      current.styleElement.remove();
      bodyFallbackCounts.delete(doc);
    }
  };
};
