/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import {
  ACTION_ADD,
  ACTION_CLOSE,
  ACTION_CLOSE_ALL,
  ACTION_SET_ACTIVE,
  ACTION_SET_LAYOUT_MODE,
  ACTION_SET_WIDTH,
  ACTION_SET_MAXIMIZED,
  ACTION_SET_RESTORED_WIDTH,
  ACTION_SET_RESIZABLE,
  ACTION_SET_TITLE,
  ACTION_SET_PAGINATION,
  ACTION_SET_ACTIVITY_STAGE,
  ACTION_GO_BACK,
  ACTION_GO_TO_FLYOUT,
  ACTION_SET_PUSH_PADDING,
  ACTION_ADD_UNMANAGED_FLYOUT,
  ACTION_CLOSE_UNMANAGED_FLYOUT,
  ACTION_SET_CONTAINER_ELEMENT,
  ACTION_SET_REFERENCE_WIDTH,
  Action,
} from './actions';
import {
  LAYOUT_MODE_SIDE_BY_SIDE,
  LEVEL_MAIN,
  LEVEL_CHILD,
  STAGE_OPENING,
} from './const';
import {
  EuiFlyoutManagerState,
  FlyoutSession,
  EuiManagedFlyoutState,
} from './types';

/**
 * Default flyout manager state used to initialize the reducer.
 */
export const initialState: EuiFlyoutManagerState = {
  sessions: [],
  flyouts: [],
  layoutMode: LAYOUT_MODE_SIDE_BY_SIDE,
  pushPadding: { left: 0, right: 0 },
  currentZIndex: 0,
  unmanagedFlyouts: [],
};

const addSessionFlyoutsToRemove = (
  session: FlyoutSession,
  flyoutsToRemove: Set<string>
) => {
  flyoutsToRemove.add(session.mainFlyoutId);
  if (session.childFlyoutId) {
    flyoutsToRemove.add(session.childFlyoutId);
  }
  (session.childHistory ?? []).forEach((e) => flyoutsToRemove.add(e.flyoutId));
};

const moveHistoryGroupToTop = (
  sessions: FlyoutSession[],
  historyKey: symbol
): FlyoutSession[] => {
  const groupSessions: FlyoutSession[] = [];
  const otherSessions: FlyoutSession[] = [];

  sessions.forEach((session) => {
    if (session.historyKey === historyKey) {
      groupSessions.push(session);
    } else {
      otherSessions.push(session);
    }
  });

  return [...otherSessions, ...groupSessions];
};

/**
 * Makes the target session current. When it is in the current history group,
 * only the group's newer sessions are removed and the group moves to the top.
 * When it is in another group, every newer session is removed.
 */
const goToMainFlyout = (
  state: EuiFlyoutManagerState,
  flyoutId: string
): EuiFlyoutManagerState => {
  const currentSessionIndex = state.sessions.length - 1;
  const targetSessionIndex = state.sessions.findIndex(
    (session) => session.mainFlyoutId === flyoutId
  );

  if (targetSessionIndex === -1) {
    return state; // Target flyout not found
  }

  const currentSession = state.sessions[currentSessionIndex];
  const targetSession = state.sessions[targetSessionIndex];

  // Group-local navigation: keep other history groups, remove only newer sessions in target's group,
  // then bring that group to the top.
  if (targetSession.historyKey === currentSession.historyKey) {
    const flyoutsToRemove = new Set<string>();
    const sessionsAfterTargetInGroup = state.sessions.filter(
      (session, index) =>
        index > targetSessionIndex &&
        session.historyKey === targetSession.historyKey
    );

    sessionsAfterTargetInGroup.forEach((session) => {
      addSessionFlyoutsToRemove(session, flyoutsToRemove);
    });

    const sessionsWithoutRemoved = state.sessions.filter(
      (session) =>
        !sessionsAfterTargetInGroup.some(
          (removed) => removed.mainFlyoutId === session.mainFlyoutId
        )
    );
    const reorderedSessions = moveHistoryGroupToTop(
      sessionsWithoutRemoved,
      targetSession.historyKey
    );
    const newFlyouts = state.flyouts.filter(
      (f) => !flyoutsToRemove.has(f.flyoutId)
    );

    return { ...state, sessions: reorderedSessions, flyouts: newFlyouts };
  }

  const sessionsToClose = state.sessions.slice(targetSessionIndex + 1);
  const flyoutsToRemove = new Set<string>();
  sessionsToClose.forEach((session) => {
    addSessionFlyoutsToRemove(session, flyoutsToRemove);
  });

  const newFlyouts = state.flyouts.filter(
    (f) => !flyoutsToRemove.has(f.flyoutId)
  );
  const newSessions = state.sessions.slice(0, targetSessionIndex + 1);

  return { ...state, sessions: newSessions, flyouts: newFlyouts };
};

/** Pops the current session to one of its `childHistory` entries. */
const popToChildInCurrentSession = (
  state: EuiFlyoutManagerState,
  flyoutId: string
): EuiFlyoutManagerState => {
  const currentSessionIndex = state.sessions.length - 1;
  const currentSession = state.sessions[currentSessionIndex];
  const childHistory = currentSession.childHistory ?? [];
  const targetIndex = childHistory.findIndex(
    (entry) => entry.flyoutId === flyoutId
  );

  if (targetIndex === -1) {
    return state; // Target child not in history
  }

  const targetEntry = childHistory[targetIndex];
  const newChildHistory = childHistory.slice(0, targetIndex);

  const flyoutsToRemove = new Set<string>();
  if (currentSession.childFlyoutId) {
    flyoutsToRemove.add(currentSession.childFlyoutId);
  }
  childHistory.slice(targetIndex + 1).forEach((e) => {
    flyoutsToRemove.add(e.flyoutId);
  });

  const newFlyouts = state.flyouts.filter(
    (f) => !flyoutsToRemove.has(f.flyoutId)
  );

  const updatedSessions = [...state.sessions];
  updatedSessions[currentSessionIndex] = {
    ...currentSession,
    childHistory: newChildHistory,
    childFlyoutId: targetEntry.flyoutId,
    childTitle: targetEntry.title,
    childIconType: targetEntry.iconType,
  };

  return { ...state, sessions: updatedSessions, flyouts: newFlyouts };
};

/**
 * Goes to a child of any session in the current history group, whether it is
 * that session's current child or one in its `childHistory`. When the child
 * belongs to an earlier session, that session becomes current in the same
 * update.
 */
const goToChildFlyout = (
  state: EuiFlyoutManagerState,
  flyoutId: string
): EuiFlyoutManagerState => {
  const currentSession = state.sessions[state.sessions.length - 1];
  if (!currentSession) {
    return state;
  }

  const owningSession = state.sessions.find(
    (session) =>
      session.historyKey === currentSession.historyKey &&
      (session.childFlyoutId === flyoutId ||
        (session.childHistory ?? []).some(
          (entry) => entry.flyoutId === flyoutId
        ))
  );
  if (!owningSession) {
    return state;
  }

  const navigated =
    owningSession === currentSession
      ? state
      : goToMainFlyout(state, owningSession.mainFlyoutId);

  if (owningSession.childFlyoutId === flyoutId) {
    return navigated;
  }
  return popToChildInCurrentSession(navigated, flyoutId);
};

/**
 * Reducer handling all flyout manager actions and state transitions.
 */
export function flyoutManagerReducer(
  state: EuiFlyoutManagerState = initialState,
  action: Action
): EuiFlyoutManagerState {
  switch (action.type) {
    case ACTION_ADD_UNMANAGED_FLYOUT: {
      if (state.unmanagedFlyouts.includes(action.flyoutId)) {
        return state;
      }

      return {
        ...state,
        // Increment by 2 for each new unmanaged flyout.
        // Unmanaged flyouts render on z-index of `n`, and their overlay mask
        // on `n - 1`.
        currentZIndex: state.currentZIndex + 2,
        unmanagedFlyouts: [...state.unmanagedFlyouts, action.flyoutId],
      };
    }

    case ACTION_CLOSE_UNMANAGED_FLYOUT: {
      const newUnmanagedFlyouts = state.unmanagedFlyouts.filter(
        (flyoutId) => flyoutId !== action.flyoutId
      );

      let newCurrentZIndex = state.currentZIndex;
      if (state.sessions.length === 0 && newUnmanagedFlyouts.length === 0) {
        newCurrentZIndex = 0;
      }

      return {
        ...state,
        unmanagedFlyouts: newUnmanagedFlyouts,
        currentZIndex: newCurrentZIndex,
      };
    }

    // Register a flyout.
    // - Ignore duplicates by `flyoutId`.
    // - For a `main` flyout, start a new session { main, child: null }.
    // - For a `child` flyout, attach it to the most recent session; if no
    //   session exists, do nothing (invalid child without a parent).
    case ACTION_ADD: {
      const {
        flyoutId,
        title,
        level,
        size,
        historyKey,
        iconType,
        minWidth,
        resizable,
      } = action;

      const isDuplicate = state.flyouts.some((f) => f.flyoutId === flyoutId);
      const isIdempotentChild =
        level === LEVEL_CHILD &&
        state.sessions.length > 0 &&
        state.sessions[state.sessions.length - 1].childFlyoutId === flyoutId;

      // Ignore duplicate registrations (except idempotent child re-registration after goBack)
      if (isDuplicate && !isIdempotentChild) {
        return state;
      }

      const newFlyoutState: EuiManagedFlyoutState = {
        level,
        flyoutId,
        size,
        minWidth,
        resizable,
        activityStage: STAGE_OPENING,
      };
      const newFlyouts: EuiManagedFlyoutState[] = isIdempotentChild
        ? state.flyouts
        : [...state.flyouts, newFlyoutState];

      if (level === LEVEL_MAIN) {
        const newSession: FlyoutSession = {
          mainFlyoutId: flyoutId,
          title: title,
          iconType,
          childFlyoutId: null,
          childHistory: [],
          zIndex: state.currentZIndex,
          historyKey: historyKey ?? Symbol(),
        };

        return {
          ...state,
          sessions: [...state.sessions, newSession],
          flyouts: newFlyouts,
          // Increment by 3 for each new flyout session.
          // Managed flyouts render main flyouts on z-index of `n`,
          // child flyouts on `n - 1` and the overlay mask on `n - 2`.
          currentZIndex: state.currentZIndex + 3,
        };
      }

      if (state.sessions.length === 0) {
        return state;
      }

      const updatedSessions = [...state.sessions];
      const currentSessionIndex = updatedSessions.length - 1;
      const currentSession = updatedSessions[currentSessionIndex];
      const childHistory = currentSession.childHistory ?? [];

      // Idempotent re-registration (e.g. after goBack): flyout already in flyouts and session already points to it
      if (state.flyouts.some((f) => f.flyoutId === flyoutId)) {
        if (currentSession.childFlyoutId === flyoutId) {
          updatedSessions[currentSessionIndex] = {
            ...currentSession,
            childTitle: title,
            childIconType: iconType,
            childHistory,
          };
          return { ...state, sessions: updatedSessions };
        }
        return state; // duplicate registration for a different child, ignore
      }

      // Session already has a child: push current child to history, then set new child (do not remove previous from flyouts)
      if (currentSession.childFlyoutId) {
        const historyEntry = {
          flyoutId: currentSession.childFlyoutId,
          title: currentSession.childTitle ?? '',
          iconType: currentSession.childIconType,
        };
        updatedSessions[currentSessionIndex] = {
          ...currentSession,
          childHistory: [...childHistory, historyEntry],
          childFlyoutId: flyoutId,
          childTitle: title,
          childIconType: iconType,
        };
        return { ...state, sessions: updatedSessions, flyouts: newFlyouts };
      }

      // First child in session
      updatedSessions[currentSessionIndex] = {
        ...currentSession,
        childFlyoutId: flyoutId,
        childTitle: title,
        childIconType: iconType,
        childHistory,
      };

      return { ...state, sessions: updatedSessions, flyouts: newFlyouts };
    }

    // Unregister a flyout and update sessions accordingly.
    // - When closing a `main` flyout, drop its entire session and all associated flyouts.
    // - When closing a `child` flyout, find the session that owns it (childFlyoutId or
    //   childHistory) and clear that session's child state so navigation back stays consistent.
    case ACTION_CLOSE: {
      const removedFlyout = state.flyouts.find(
        (f) => f.flyoutId === action.flyoutId
      );

      if (!removedFlyout) {
        return state;
      }

      if (removedFlyout.level === LEVEL_MAIN) {
        // Find the session that contains this main flyout
        const sessionToRemove = state.sessions.find(
          (session) => session.mainFlyoutId === action.flyoutId
        );

        if (sessionToRemove) {
          const sessionToRemoveIndex = state.sessions.indexOf(sessionToRemove);
          const sessionsToRemove = state.sessions.filter(
            (session, index) =>
              session === sessionToRemove ||
              (action.includeNewerSessions &&
                index > sessionToRemoveIndex &&
                session.historyKey === sessionToRemove.historyKey)
          );

          const flyoutsToRemove = new Set<string>();
          sessionsToRemove.forEach((session) => {
            addSessionFlyoutsToRemove(session, flyoutsToRemove);
          });

          const newFlyouts = state.flyouts.filter(
            (f) => !flyoutsToRemove.has(f.flyoutId)
          );

          let newSessions = state.sessions.filter(
            (session) => !sessionsToRemove.includes(session)
          );

          // Removing the current session hands focus to the group's remaining
          // sessions, not to whichever unrelated session sits just below.
          const removesCurrentSession = sessionsToRemove.includes(
            state.sessions[state.sessions.length - 1]
          );
          if (action.includeNewerSessions && removesCurrentSession) {
            newSessions = moveHistoryGroupToTop(
              newSessions,
              sessionToRemove.historyKey
            );
          }

          let newCurrentZIndex = state.currentZIndex;
          if (newSessions.length === 0 && state.unmanagedFlyouts.length === 0) {
            // Reset to initial value if no flyouts remain open to avoid
            // the value going too high during the lifecycle of the app
            newCurrentZIndex = 0;
          }

          return {
            ...state,
            sessions: newSessions,
            flyouts: newFlyouts,
            currentZIndex: newCurrentZIndex,
          };
        }
      }

      // Handle child flyout closing: find the session that owns this child and
      // clear that session's child state (so we stay consistent when navigating back).
      if (state.sessions.length === 0) {
        return {
          ...state,
          flyouts: state.flyouts.filter((f) => f.flyoutId !== action.flyoutId),
        };
      }

      const owningSessionIndex = state.sessions.findIndex(
        (session) =>
          session.childFlyoutId === action.flyoutId ||
          (session.childHistory ?? []).some(
            (entry) => entry.flyoutId === action.flyoutId
          )
      );

      if (owningSessionIndex === -1) {
        // Closed flyout not in any session's child state; just remove the one flyout
        return {
          ...state,
          flyouts: state.flyouts.filter((f) => f.flyoutId !== action.flyoutId),
        };
      }

      const owningSession = state.sessions[owningSessionIndex];
      const childIds = new Set(
        [
          owningSession.childFlyoutId,
          ...(owningSession.childHistory ?? []).map((e) => e.flyoutId),
        ].filter(Boolean) as string[]
      );

      const newFlyouts = state.flyouts.filter((f) => !childIds.has(f.flyoutId));
      const updatedSessions = [...state.sessions];
      updatedSessions[owningSessionIndex] = {
        ...owningSession,
        childFlyoutId: null,
        childTitle: undefined,
        childIconType: undefined,
        childHistory: [],
      };

      return { ...state, sessions: updatedSessions, flyouts: newFlyouts };
    }

    // Unregister all flyouts (within the current history group only).
    case ACTION_CLOSE_ALL: {
      if (state.sessions.length === 0) {
        return state;
      }

      const currentSessionIndex = state.sessions.length - 1;
      const currentSession = state.sessions[currentSessionIndex];
      const currentKey = currentSession.historyKey;

      // Remove all sessions that have the current historyKey (entire group)
      const newSessions = state.sessions.filter(
        (s) => s.historyKey !== currentKey
      );
      const flyoutsToRemove = new Set<string>();
      state.sessions.forEach((session) => {
        if (session.historyKey === currentKey) {
          addSessionFlyoutsToRemove(session, flyoutsToRemove);
        }
      });

      const newFlyouts = state.flyouts.filter(
        (f) => !flyoutsToRemove.has(f.flyoutId)
      );

      let newCurrentZIndex = state.currentZIndex;
      if (newSessions.length === 0 && state.unmanagedFlyouts.length === 0) {
        newCurrentZIndex = 0;
      }

      return {
        ...state,
        sessions: newSessions,
        flyouts: newFlyouts,
        currentZIndex: newCurrentZIndex,
      };
    }

    // Mark the provided flyout ID as the active child for the latest session.
    case ACTION_SET_ACTIVE: {
      // No-op when no session exists.
      if (state.sessions.length === 0) {
        return state;
      }

      const updatedSessions = [...state.sessions];
      const currentSessionIndex = updatedSessions.length - 1;

      updatedSessions[currentSessionIndex] = {
        ...updatedSessions[currentSessionIndex],
        childFlyoutId: action.flyoutId,
      };

      return { ...state, sessions: updatedSessions };
    }

    // Persist a flyout's measured width (px). Used for responsive layout
    // calculations, e.g., deciding stacked vs side-by-side.
    case ACTION_SET_WIDTH: {
      const { flyoutId, width } = action;
      // The resize observer often reports a width already written before paint
      const target = state.flyouts.find((f) => f.flyoutId === flyoutId);
      if (!target || target.width === width) {
        return state;
      }
      const updatedFlyouts = state.flyouts.map((flyout) =>
        flyout.flyoutId === flyoutId ? { ...flyout, width } : flyout
      );
      return { ...state, flyouts: updatedFlyouts };
    }

    // Toggle whether a main flyout paints at the full width of its container.
    // `size` is left alone: changing it would re-register the flyout.
    // A child is never maximized: its main would treat it as a `fill` sibling.
    case ACTION_SET_MAXIMIZED: {
      const { flyoutId, maximized, width, restoredWidth } = action;
      const target = state.flyouts.find((f) => f.flyoutId === flyoutId);
      if (
        !target ||
        target.level === LEVEL_CHILD ||
        !!target.maximized === maximized
      ) {
        return state;
      }

      // The sibling clamps against the stored width, so it must match the
      // flag. Without widths from the caller, fall back to the ones the store
      // already has: the width painted now is the one to restore to, and
      // restoring paints the width recorded while maximized.
      let updatedFlyout: EuiManagedFlyoutState;
      if (maximized) {
        updatedFlyout = {
          ...target,
          maximized,
          width: width ?? target.width,
          restoredWidth: restoredWidth ?? target.width,
        };
      } else {
        updatedFlyout = {
          ...target,
          maximized,
          width: width ?? target.restoredWidth ?? target.width,
          restoredWidth: undefined,
        };
      }
      const updatedFlyouts = state.flyouts.map((flyout) =>
        flyout.flyoutId === flyoutId ? updatedFlyout : flyout
      );
      return { ...state, flyouts: updatedFlyouts };
    }

    // Record the width a maximized flyout restores to. Ignored once restored.
    case ACTION_SET_RESTORED_WIDTH: {
      const { flyoutId, restoredWidth } = action;
      const target = state.flyouts.find((f) => f.flyoutId === flyoutId);
      if (
        !target ||
        !target.maximized ||
        target.restoredWidth === restoredWidth
      ) {
        return state;
      }
      const updatedFlyouts = state.flyouts.map((flyout) =>
        flyout.flyoutId === flyoutId ? { ...flyout, restoredWidth } : flyout
      );
      return { ...state, flyouts: updatedFlyouts };
    }

    // Update whether a flyout is resizable. No-op if unchanged or missing.
    case ACTION_SET_RESIZABLE: {
      const { flyoutId, resizable } = action;
      const target = state.flyouts.find((f) => f.flyoutId === flyoutId);
      if (!target || !!target.resizable === resizable) {
        return state;
      }
      const updatedFlyouts = state.flyouts.map((flyout) =>
        flyout.flyoutId === flyoutId ? { ...flyout, resizable } : flyout
      );
      return { ...state, flyouts: updatedFlyouts };
    }

    // Update the title and icon of a registered flyout in place. A main flyout
    // updates its session; a child updates the session's current child and any
    // matching history entry. No-op if nothing changes.
    case ACTION_SET_TITLE: {
      const { flyoutId, title, iconType } = action;
      let changed = false;

      const updatedSessions = state.sessions.map((session) => {
        let updated = session;

        if (
          session.mainFlyoutId === flyoutId &&
          (session.title !== title || session.iconType !== iconType)
        ) {
          updated = { ...updated, title, iconType };
        }

        if (
          session.childFlyoutId === flyoutId &&
          (session.childTitle !== title || session.childIconType !== iconType)
        ) {
          updated = { ...updated, childTitle: title, childIconType: iconType };
        }

        const history = session.childHistory ?? [];
        const needsHistoryUpdate = history.some(
          (entry) =>
            entry.flyoutId === flyoutId &&
            (entry.title !== title || entry.iconType !== iconType)
        );
        if (needsHistoryUpdate) {
          updated = {
            ...updated,
            childHistory: history.map((entry) =>
              entry.flyoutId === flyoutId
                ? { ...entry, title, iconType }
                : entry
            ),
          };
        }

        if (updated !== session) {
          changed = true;
        }
        return updated;
      });

      return changed ? { ...state, sessions: updatedSessions } : state;
    }

    // Update a flyout's menu pagination. No-op if unchanged or missing.
    case ACTION_SET_PAGINATION: {
      const { flyoutId, pagination } = action;
      const target = state.flyouts.find((f) => f.flyoutId === flyoutId);
      if (!target) {
        return state;
      }
      if (target.pagination === pagination) {
        return state;
      }
      const updatedFlyouts = state.flyouts.map((flyout) =>
        flyout.flyoutId === flyoutId ? { ...flyout, pagination } : flyout
      );
      return { ...state, flyouts: updatedFlyouts };
    }

    // Switch global layout mode for managed flyouts.
    case ACTION_SET_LAYOUT_MODE: {
      return { ...state, layoutMode: action.layoutMode };
    }

    // Update a flyout's activity stage in state
    case ACTION_SET_ACTIVITY_STAGE: {
      const { flyoutId } = action;
      const updatedFlyouts = state.flyouts.map((flyout) =>
        flyout.flyoutId === flyoutId
          ? { ...flyout, activityStage: action.activityStage }
          : flyout
      );
      return { ...state, flyouts: updatedFlyouts };
    }

    // Go back: pop child history when any, else pop current session (only within same historyKey).
    case ACTION_GO_BACK: {
      if (state.sessions.length === 0) {
        return state;
      }

      const currentSessionIndex = state.sessions.length - 1;
      const currentSession = state.sessions[currentSessionIndex];
      const childHistory = currentSession.childHistory ?? [];

      if (childHistory.length > 0) {
        // Pop one child: set current child to the last entry in history, remove the current child flyout
        const popped = childHistory[childHistory.length - 1];
        const newChildHistory = childHistory.slice(0, -1);
        const updatedSessions = [...state.sessions];
        updatedSessions[currentSessionIndex] = {
          ...currentSession,
          childHistory: newChildHistory,
          childFlyoutId: popped.flyoutId,
          childTitle: popped.title,
          childIconType: popped.iconType,
        };
        const newFlyouts = state.flyouts.filter(
          (f) => f.flyoutId !== currentSession.childFlyoutId
        );
        return { ...state, sessions: updatedSessions, flyouts: newFlyouts };
      }

      // No child history: pop current session (main + all its children)
      const flyoutsToRemove = new Set<string>();
      addSessionFlyoutsToRemove(currentSession, flyoutsToRemove);

      const sessionsWithoutCurrent = state.sessions.slice(
        0,
        currentSessionIndex
      );
      const hasRemainingInCurrentGroup = sessionsWithoutCurrent.some(
        (s) => s.historyKey === currentSession.historyKey
      );
      const newSessions = hasRemainingInCurrentGroup
        ? moveHistoryGroupToTop(
            sessionsWithoutCurrent,
            currentSession.historyKey
          )
        : sessionsWithoutCurrent;

      const newFlyouts = state.flyouts.filter(
        (f) => !flyoutsToRemove.has(f.flyoutId)
      );

      return { ...state, sessions: newSessions, flyouts: newFlyouts };
    }

    // Navigate to a specific flyout: a main session, or a child of any session
    // in the current group (its current child or one in its `childHistory`)
    case ACTION_GO_TO_FLYOUT: {
      const { flyoutId, level } = action;

      if (level === LEVEL_CHILD) {
        return goToChildFlyout(state, flyoutId);
      }

      return goToMainFlyout(state, flyoutId);
    }

    // Set push padding offset for a specific side
    case ACTION_SET_PUSH_PADDING: {
      const { side, width } = action;
      return {
        ...state,
        pushPadding: {
          ...(state.pushPadding ?? { left: 0, right: 0 }),
          [side]: width,
        },
      };
    }

    // Store the container element for container-relative layout calculations.
    case ACTION_SET_CONTAINER_ELEMENT: {
      if (state.containerElement === action.element) {
        return state; // No-op if same element
      }
      return { ...state, containerElement: action.element };
    }

    case ACTION_SET_REFERENCE_WIDTH: {
      if (state.referenceWidth === action.width) {
        return state;
      }
      return { ...state, referenceWidth: action.width };
    }

    default:
      return state;
  }
}
