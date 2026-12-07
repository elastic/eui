/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { FunctionComponent, PropsWithChildren, useContext } from 'react';

import {
  CurrentEuiBreakpointProvider,
  EuiBreakpointContainerContext,
  EuiBreakpointContainerEnabledContext,
  getEuiBreakpointContainer,
} from '../../services/breakpoint';
import { EuiEmotionThemeProvider } from '../../services/theme/emotion';

const BreakpointScopeProviders: FunctionComponent<
  PropsWithChildren<{
    enabled: boolean;
    container: HTMLElement | null;
    reuseParentOnViewport?: boolean;
  }>
> = ({ enabled, container, reuseParentOnViewport = true, children }) => (
  <EuiBreakpointContainerEnabledContext.Provider value={enabled}>
    <EuiEmotionThemeProvider>
      <EuiBreakpointContainerContext.Provider value={container}>
        <CurrentEuiBreakpointProvider
          reuseParentOnViewport={reuseParentOnViewport}
        >
          {children}
        </CurrentEuiBreakpointProvider>
      </EuiBreakpointContainerContext.Provider>
    </EuiEmotionThemeProvider>
  </EuiBreakpointContainerEnabledContext.Provider>
);

/**
 * @beta
 */
export type EuiBreakpointScopeProps = PropsWithChildren<{
  /**
   * DOM element used to resolve the nearest ancestor `EuiBreakpointContainer`.
   * When `null`, `undefined`, or outside any breakpoint container, the subtree
   * stays in viewport mode (`@media` and `window`).
   */
  element: Element | null | undefined;
}>;

/**
 * Attaches a React subtree (such as a separate React root) to the nearest
 * ancestor `EuiBreakpointContainer` of `element` without rendering an extra DOM
 * node.
 *
 * @see {@link https://eui.elastic.co/docs/utilities/container-queries/#nested-react-roots|EuiBreakpointScope documentation}
 * @beta
 */
export const EuiBreakpointScope: FunctionComponent<EuiBreakpointScopeProps> = ({
  element,
  children,
}) => {
  const parentContainer = useContext(EuiBreakpointContainerContext);
  const container = element ? getEuiBreakpointContainer(element) : null;

  return (
    <BreakpointScopeProviders
      enabled={container !== null}
      container={container}
      reuseParentOnViewport={parentContainer === null}
    >
      {children}
    </BreakpointScopeProviders>
  );
};

EuiBreakpointScope.displayName = 'EuiBreakpointScope';

/**
 * Internal portal re-scoping wrapper shared by `EuiPortal` and
 * `_EuiPageBottomBar`. Resolves the nearest container of `node`; when portaled
 * outside any container (e.g. `document.body`) from an already-scoped parent,
 * falls back to `node.ownerDocument.body` so CSS rules computed above the
 * portal and hooks/styles inside the portal measure the same `body` box.
 */
export const EuiPortalBreakpointScope: FunctionComponent<
  PropsWithChildren<{ node: Element }>
> = ({ node, children }) => {
  const parentEnabled = useContext(EuiBreakpointContainerEnabledContext);
  const nearestContainer = getEuiBreakpointContainer(node);
  const container =
    nearestContainer ?? (parentEnabled ? node.ownerDocument.body : null);

  return (
    <BreakpointScopeProviders
      enabled={container !== null}
      container={container}
    >
      {children}
    </BreakpointScopeProviders>
  );
};

export { BreakpointScopeProviders };
