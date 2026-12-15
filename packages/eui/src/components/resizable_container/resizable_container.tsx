/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, {
  ReactNode,
  ReactElement,
  useEffect,
  useRef,
  useCallback,
  CSSProperties,
  FunctionComponent,
  HTMLAttributes,
  ComponentType,
} from 'react';
import classNames from 'classnames';

import { CommonProps } from '../common';
import { keys, useLatest } from '../../services';
import { useResizeObserver } from '../observer/resize_observer';
import { EuiResizableContainerContextProvider } from './context';
import {
  EuiResizableButtonProps,
  euiResizableButtonWithControls,
} from './resizable_button';
import {
  EuiResizablePanelProps,
  euiResizablePanelWithControls,
  getModeType,
  ToggleCollapseCallback,
} from './resizable_panel';
import { useContainerCallbacks, getPosition } from './helpers';
import {
  EuiResizableButtonMouseEvent,
  EuiResizableButtonKeyEvent,
  EuiResizableContainerState,
  EuiResizableContainerActions,
  KeyMoveDirection,
  ResizeTrigger,
} from './types';

import { euiResizableContainerStyles as styles } from './resizable_container.styles';

/**
 * Lays out resizable panels and the resizer buttons between them, and manages their sizes and collapsing.
 */
export interface EuiResizableContainerProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'children'>,
    CommonProps {
  /**
   * Lays panels out side by side (`horizontal`) or stacked (`vertical`). Resizers then move on the matching axis.
   */
  direction?: 'vertical' | 'horizontal';
  /**
   * Render function that receives the `Panel` and `Resizer` components and an `actions` object with `togglePanel`.
   * Must return the panels and resizers to render; `Panel` and `Resizer` only work inside the container.
   */
  children: (
    Panel: ComponentType<EuiResizablePanelProps>,
    Resizer: ComponentType<EuiResizableButtonProps>,
    actions: Partial<EuiResizableContainerActions>
  ) => ReactNode;
  /**
   * Called when panel sizes change, with an object that maps the IDs of the changed panels to their new sizes in percent.
   */
  onPanelWidthChange?: ({}: { [key: string]: number }) => void;
  /**
   * Called after a user toggles a collapsible panel with its toggle button, with the panel ID and `{ direction }` (`left` or `right`).
   */
  onToggleCollapsed?: ToggleCollapseCallback;
  /**
   * Called when a resize starts, with the trigger: `pointer` for mouse or touch dragging, `key` for arrow keys.
   */
  onResizeStart?: (trigger: ResizeTrigger) => void;
  /**
   * Called when a resize ends, once the pointer is released or the arrow key that started the resize is released or loses focus.
   */
  onResizeEnd?: () => void;
  /**
   * Adds inline styles to the container element.
   */
  style?: CSSProperties;
}

const initialState: EuiResizableContainerState = {
  isDragging: false,
  currentResizerPos: -1,
  prevPanelId: null,
  nextPanelId: null,
  containerSize: 1,
  panels: {},
  resizers: {},
};

/**
 * A container of panels the user can resize by dragging or with the arrow keys, with optional collapsible panels.
 *
 * @example
 * ```tsx
 * <EuiResizableContainer style={{ height: '200px' }}>
 *   {(EuiResizablePanel, EuiResizableButton) => (
 *     <>
 *       <EuiResizablePanel initialSize={50} minSize="30%" tabIndex={0}>
 *         <EuiText>
 *           <p>First panel</p>
 *         </EuiText>
 *       </EuiResizablePanel>
 *
 *       <EuiResizableButton />
 *
 *       <EuiResizablePanel initialSize={50} minSize="30%" tabIndex={0}>
 *         <EuiText>
 *           <p>Second panel</p>
 *         </EuiText>
 *       </EuiResizablePanel>
 *     </>
 *   )}
 * </EuiResizableContainer>
 * ```
 * @see {@link https://eui.elastic.co/docs/components/resizable-container/|EuiResizableContainer documentation}
 * @see {@link https://eui.elastic.co/docs/components/resizable-container.md|EuiResizableContainer documentation as Markdown, for agents}
 */
export const EuiResizableContainer: FunctionComponent<
  EuiResizableContainerProps
> = ({
  direction = 'horizontal',
  children,
  className,
  onPanelWidthChange,
  onToggleCollapsed,
  onResizeStart,
  onResizeEnd,
  ...rest
}) => {
  // Note: It's important to memoize consumer callbacks to prevent our own functions
  // from reinstantiating unnecessarily & causing window event listeners to call stale closures
  const onResizeEndRef = useLatest(onResizeEnd);
  const onResizeStartRef = useLatest(onResizeStart);
  const containerRef = useRef<HTMLDivElement>(null);
  const isHorizontal = direction === 'horizontal';

  const classes = classNames('euiResizableContainer', className);
  const cssStyles = [styles.euiResizableContainer, styles[direction]];

  const [actions, reducerState] = useContainerCallbacks({
    initialState: { ...initialState, isHorizontal },
    containerRef,
    onPanelWidthChange,
  });

  const containerSize = useResizeObserver(
    containerRef.current,
    isHorizontal ? 'width' : 'height'
  );

  const initialize = useCallback(() => {
    actions.initContainer(isHorizontal);
  }, [actions, isHorizontal]);

  useEffect(() => {
    if (containerSize.width > 0 && containerSize.height > 0) {
      initialize();
    }
  }, [initialize, containerSize]);

  const resizeContext = useRef<{
    trigger?: ResizeTrigger;
    keyMoveDirection?: KeyMoveDirection;
  }>({});

  const resizeEnd = useCallback(() => {
    onResizeEndRef.current?.();
    resizeContext.current = {};
  }, [onResizeEndRef]);

  const resizeStart = useCallback(
    (trigger: ResizeTrigger, keyMoveDirection?: KeyMoveDirection) => {
      // If another resize starts while the previous one is still in progress
      // (e.g. user presses opposite arrow to change direction while the first
      // is still held down, or user presses an arrow while dragging with the
      // mouse), we want to signal the end of the previous resize first.
      if (resizeContext.current.trigger) {
        resizeEnd();
      }
      onResizeStartRef.current?.(trigger);
      resizeContext.current = { trigger, keyMoveDirection };
    },
    [onResizeStartRef, resizeEnd]
  );

  const onMouseDown = useCallback(
    (event: EuiResizableButtonMouseEvent) => {
      const currentTarget = event.currentTarget;
      const prevPanel = currentTarget.previousElementSibling;
      const nextPanel = currentTarget.nextElementSibling;
      if (!prevPanel || !nextPanel) return;
      const prevPanelId = prevPanel!.id;
      const nextPanelId = nextPanel!.id;
      const position = getPosition(event, isHorizontal);
      resizeStart('pointer');
      actions.dragStart({ position, prevPanelId, nextPanelId });

      // Window event listeners instead of React events are used to continue
      // detecting movement even if the user's mouse leaves the container

      const onMouseMove = (event: MouseEvent | TouchEvent) => {
        const position = getPosition(event, isHorizontal);
        actions.dragMove({ position, prevPanelId, nextPanelId });
      };

      const onMouseUp = () => {
        if (resizeContext.current.trigger === 'pointer') {
          resizeEnd();
        }
        actions.reset();

        window.removeEventListener('mousemove', onMouseMove);
        window.removeEventListener('mouseup', onMouseUp);
        window.removeEventListener('touchmove', onMouseMove);
        window.removeEventListener('touchend', onMouseUp);
      };
      window.addEventListener('mousemove', onMouseMove);
      window.addEventListener('mouseup', onMouseUp);
      window.addEventListener('touchmove', onMouseMove);
      window.addEventListener('touchend', onMouseUp);
    },
    [actions, isHorizontal, resizeStart, resizeEnd]
  );

  const getKeyMoveDirection = useCallback(
    (key: string) => {
      let direction: KeyMoveDirection | null = null;
      if (
        (isHorizontal && key === keys.ARROW_LEFT) ||
        (!isHorizontal && key === keys.ARROW_UP)
      ) {
        direction = 'backward';
      } else if (
        (isHorizontal && key === keys.ARROW_RIGHT) ||
        (!isHorizontal && key === keys.ARROW_DOWN)
      ) {
        direction = 'forward';
      }
      return direction;
    },
    [isHorizontal]
  );

  const onKeyDown = useCallback(
    (event: EuiResizableButtonKeyEvent) => {
      const { key, currentTarget } = event;
      const direction = getKeyMoveDirection(key);
      const prevPanelId = currentTarget.previousElementSibling!.id;
      const nextPanelId = currentTarget.nextElementSibling!.id;

      if (direction && prevPanelId && nextPanelId) {
        if (!event.repeat) {
          resizeStart('key', direction);
        }
        event.preventDefault();
        actions.keyMove({ direction, prevPanelId, nextPanelId });
      }
    },
    [actions, getKeyMoveDirection, resizeStart]
  );

  const onKeyUp = useCallback(
    ({ key }: EuiResizableButtonKeyEvent) => {
      // We only want to signal the end of a resize if the key that was released
      // is the same as the one that started the resize. This prevents the end
      // of a resize if the user presses one arrow key, then presses the opposite
      // arrow key to change direction, then releases the first arrow key.
      if (
        resizeContext.current.trigger === 'key' &&
        resizeContext.current.keyMoveDirection === getKeyMoveDirection(key)
      ) {
        resizeEnd();
      }
    },
    [getKeyMoveDirection, resizeEnd]
  );

  const onBlur = useCallback(() => {
    if (resizeContext.current.trigger === 'key') {
      resizeEnd();
    }
    actions.resizerBlur();
  }, [actions, resizeEnd]);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const EuiResizableButton = useCallback(
    euiResizableButtonWithControls({
      onKeyDown,
      onKeyUp,
      onMouseDown,
      onTouchStart: onMouseDown,
      onFocus: actions.resizerFocus,
      onBlur,
      isHorizontal,
      registration: {
        register: actions.registerResizer,
        deregister: actions.deregisterResizer,
      },
    }),
    [actions, isHorizontal]
  );

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const EuiResizablePanel = useCallback(
    euiResizablePanelWithControls({
      isHorizontal,
      registration: {
        register: actions.registerPanel,
        deregister: actions.deregisterPanel,
      },
      onToggleCollapsed,
      onToggleCollapsedInternal: actions.togglePanel,
    }),
    [actions, isHorizontal]
  );

  const render = () => {
    const DEFAULT = 'custom';
    const content = children(EuiResizablePanel, EuiResizableButton, {
      togglePanel: actions.togglePanel,
    });
    const modes = React.isValidElement(content)
      ? content.props.children.map(
          (el: ReactElement) => getModeType(el.props.mode) || DEFAULT
        )
      : null;
    if (
      modes &&
      (['collapsible', 'main'].every((i) => modes.includes(i)) ||
        modes.every((i?: string) => i === DEFAULT))
    ) {
      return content;
    } else {
      throw new Error(
        'Both `collapsible` and `main` mode panels are required.'
      );
    }
  };

  return (
    <EuiResizableContainerContextProvider
      registry={{
        panels: reducerState.panels,
        resizers: reducerState.resizers,
      }}
    >
      <div css={cssStyles} className={classes} ref={containerRef} {...rest}>
        {render()}
      </div>
    </EuiResizableContainerContextProvider>
  );
};
