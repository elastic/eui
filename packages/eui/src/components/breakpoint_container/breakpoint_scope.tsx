/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { FunctionComponent, PropsWithChildren, useContext } from 'react';

import {
  EuiBreakpointContainerContext,
  EuiBreakpointContainerEnabledContext,
  getEuiBreakpointContainer,
  ScopedEuiBreakpointProvider,
} from '../../services/breakpoint';
import { EuiEmotionThemeProvider } from '../../services/theme/emotion';

const BreakpointScopeProviders: FunctionComponent<
  PropsWithChildren<{
    enabled: boolean;
    container: HTMLElement | null;
  }>
> = ({ enabled, container, children }) => (
  <EuiBreakpointContainerEnabledContext.Provider value={enabled}>
    <EuiEmotionThemeProvider>
      <EuiBreakpointContainerContext.Provider value={container}>
        <ScopedEuiBreakpointProvider>{children}</ScopedEuiBreakpointProvider>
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
  const container = element ? getEuiBreakpointContainer(element) : null;

  return (
    <BreakpointScopeProviders
      enabled={container !== null}
      container={container}
    >
      {children}
    </BreakpointScopeProviders>
  );
};

EuiBreakpointScope.displayName = 'EuiBreakpointScope';

/**
 * Internal portal re-scoping wrapper shared by `EuiPortal` and
 * `_EuiPageBottomBar`. Resolves the nearest `EuiBreakpointContainer` of `node`,
 * resetting to viewport mode (`@media` and `window`) when portaled outside any
 * container (e.g. `document.body`).
 */
export const EuiPortalBreakpointScope: FunctionComponent<
  PropsWithChildren<{ node: Element }>
> = ({ node, children }) => {
  const parentEnabled = useContext(EuiBreakpointContainerEnabledContext);
  const container = getEuiBreakpointContainer(node);

  // Skip provider overhead for portals in unscoped apps; assumes an ancestor
  // EuiBreakpointScope doesn't toggle between null and a container while open.
  if (!parentEnabled && container === null) {
    return <>{children}</>;
  }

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
