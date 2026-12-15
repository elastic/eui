/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { useRef, forwardRef, ElementType } from 'react';
import { usePropsWithComponentDefaults } from '../provider/component_defaults';

import {
  EuiFlyoutComponent,
  type EuiFlyoutComponentProps,
} from './flyout.component';

import { EuiFlyoutChild, EuiFlyoutMain, useHasActiveSession } from './manager';
import { EuiFlyoutMenuContext } from './flyout_menu_context';
import { useIsInsideParentFlyout } from './flyout_parent_context';
import { SESSION_INHERIT, SESSION_NEVER, SESSION_START } from './manager/const';

export type {
  EuiFlyoutSize,
  _EuiFlyoutPaddingSize,
  _EuiFlyoutSide,
} from './const';

export {
  FLYOUT_SIDES,
  FLYOUT_PADDING_SIZES,
  FLYOUT_SIZES,
  FLYOUT_TYPES,
  FLYOUT_MENU_DISPLAY_MODES,
} from './const';

export type EuiFlyoutProps<T extends ElementType = 'div' | 'nav'> = Omit<
  EuiFlyoutComponentProps<T>,
  'as'
> & {
  /**
   * Controls the way the session is managed for this flyout.
   * - `start`: Creates a new flyout session. Use this for the main flyout.
   * - `inherit`: Inherits an existing session if one is active, otherwise functions as a standard flyout.
   * - `never`: Disregards session management and always functions as a standard flyout.
   *
   * When the `session` prop is undefined (not set), the flyout will automatically inherit from
   * a parent flyout if it's nested inside one. Otherwise, it defaults to `never`.
   *
   * Check out [EuiFlyout session management](https://eui.elastic.co/docs/components/containers/flyout/#flyout-session-management)
   * documentation to learn more.
   * @default undefined (auto-inherit when nested, otherwise 'never')
   */
  session?:
    | typeof SESSION_START
    | typeof SESSION_INHERIT
    | typeof SESSION_NEVER;
  /**
   * Optional Symbol to scope flyout history. Only flyouts that receive the same Symbol reference share Back button and history; omit to get a unique group per session.
   * @default undefined (each session gets a unique key and does not share history)
   */
  historyKey?: symbol;
  /**
   * Callback fired when the flyout becomes the active flyout of its session. Only applies to managed flyouts (`session="start"` or a child of a session).
   *
   * It fires when:
   * - The flyout mounts as the current main flyout, or as the current child, of the active session.
   * - A main flyout becomes the current session again, for example when a newer session closes or the user navigates back to it.
   * - A main flyout's own child flyout opens, changes or closes.
   *
   * It does not fire when the title or icon of the flyout changes, or when another session opens on top of it.
   */
  onActive?: () => void;
  /**
   * The HTML element to render as the flyout container.
   */
  as?: T;
};

/**
 * Panel that slides in from the side of the screen to show extra content or actions without leaving the page.
 *
 * @example
 * ```tsx
 * const [isOpen, setIsOpen] = useState(false);
 *
 * const titleId = useGeneratedHtmlId({ prefix: 'flyoutTitle' });
 *
 * <>
 *   <EuiButton onClick={() => setIsOpen(true)}>Show flyout</EuiButton>
 *   {isOpen && (
 *     <EuiFlyout
 *       aria-labelledby={titleId}
 *       onClose={() => setIsOpen(false)}
 *     >
 *       <EuiFlyoutHeader hasBorder>
 *         <EuiTitle size="m">
 *           <h2 id={titleId}>Flyout title</h2>
 *         </EuiTitle>
 *       </EuiFlyoutHeader>
 *       <EuiFlyoutBody>Flyout body</EuiFlyoutBody>
 *       <EuiFlyoutFooter>
 *         <EuiButton onClick={() => setIsOpen(false)}>Close</EuiButton>
 *       </EuiFlyoutFooter>
 *     </EuiFlyout>
 *   )}
 * </>
 * ```
 * @see {@link https://eui.elastic.co/docs/components/flyout/|EuiFlyout documentation}
 * @see {@link https://eui.elastic.co/docs/components/flyout.md|EuiFlyout documentation as Markdown, for agents}
 */
export const EuiFlyout = forwardRef<
  HTMLDivElement | HTMLElement,
  EuiFlyoutProps<'div' | 'nav'>
>((props, ref) => {
  const { as, onClose, onActive, session, historyKey, ...rest } =
    usePropsWithComponentDefaults('EuiFlyout', props);
  const hasActiveSession = useHasActiveSession();
  const isInsideParentFlyout = useIsInsideParentFlyout();
  const isUnmanagedFlyout = useRef(false);

  /*
   * Flyout routing logic:
   * - session="start" → Main flyout (creates new session)
   * - session="inherit" + active session → Child flyout (auto-joins, works across React roots!)
   * - session="inherit" + no session → Standard flyout
   * - session="never" → Standard flyout (explicit opt-out)
   * - session=undefined + inside parent + active session → Child flyout (auto-inherit)
   * - session=undefined + not inside parent → Standard flyout (default behavior)
   */

  // Determine effective session behavior when session is undefined
  const effectiveSession =
    session === undefined && isInsideParentFlyout && hasActiveSession
      ? SESSION_INHERIT
      : session ?? SESSION_NEVER;

  if (effectiveSession !== SESSION_NEVER) {
    if (effectiveSession === SESSION_START) {
      // session=start: create new session
      if (isUnmanagedFlyout.current) {
        // TODO: @tkajtoch - We need to find a better way to handle the missing event.
        onClose?.({} as any);
        return null;
      }
      return (
        <EuiFlyoutMain
          {...rest}
          historyKey={historyKey}
          onClose={onClose}
          onActive={onActive}
          as="div"
          ref={ref}
        />
      );
    }

    // session=inherit: auto-join existing session as child
    if (hasActiveSession && effectiveSession === SESSION_INHERIT) {
      return (
        <EuiFlyoutChild
          {...rest}
          historyKey={historyKey}
          onClose={onClose}
          onActive={onActive}
          as="div"
          ref={ref}
        />
      );
    }
  }

  isUnmanagedFlyout.current = true;
  return (
    <EuiFlyoutMenuContext.Provider value={{ onClose }}>
      <EuiFlyoutComponent {...rest} onClose={onClose} as={as} ref={ref} />
    </EuiFlyoutMenuContext.Provider>
  );
});

EuiFlyout.displayName = 'EuiFlyout';
