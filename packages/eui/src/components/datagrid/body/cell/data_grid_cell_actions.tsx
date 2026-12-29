/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, {
  JSXElementConstructor,
  MouseEventHandler,
  Ref,
  useCallback,
  useLayoutEffect,
  useMemo,
  useRef,
} from 'react';
import classNames from 'classnames';

import { useEuiMemoizedStyles } from '../../../../services';
import { EuiI18n } from '../../../i18n';
import { EuiButtonIcon, EuiButtonIconProps } from '../../../button/button_icon';
import {
  EuiButtonEmpty,
  EuiButtonEmptyProps,
} from '../../../button/button_empty';
import { EuiFlexGroup, EuiFlexItem } from '../../../flex';
import { EuiPopoverFooter } from '../../../popover';
import { EuiPortal } from '../../../portal';
import { EuiToolTip } from '../../../tool_tip';

import {
  EuiDataGridColumn,
  EuiDataGridColumnCellAction,
  EuiDataGridColumnCellActionProps,
} from '../../data_grid_types';
import { euiDataGridCellActionsStyles } from './data_grid_cell_actions.styles';

export const EuiDataGridCellActions = ({
  onExpandClick,
  popoverAnchorRef,
  column,
  rowIndex,
  colIndex,
  placement = 'above',
  cellEl,
  isFocused = false,
  isHovered = false,
  isPopoverOpen = false,
  onWrapperRef,
  onMouseEnter,
  onMouseLeave,
}: {
  onExpandClick: () => void;
  popoverAnchorRef: Ref<HTMLDivElement>;
  column?: EuiDataGridColumn;
  rowIndex: number;
  colIndex: number;
  placement?: 'above' | 'below';
  cellEl?: HTMLElement | null;
  isFocused?: boolean;
  isHovered?: boolean;
  isPopoverOpen?: boolean;
  onWrapperRef?: (node: HTMLDivElement | null) => void;
  onMouseEnter?: MouseEventHandler<HTMLDivElement>;
  onMouseLeave?: MouseEventHandler<HTMLDivElement>;
}) => {
  const styles = useEuiMemoizedStyles(euiDataGridCellActionsStyles);
  const isPortaledBelow = placement === 'below' && Boolean(cellEl);
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const updatePositionRef = useRef<(() => void) | null>(null);
  const repositionOnlyRef = useRef<(() => void) | null>(null);

  const setWrapperRef = useCallback(
    (node: HTMLDivElement | null) => {
      wrapperRef.current = node;
      onWrapperRef?.(node);
      if (node && isPortaledBelow) {
        updatePositionRef.current?.();
      }
    },
    [isPortaledBelow, onWrapperRef]
  );

  const isHoveredOnly = isHovered && !isFocused && !isPopoverOpen;
  const isHoveredOnlyRef = useRef(isHoveredOnly);
  const isClosing =
    isPortaledBelow && Boolean(cellEl?.hasAttribute('data-keyboard-closing'));
  const isMarked =
    isPortaledBelow &&
    Boolean(cellEl?.closest('.euiDataGridRow--marked')) &&
    (isFocused || isPopoverOpen);

  useLayoutEffect(() => {
    if (!isPortaledBelow || !cellEl) {
      updatePositionRef.current = null;
      return;
    }

    const gridEl = cellEl.closest('.euiDataGrid') as HTMLElement | null;
    const scrollContainer = (cellEl.closest('.euiDataGrid__virtualized') ??
      cellEl.closest('.euiDataGrid__content')) as HTMLElement | null;
    const headerEl = gridEl?.querySelector(
      '.euiDataGridHeader'
    ) as HTMLElement | null;

    let rafId: number | null = null;
    let disposed = false;
    let stableFrames = 0;
    let prevCellRect: {
      top: number;
      right: number;
      bottom: number;
      left: number;
    } | null = null;
    let positionObserver: IntersectionObserver | undefined;

    const disconnectPositionObserver = () => {
      positionObserver?.disconnect();
      positionObserver = undefined;
    };

    const updatePosition = (): boolean => {
      const wrapper = wrapperRef.current;
      if (!wrapper || disposed) return false;

      const cellRect = cellEl.getBoundingClientRect();
      const containerRect = scrollContainer?.getBoundingClientRect();
      const headerRect = headerEl?.getBoundingClientRect();
      const headerBottom = headerRect?.bottom ?? containerRect?.top ?? 0;

      const cellMoved =
        !prevCellRect ||
        prevCellRect.top !== cellRect.top ||
        prevCellRect.right !== cellRect.right ||
        prevCellRect.bottom !== cellRect.bottom ||
        prevCellRect.left !== cellRect.left;

      prevCellRect = {
        top: cellRect.top,
        right: cellRect.right,
        bottom: cellRect.bottom,
        left: cellRect.left,
      };

      const isVisible =
        cellRect.width > 0 &&
        cellRect.height > 0 &&
        // Hide actions for cells moved fully outside the viewport
        cellRect.bottom > 0 &&
        cellRect.top < window.innerHeight &&
        cellRect.right > 0 &&
        cellRect.left < window.innerWidth &&
        cellRect.bottom > headerBottom &&
        (containerRect ? cellRect.top < containerRect.bottom : true) &&
        (containerRect
          ? cellRect.right > containerRect.left &&
            cellRect.left < containerRect.right
          : true);

      if (!isVisible) {
        if (wrapper.style.visibility !== 'hidden') {
          wrapper.style.visibility = 'hidden';
        }
        if (wrapper.style.pointerEvents !== 'none') {
          wrapper.style.pointerEvents = 'none';
        }
        return cellMoved;
      }

      // Portaled actions inherit direction from the portal location, which can
      // differ from the cell (e.g. `virtualizationOptions.direction`)
      const direction = getComputedStyle(cellEl).direction;
      const isRtl = direction === 'rtl';
      if (wrapper.style.direction !== direction) {
        wrapper.style.direction = direction;
      }

      const desiredMinWidth = isHoveredOnlyRef.current
        ? `${Math.round(cellRect.width * 0.5)}px`
        : '';
      if (wrapper.style.minWidth !== desiredMinWidth) {
        wrapper.style.minWidth = desiredMinWidth;
      }

      const wrapperRect = wrapper.getBoundingClientRect();
      const hasLayout = wrapperRect.width > 0 || wrapperRect.height > 0;
      const cbTop = hasLayout
        ? wrapperRect.top - (parseFloat(wrapper.style.top) || 0)
        : 0;
      const cbLeft = hasLayout
        ? wrapperRect.left - (parseFloat(wrapper.style.left) || 0)
        : 0;

      const unclampedLeft = isRtl
        ? (containerRect
            ? Math.min(cellRect.right, containerRect.right)
            : cellRect.right) - wrapperRect.width
        : containerRect
        ? Math.max(cellRect.left, containerRect.left)
        : cellRect.left;

      const targetLeft = Math.min(
        Math.max(0, unclampedLeft),
        Math.max(0, window.innerWidth - wrapperRect.width)
      );
      const targetTop = Math.min(
        cellRect.bottom,
        Math.max(0, window.innerHeight - wrapperRect.height)
      );

      const nextTop = `${targetTop - cbTop}px`;
      const nextLeft = `${targetLeft - cbLeft}px`;

      if (wrapper.style.visibility !== 'visible') {
        wrapper.style.visibility = 'visible';
      }
      if (wrapper.style.pointerEvents !== '') {
        wrapper.style.pointerEvents = '';
      }
      if (wrapper.style.top !== nextTop) {
        wrapper.style.top = nextTop;
      }
      if (wrapper.style.left !== nextLeft) {
        wrapper.style.left = nextLeft;
      }

      return cellMoved;
    };

    const observePosition = () => {
      if (disposed || typeof window.IntersectionObserver === 'undefined') {
        return;
      }
      disconnectPositionObserver();

      const observerRoot = cellEl.ownerDocument;

      // Probe once against the cell's document viewport to capture true clipped
      // intersectionRect (accounting for intermediate overflow/scroll containers).
      const probe = new window.IntersectionObserver(
        (entries) => {
          if (disposed || positionObserver !== probe || !entries.length) return;
          const entry = entries[entries.length - 1];
          probe.disconnect();

          const rect = entry.boundingClientRect;
          if (
            prevCellRect &&
            (rect.top !== prevCellRect.top ||
              rect.right !== prevCellRect.right ||
              rect.bottom !== prevCellRect.bottom ||
              rect.left !== prevCellRect.left)
          ) {
            scheduleUpdate();
            return;
          }

          const { intersectionRect, intersectionRatio } = entry;
          const rootBounds = entry.rootBounds ?? {
            top: 0,
            left: 0,
            right: document.documentElement.clientWidth || window.innerWidth,
            bottom: document.documentElement.clientHeight || window.innerHeight,
          };

          const options: IntersectionObserverInit =
            intersectionRatio > 0 &&
            intersectionRect.width > 0 &&
            intersectionRect.height > 0
              ? {
                  root: observerRoot,
                  rootMargin: `${-Math.floor(
                    Math.max(0, intersectionRect.top - rootBounds.top)
                  )}px ${-Math.floor(
                    Math.max(0, rootBounds.right - intersectionRect.right)
                  )}px ${-Math.floor(
                    Math.max(0, rootBounds.bottom - intersectionRect.bottom)
                  )}px ${-Math.floor(
                    Math.max(0, intersectionRect.left - rootBounds.left)
                  )}px`,
                  threshold:
                    intersectionRatio >= 1
                      ? 1
                      : Math.max(0, intersectionRatio - 0.0001),
                }
              : { root: observerRoot, threshold: 0 };

          let isInitialCallback = true;
          const watcher = new window.IntersectionObserver((watchEntries) => {
            if (
              disposed ||
              positionObserver !== watcher ||
              !watchEntries.length
            ) {
              return;
            }
            const latestRect =
              watchEntries[watchEntries.length - 1].boundingClientRect;
            if (
              isInitialCallback &&
              latestRect.top === rect.top &&
              latestRect.right === rect.right &&
              latestRect.bottom === rect.bottom &&
              latestRect.left === rect.left
            ) {
              isInitialCallback = false;
              return;
            }
            isInitialCallback = false;
            scheduleUpdate();
          }, options);

          positionObserver = watcher;
          watcher.observe(cellEl);
        },
        { root: observerRoot }
      );

      positionObserver = probe;
      probe.observe(cellEl);
    };

    const trackPosition = () => {
      rafId = null;
      if (disposed) return;
      if (updatePosition()) {
        stableFrames = 0;
        rafId = window.requestAnimationFrame(trackPosition);
        return;
      }

      stableFrames += 1;
      if (stableFrames < 3) {
        rafId = window.requestAnimationFrame(trackPosition);
      } else {
        observePosition();
      }
    };

    const scheduleUpdate = () => {
      if (disposed) return;
      disconnectPositionObserver();
      stableFrames = 0;
      if (rafId == null) {
        rafId = window.requestAnimationFrame(trackPosition);
      }
    };

    const syncNow = () => {
      if (disposed) return;
      if (rafId != null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      stableFrames = 0;
      updatePosition();
      if (wrapperRef.current) {
        observePosition();
      }
    };

    updatePositionRef.current = syncNow;
    repositionOnlyRef.current = updatePosition;
    syncNow();

    window.addEventListener('scroll', scheduleUpdate, {
      capture: true,
      passive: true,
    });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    let resizeObserver: ResizeObserver | undefined;
    if (typeof window.ResizeObserver !== 'undefined') {
      resizeObserver = new window.ResizeObserver(scheduleUpdate);
      resizeObserver.observe(cellEl);
    }

    let mutationObserver: MutationObserver | undefined;
    if (typeof window.MutationObserver !== 'undefined') {
      mutationObserver = new window.MutationObserver(scheduleUpdate);
      mutationObserver.observe(cellEl, {
        attributes: true,
        attributeFilter: ['style'],
      });
      if (cellEl.parentElement) {
        mutationObserver.observe(cellEl.parentElement, {
          attributes: true,
          attributeFilter: ['style'],
        });
      }
    }

    return () => {
      disposed = true;
      updatePositionRef.current = null;
      repositionOnlyRef.current = null;
      if (rafId != null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      window.removeEventListener('scroll', scheduleUpdate, { capture: true });
      window.removeEventListener('resize', scheduleUpdate);
      disconnectPositionObserver();
      resizeObserver?.disconnect();
      mutationObserver?.disconnect();
    };
  }, [isPortaledBelow, cellEl, colIndex, rowIndex]);

  const prevIsHoveredOnlyRef = useRef(isHoveredOnly);
  useLayoutEffect(() => {
    isHoveredOnlyRef.current = isHoveredOnly;
    if (prevIsHoveredOnlyRef.current === isHoveredOnly) return;
    prevIsHoveredOnlyRef.current = isHoveredOnly;
    if (isPortaledBelow) {
      repositionOnlyRef.current?.();
    }
  }, [isPortaledBelow, isHoveredOnly]);

  // Note: The cell expand button/expansion popover is *always* rendered if
  // column.cellActions is present (regardless of column.isExpandable).
  // This is because cell actions are not otherwise accessible to keyboard
  // or screen reader users
  const expandButton = useMemo(
    () => (
      <EuiI18n
        key={'expand'}
        token="euiDataGridCellActions.expandButtonTitle"
        default="Click or hit enter to interact with cell content"
      >
        {(expandButtonTitle: string) => (
          <EuiToolTip
            content={expandButtonTitle}
            disableScreenReaderOutput
            display="flex"
          >
            {/* eslint-disable-next-line @elastic/eui/no-unnamed-interactive-element -- The grid cell exposes this action to keyboard and screen reader users. */}
            <EuiButtonIcon
              aria-hidden
              className="euiDataGridRowCell__actionButtonIcon euiDataGridRowCell__expandCell"
              color="text"
              css={styles.euiDataGridRowCell__actionButtonIcon}
              data-test-subj="euiDataGridCellExpandButton"
              display="empty"
              iconSize="s"
              iconType="maximize"
              onClick={onExpandClick}
            />
          </EuiToolTip>
        )}
      </EuiI18n>
    ),
    [onExpandClick, styles]
  );

  const additionalButtons = useMemo(() => {
    if (!column || !Array.isArray(column?.cellActions)) return [];

    const ButtonComponent = (props: EuiButtonIconProps) => (
      <EuiButtonIcon
        {...props}
        aria-hidden
        css={styles.euiDataGridRowCell__actionButtonIcon}
        className="euiDataGridRowCell__actionButtonIcon"
        // Don't allow consumers to override sizes or colors for cell actions on hover/focus
        size="xs"
        iconSize="s"
        display="empty"
        color="text"
      />
    );

    const [visibleCellActions] = getVisibleCellActions(
      column?.cellActions,
      column?.visibleCellActions
    );
    return visibleCellActions.map(
      (Action: EuiDataGridColumnCellAction, idx: number) => {
        // React is more permissible than the TS types indicate
        const ActionButtonElement =
          Action as JSXElementConstructor<EuiDataGridColumnCellActionProps>;
        return (
          <ActionButtonElement
            key={idx}
            rowIndex={rowIndex}
            colIndex={colIndex}
            columnId={column.id}
            Component={ButtonComponent}
            isExpanded={false}
          />
        );
      }
    );
  }, [column, colIndex, rowIndex, styles]);

  const gridEl = isPortaledBelow
    ? (cellEl?.closest('.euiDataGrid') as HTMLElement | null)
    : null;

  const content = (
    <div
      ref={setWrapperRef}
      css={styles.euiDataGridRowCell__actionsWrapper}
      className={classNames('euiDataGridRowCell__actionsWrapper', {
        'euiDataGridRowCell__actionsWrapper--below': isPortaledBelow,
        'euiDataGridRowCell__actionsWrapper--hoverZone':
          isPortaledBelow && isHoveredOnly,
      })}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <div
        css={styles.euiDataGridRowCell__actions}
        className={classNames('euiDataGridRowCell__actions', {
          'euiDataGridRowCell__actions--below': isPortaledBelow,
          'euiDataGridRowCell__actions--hoverColor':
            isPortaledBelow && isHoveredOnly,
          'euiDataGridRowCell__actions--marked': isPortaledBelow && isMarked,
          'euiDataGridRowCell__actions--showAnimation': isPortaledBelow,
          'euiDataGridRowCell__actions--hoverAnimation':
            isPortaledBelow && isHoveredOnly && !isClosing,
        })}
      >
        {[...additionalButtons, expandButton]}
      </div>
      {/* The cell expansion popover needs a separate div/ref - otherwise the
          extra popover wrappers mess up the absolute positioning and cause
          animation stuttering on the cell actions */}
      {!isPortaledBelow && (
        <div ref={popoverAnchorRef} data-test-subject="cellPopoverAnchor" />
      )}
    </div>
  );

  if (isPortaledBelow) {
    return (
      <>
        <div css={styles.euiDataGridRowCell__popoverAnchor}>
          <div ref={popoverAnchorRef} data-test-subject="cellPopoverAnchor" />
        </div>
        <EuiPortal
          insert={gridEl ? { sibling: gridEl, position: 'after' } : undefined}
        >
          {content}
        </EuiPortal>
      </>
    );
  }

  return content;
};

export const EuiDataGridCellPopoverActions = ({
  rowIndex,
  colIndex,
  column,
}: {
  column?: EuiDataGridColumn;
  colIndex: number;
  rowIndex: number;
}) => {
  const [primaryActions, secondaryActions] = getVisibleCellActions(
    column?.cellActions,
    column?.visibleCellActions
  );

  const renderActions = useCallback(
    (Action: EuiDataGridColumnCellAction, idx: number) => {
      const ActionButtonElement =
        Action as JSXElementConstructor<EuiDataGridColumnCellActionProps>;
      return (
        <EuiFlexItem key={idx}>
          <div>
            <ActionButtonElement
              rowIndex={rowIndex}
              colIndex={colIndex}
              columnId={column!.id}
              Component={(props: EuiButtonEmptyProps) => (
                <EuiButtonEmpty {...props} size="s" />
              )}
              isExpanded={true}
            />
          </div>
        </EuiFlexItem>
      );
    },
    [column, colIndex, rowIndex]
  );

  return (
    <>
      {primaryActions.length > 0 && (
        <EuiPopoverFooter>
          <EuiFlexGroup gutterSize="s" responsive={false} wrap>
            {primaryActions.map(renderActions)}
          </EuiFlexGroup>
        </EuiPopoverFooter>
      )}
      {secondaryActions.length > 0 && (
        <EuiPopoverFooter>
          <EuiFlexGroup
            gutterSize="s"
            direction="column"
            alignItems="flexStart"
          >
            {secondaryActions.map(renderActions)}
          </EuiFlexGroup>
        </EuiPopoverFooter>
      )}
    </>
  );
};

// Util helper to separate primary actions (columns.visibleCellActions, defaults to 2)
// and secondary actions (all remaning actions)
const getVisibleCellActions = (
  cellActions?: EuiDataGridColumnCellAction[],
  visibleCellActions = 2
): [EuiDataGridColumnCellAction[], EuiDataGridColumnCellAction[]] => {
  if (!cellActions) return [[], []];
  if (cellActions.length <= visibleCellActions) return [cellActions, []];

  const primaryCellActions = cellActions.slice(0, visibleCellActions);
  const remainingCellActions = cellActions.slice(visibleCellActions);

  return [primaryCellActions, remainingCellActions];
};
