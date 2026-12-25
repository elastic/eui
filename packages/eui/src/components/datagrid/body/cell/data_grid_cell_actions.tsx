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
  isHoveredOnlyRef.current = isHoveredOnly;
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

    const updatePosition = () => {
      rafId = null;
      const wrapper = wrapperRef.current;
      if (!wrapper) return;

      const cellRect = cellEl.getBoundingClientRect();
      const containerRect = scrollContainer?.getBoundingClientRect();
      const headerRect = headerEl?.getBoundingClientRect();
      const headerBottom = headerRect?.bottom ?? containerRect?.top ?? 0;

      const isVisible =
        cellRect.width > 0 &&
        cellRect.height > 0 &&
        cellRect.bottom > headerBottom &&
        (containerRect ? cellRect.top < containerRect.bottom : true) &&
        (containerRect
          ? cellRect.right > containerRect.left &&
            cellRect.left < containerRect.right
          : true);

      if (!isVisible) {
        wrapper.style.visibility = 'hidden';
        wrapper.style.pointerEvents = 'none';
        return;
      }

      if (wrapper.style.top === '') wrapper.style.top = '0px';
      if (wrapper.style.left === '') wrapper.style.left = '0px';
      wrapper.style.minWidth = isHoveredOnlyRef.current
        ? `${Math.round(cellRect.width * 0.5)}px`
        : '';

      const wrapperRect = wrapper.getBoundingClientRect();
      const hasLayout = wrapperRect.width > 0 || wrapperRect.height > 0;
      const cbTop = hasLayout
        ? wrapperRect.top - (parseFloat(wrapper.style.top) || 0)
        : 0;
      const cbLeft = hasLayout
        ? wrapperRect.left - (parseFloat(wrapper.style.left) || 0)
        : 0;
      const isRtl = getComputedStyle(cellEl).direction === 'rtl';

      const unclampedLeft = isRtl
        ? (containerRect
            ? Math.min(cellRect.right, containerRect.right)
            : cellRect.right) - wrapperRect.width
        : containerRect
        ? Math.max(cellRect.left, containerRect.left)
        : cellRect.left;

      const maxViewportLeft = Math.max(
        0,
        window.innerWidth - wrapperRect.width
      );
      const targetLeft = Math.min(Math.max(0, unclampedLeft), maxViewportLeft);

      const maxViewportTop = Math.max(
        0,
        window.innerHeight - wrapperRect.height
      );
      const targetTop = Math.min(cellRect.bottom, maxViewportTop);

      wrapper.style.visibility = 'visible';
      wrapper.style.pointerEvents = '';
      wrapper.style.top = `${targetTop - cbTop}px`;
      wrapper.style.left = `${targetLeft - cbLeft}px`;
    };

    const scheduleUpdate = () => {
      if (rafId == null) {
        rafId = window.requestAnimationFrame(updatePosition);
      }
    };

    updatePositionRef.current = updatePosition;
    updatePosition();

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
      updatePositionRef.current = null;
      if (rafId != null) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('scroll', scheduleUpdate, { capture: true });
      window.removeEventListener('resize', scheduleUpdate);
      resizeObserver?.disconnect();
      mutationObserver?.disconnect();
    };
  }, [isPortaledBelow, cellEl, colIndex, rowIndex]);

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
      <div ref={popoverAnchorRef} data-test-subject="cellPopoverAnchor" />
    </div>
  );

  if (isPortaledBelow) {
    return (
      <EuiPortal
        insert={gridEl ? { sibling: gridEl, position: 'after' } : undefined}
      >
        {content}
      </EuiPortal>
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
