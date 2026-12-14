/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

/* eslint-disable local/i18n */

import React, {
  useEffect,
  useLayoutEffect,
  useRef,
  useMemo,
  useCallback,
  useState,
  forwardRef,
  ComponentPropsWithRef,
  CSSProperties,
  ElementType,
  FunctionComponent,
  MutableRefObject,
  Ref,
  JSX,
} from 'react';
import classnames from 'classnames';

import {
  keys,
  EuiWindowEvent,
  useCombinedRefs,
  EuiBreakpointSize,
  useEuiTheme,
  useEuiMemoizedStyles,
  useGeneratedHtmlId,
  focusTrapPubSub,
} from '../../services';
import { useIsInManagedFlyout, useFlyoutId, useFlyoutManager } from './manager';
import { setFlyoutMaximized, setFlyoutRestoredWidth } from './manager/actions';
import {
  LAYOUT_MODE_SIDE_BY_SIDE,
  LAYOUT_MODE_STACKED,
  LEVEL_MAIN,
  PROPERTY_LEVEL,
} from './manager/const';

import { CommonProps, PropsOfElement } from '../common';
import { EuiFocusTrap, EuiFocusTrapProps } from '../focus_trap';
import type { EuiOverlayMaskProps } from '../overlay_mask';
import type { EuiButtonIconPropsForButton } from '../button';
import { EuiI18n } from '../i18n';
import { useResizeObserver } from '../observer/resize_observer';
import { EuiScreenReaderOnly } from '../accessibility';

import { EuiFlyoutCloseButton } from './_flyout_close_button';
import {
  euiFlyoutStyles,
  composeFlyoutInlineStyles,
  getMaximizedFlyoutStyles,
} from './flyout.styles';
import { usePropsWithComponentDefaults } from '../provider/component_defaults';
import {
  _EuiFlyoutPaddingSize,
  _EuiFlyoutSide,
  _EuiFlyoutType,
  DEFAULT_MENU_DISPLAY_MODE,
  DEFAULT_PADDING_SIZE,
  DEFAULT_PUSH_MIN_BREAKPOINT,
  DEFAULT_SIDE,
  DEFAULT_SIZE,
  DEFAULT_TYPE,
  EuiFlyoutMenuDisplayMode,
  EuiFlyoutSize,
  isEuiFlyoutSizeNamed,
} from './const';
import { useIsPushed } from './hooks';
import { useFlyoutReturnFocus } from './use_flyout_return_focus';
import { EuiFlyoutMenu, EuiFlyoutMenuProps } from './flyout_menu';
import { EuiFlyoutOverlay } from './_flyout_overlay';
import { EuiFlyoutResizeButton } from './_flyout_resize_button';
import { useEuiFlyoutResizable } from './use_flyout_resizable';
import type {
  EuiFlyoutCloseEvent,
  EuiFlyoutCloseMeta,
  EuiFlyoutCloseReason,
} from './types';
import { useEuiFlyoutZIndex } from './use_flyout_z_index';
import { EuiFlyoutParentProvider } from './flyout_parent_context';
import {
  type FlyoutWidthHold,
  getFlyoutPixelWidth,
  getIsManagedChildFlyout,
  getIsManagedFlyoutMaximized,
  resolveFlyoutWidth,
  useEuiFlyoutMaximize,
} from './use_flyout_maximize';
import { useEuiFlyoutMenu } from './use_flyout_menu';

interface _EuiFlyoutComponentProps {
  /**
   * Access the outer flyout content container. This is distinct from
   * `EuiFlyoutBody`'s internal `scrollContainerRef`.
   */
  scrollContainerRef?: Ref<HTMLDivElement>;
  /**
   * A required callback function fired when the flyout is closed.
   *
   * The optional second `meta` argument describes why the flyout closed via
   * `meta.reason` (e.g. `'close-button'`, `'escape'`, `'outside-click'`, and,
   * for managed flyouts, `'navigation-back'` or `'navigation-cascade'`).
   */
  onClose: (event: EuiFlyoutCloseEvent, meta?: EuiFlyoutCloseMeta) => void;
  /**
   * Defines the width of the panel.
   * Pass a predefined size of `s | m | l`, or pass any number/string compatible with the CSS `width` attribute
   * @default m
   */
  size?: EuiFlyoutSize | CSSProperties['width'];
  /**
   * Sets the minimum width in px that a user can resize the flyout to.
   * Only applies when `resizable = true`, where it defaults to `200`.
   * It is not applied as CSS `min-width`.
   *
   * It is ignored or only partly applied when:
   * - The flyout is not `resizable`. The one exception is a `size="fill"`
   *   flyout, where a resizable sibling reads it to decide how much room to
   *   leave.
   *
   * A named `size` applies its own CSS minimum width only until a resizable
   * flyout measures its width on mount. After that, `minWidth` is the only
   * minimum.
   *
   * It wins over the available space. If the container or a sibling flyout
   * leaves less room than `minWidth`, the flyout stays at `minWidth`.
   */
  minWidth?: number;
  /**
   * Sets the max-width of the panel.
   * Set to a number for a custom width in px.
   * Set to a string for a custom width in any CSS unit.
   * Leave it unset to not restrict the width.
   *
   * Boolean values are deprecated. `false` is the same as leaving it unset.
   * For `true`, pass a numeric width, such as `euiTheme.breakpoint.m`.
   *
   * It is ignored or only partly applied when:
   * - The flyout is `resizable` and the value is a string or boolean. Only
   *   the CSS `max-width` applies. The drag limit ignores it, so users can
   *   drag the flyout wider than the CSS allows.
   * - The flyout is maximized.
   * - The flyout is not `resizable`, has a named `size`, and the value is
   *   smaller than that size's CSS minimum width. The minimum wins.
   * - The value is `true` and `size` is not a named size. There is no
   *   built-in cap to keep.
   * @default false
   */
  maxWidth?: boolean | number | string;
  /**
   * Customize the padding around the content of the flyout header, body and footer
   * @default l
   */
  paddingSize?: _EuiFlyoutPaddingSize;
  /**
   * Adds an EuiOverlayMask and wraps in an EuiPortal
   * @default true
   */
  ownFocus?: boolean;
  /**
   * Hides the default close button. You must provide another close button somewhere within the flyout.
   * @default false
   */
  hideCloseButton?: boolean;
  /**
   * Extends EuiButtonIconProps onto the close button
   */
  closeButtonProps?: Partial<EuiButtonIconPropsForButton>;
  /**
   * Position of close button.
   * `inside`: Floating to just inside the flyout, always top right;
   * `outside`: Floating just outside the flyout near the top (side dependent on `side`). Helpful when the close button may cover other interactable content.
   * @default inside
   */
  closeButtonPosition?: 'inside' | 'outside';
  /**
   * Adjustments to the EuiOverlayMask that is added when `ownFocus = true`.
   *
   * @deprecated Prefer the `container` prop to scope flyouts to an
   * application area. `maskProps` is still honored but may be removed
   * in a future major version.
   */
  maskProps?: EuiOverlayMaskProps;
  /**
   * How to display the the flyout in relation to the body content;
   * `push` keeps it visible, pushing the `<body>` content via padding
   * @default overlay
   */
  type?: _EuiFlyoutType;
  /**
   * Forces this interaction on the mask overlay or body content.
   * Defaults depend on `ownFocus` and `type` values
   */
  outsideClickCloses?: boolean;
  /**
   * Which side of the window to attach to.
   * The `left` option should only be used for navigation.
   * @default right
   */
  side?: _EuiFlyoutSide;
  /**
   * Named breakpoint (`xs` through `xl`) for customizing the minimum window width to enable the `push` type.
   * When a `container` is set, the container's width is compared with the breakpoint instead of the window's.
   * @default l
   */
  pushMinBreakpoint?: EuiBreakpointSize;
  /**
   * @deprecated - use `hasAnimation` instead
   * Enables a slide in animation on flyouts
   * @default true for overlay flyouts, `false` for push flyouts
   */
  pushAnimation?: boolean;
  /**
   * Enables a slide in animation on flyouts
   * @default true for overlay flyouts, `false` for push flyouts
   */
  hasAnimation?: boolean;
  style?: CSSProperties;
  /**
   * When the flyout is used as a child in a managed flyout session, setting `true` gives the shaded background style.
   * @default false
   */
  hasChildBackground?: boolean;
  /**
   * Object of props passed to EuiFocusTrap.
   * `shards` specifies an array of elements that will be considered part of the flyout, preventing the flyout from being closed when clicked.
   * `closeOnMouseup` will delay the close callback, allowing time for external toggle buttons to handle close behavior.
   * `returnFocus` defines the return focus behavior and provides the possibility to check the available target element or opt out of the behavior in favor of manually returning focus.
   * It also applies to push flyouts, which return focus on close unless the user has moved focus out of the flyout.
   */
  focusTrapProps?: Pick<
    EuiFocusTrapProps,
    'closeOnMouseup' | 'shards' | 'returnFocus'
  >;
  /**
   * By default, EuiFlyout will consider any fixed `EuiHeader`s that sit alongside or above the EuiFlyout
   * as part of the flyout's focus trap. This prevents focus fighting with interactive elements
   * within fixed headers.
   *
   * Set this to `false` if you need to disable this behavior for a specific reason.
   *
   * @deprecated Prefer `includeSelectorInFocusTrap` when using the
   * `container` prop. `includeFixedHeadersInFocusTrap` is still honored
   * but may be removed in a future major version.
   */
  includeFixedHeadersInFocusTrap?: boolean;

  /**
   * Specify additional css selectors to include in the focus trap.
   */
  includeSelectorInFocusTrap?: string[] | string;

  /**
   * Props for the flyout menu to have one rendered in the flyout.
   * If used, the close button will be automatically hidden, as the flyout menu has its own close button.
   *
   * Use `flyoutMenuDisplayMode` to control whether/when the menu is rendered. See {@link EuiFlyoutMenuDisplayMode}.
   */
  flyoutMenuProps?: EuiFlyoutMenuProps;

  /**
   * Controls the display mode of the flyout menu:
   * - `'auto'`: Render the menu whenever menu props are available and there is navigation content
   * (back button, history, custom actions) or a visible title.
   * - `'always'`: Render the menu whenever menu props are available. This may result in a close-only menu.
   *
   * @default 'auto'
   */
  flyoutMenuDisplayMode?: EuiFlyoutMenuDisplayMode;

  /**
   * Whether the flyout should be resizable.
   *
   * A named `size` (`s`, `m`, `l`) sets the initial width, within its own CSS
   * min and max width. Once mounted, the flyout measures that width and keeps
   * it as an explicit width, so the named size's CSS limits stop applying
   * before the user resizes. Only `minWidth` and a numeric `maxWidth` limit it
   * from then on.
   * @default false
   */
  resizable?: boolean;

  /**
   * Optional callback that fires when the user resizes the flyout.
   * Only applies when `resizable = true`. It is not called for width changes
   * from `size`, the container or a sibling flyout.
   */
  onResize?: (width: number) => void;

  /**
   * Optional reference container element. When not specified or set to
   * `null`, the flyout uses standard viewport-relative `position: fixed`
   * behavior with no additional positioning styles.
   *
   * When a specific element is provided, the flyout is visually constrained
   * to that element's bounds (e.g. does not overlap side navigation,
   * toolbars). The flyout remains mounted in `document.body` with
   * `position: fixed`; the container's bounding rect is read (via
   * `ResizeObserver` and window scroll/resize listeners) to compute inline
   * positioning styles that pin the flyout inside the container. No DOM
   * mutations are applied to the container except push-mode padding.
   *
   * Resize clamping and responsive breakpoints use the container's width
   * when provided, or the viewport width otherwise.
   *
   * Can be set globally via `EuiProvider` component defaults so all
   * flyouts are scoped to the application container by default. Individual
   * flyouts can override with `container={null}` to force viewport mode.
   *
   * A getter function `() => HTMLElement | null` or a CSS selector string
   * (e.g. `'#app-main'`) can also be passed.
   */
  container?: HTMLElement | null | (() => HTMLElement | null) | string;
}

/**
 * Resolves the container prop (element, getter, or selector string) to an
 * HTMLElement, or null if not found / invalid.
 */
const resolveContainer = (
  raw: HTMLElement | string | (() => HTMLElement | null) | null | undefined
): HTMLElement | null => {
  if (raw == null) return null;
  if (typeof raw === 'string') {
    if (typeof document === 'undefined') return null;
    const el = document.querySelector(raw);
    return el instanceof HTMLElement ? el : null;
  }
  if (typeof raw === 'function') return raw();
  if (typeof HTMLElement === 'undefined') return null;
  return raw instanceof HTMLElement ? raw : null;
};

/**
 * Per-target push-flyout offset bookkeeping, shared across every flyout React root (they all
 * render from this one module). Keyed by the element the offset is applied to — a `container` or
 * `document.body` — so flyouts targeting different elements never contend.
 *
 * Instead of a single owner per side, every currently-pushed flyout records its width as a
 * contribution and the applied offset is derived from the set (the widest contribution). Closing,
 * resizing, or backgrounding any one flyout just updates its own entry, so the result no longer
 * depends on open/close order or on cross-root effect ordering. The target's base (pre-flyout)
 * inline padding is captured when the first contribution arrives and restored when the last one
 * leaves. See https://github.com/elastic/eui/issues/9788.
 */
interface EuiPushPaddingContribution {
  width: number;
  /** Managed flyouts also report the offset to their flyout manager. */
  managed: boolean;
}

interface EuiPushPaddingSideState {
  base: string;
  /** Pushed width per flyout id. */
  contributions: Map<string, EuiPushPaddingContribution>;
}

const euiPushPaddingRegistry = new WeakMap<
  HTMLElement,
  Record<'left' | 'right', EuiPushPaddingSideState>
>();

const euiSideStyleKey = (
  side: 'left' | 'right'
): 'paddingInlineStart' | 'paddingInlineEnd' =>
  side === 'left' ? 'paddingInlineStart' : 'paddingInlineEnd';

const euiSideCssVarKey = (side: 'left' | 'right') =>
  side === 'left'
    ? '--euiPushFlyoutOffsetInlineStart'
    : '--euiPushFlyoutOffsetInlineEnd';

const euiGetPushPaddingSideState = (
  target: HTMLElement,
  side: 'left' | 'right'
) => {
  let state = euiPushPaddingRegistry.get(target);
  if (!state) {
    state = {
      left: { base: '', contributions: new Map() },
      right: { base: '', contributions: new Map() },
    };
    euiPushPaddingRegistry.set(target, state);
  }
  return state[side];
};

const euiMaxContribution = (
  contributions: Map<string, EuiPushPaddingContribution>,
  filter: (contribution: EuiPushPaddingContribution) => boolean = () => true
) =>
  Math.max(
    0,
    ...Array.from(contributions.values(), (contribution) =>
      filter(contribution) ? contribution.width : 0
    )
  );

const defaultElement = 'div';

// The share of the container a maximized main flyout keeps for its restored width.
const MAXIMIZED_MAIN_RESTORE_RATIO = 0.1;

type Props<T extends ElementType> = CommonProps & {
  /**
   * Sets the HTML element for `EuiFlyout`
   */
  as?: T;
} & _EuiFlyoutComponentProps &
  Omit<PropsOfElement<T>, keyof _EuiFlyoutComponentProps>;

export type EuiFlyoutComponentProps<T extends ElementType = 'div' | 'nav'> =
  Props<T> & Omit<ComponentPropsWithRef<T>, keyof Props<T>>;

export const EuiFlyoutComponent = forwardRef(
  <T extends ElementType = 'div' | 'nav'>(
    props: EuiFlyoutComponentProps<T>,
    ref:
      | ((instance: HTMLElement | null) => void)
      | MutableRefObject<HTMLElement | null>
      | null
  ) => {
    const {
      className,
      children,
      as,
      hideCloseButton = false,
      flyoutMenuProps: _flyoutMenuProps,
      flyoutMenuDisplayMode = DEFAULT_MENU_DISPLAY_MODE,
      closeButtonProps,
      closeButtonPosition = 'inside',
      onClose,
      ownFocus = true,
      side = DEFAULT_SIDE,
      size: _size = DEFAULT_SIZE,
      paddingSize = DEFAULT_PADDING_SIZE,
      maxWidth = false,
      style,
      hasChildBackground = false,
      maskProps,
      type = DEFAULT_TYPE,
      outsideClickCloses,
      pushMinBreakpoint = DEFAULT_PUSH_MIN_BREAKPOINT,
      pushAnimation: _pushAnimation,
      hasAnimation: _hasAnimation,
      focusTrapProps: _focusTrapProps,
      includeFixedHeadersInFocusTrap = true,
      includeSelectorInFocusTrap,
      'aria-describedby': _ariaDescribedBy,
      'aria-labelledby': _ariaLabelledBy,
      id,
      resizable = false,
      minWidth,
      onResize,
      onAnimationEnd,
      onFocus: _onFocus,
      onBlur: _onBlur,
      scrollContainerRef,
      container: containerProp,
      ...rest
    } = usePropsWithComponentDefaults('EuiFlyout', props);

    const container = resolveContainer(containerProp);

    const hasAnimationDefault = type === 'overlay';
    const hasAnimation = _hasAnimation ?? hasAnimationDefault;

    const Element = as || defaultElement;
    const maskRef = useRef<HTMLDivElement>(null);

    // Ref for the main flyout element to pass to context
    const internalParentFlyoutRef = useRef<HTMLDivElement>(null);

    // Observe the container's dimensions so the resize hook and
    // positioning styles stay aligned with its bounding rect.
    // When no container is provided, these remain inert (null/undefined).
    const containerDimensions = useResizeObserver(container ?? null, 'width');
    const containerReferenceWidth = container
      ? containerDimensions.width || container.clientWidth
      : undefined;

    const isPushed = useIsPushed({
      type,
      pushMinBreakpoint,
      containerWidth: containerReferenceWidth,
    });
    if (
      'container' in props &&
      ('maskProps' in props || 'includeFixedHeadersInFocusTrap' in props) &&
      process.env.NODE_ENV === 'development'
    ) {
      if ('maskProps' in props) {
        console.warn(
          'EuiFlyout: `maskProps` is deprecated. Prefer using the `container` prop to scope flyouts.'
        );
      }
      if ('includeFixedHeadersInFocusTrap' in props) {
        console.warn(
          'EuiFlyout: `includeFixedHeadersInFocusTrap` is deprecated. Prefer `includeSelectorInFocusTrap` when using `container`.'
        );
      }
    }
    // Explicit viewport flyouts (container={null}) default to 'above' so
    // they render above fixed headers. Container-scoped and legacy flyouts
    // (no container prop) default to 'below'.
    const effectiveHeaderZindexLocation =
      maskProps?.headerZindexLocation ??
      (containerProp === null ? 'above' : 'below');

    // Report the container element to the flyout manager for layout calculations.
    useEffect(() => {
      if (!container) return;

      flyoutManagerRef.current?.setContainerElement(container);

      return () => {
        if (flyoutManagerRef.current?.state?.containerElement === container) {
          flyoutManagerRef.current.setContainerElement(null);
        }
      };
    }, [container]);

    // Performance: read context once and derive all manager-dependent values inline.
    const isInManagedContext = useIsInManagedFlyout();
    const flyoutId = useFlyoutId(id);
    const flyoutManager = useFlyoutManager();
    const managerState = flyoutManager?.state;

    const managerSessions = managerState?.sessions;
    const currentSession = managerSessions
      ? managerSessions[managerSessions.length - 1] ?? null
      : null;
    const layoutMode = managerState?.layoutMode ?? LAYOUT_MODE_SIDE_BY_SIDE;
    const isActiveManagedFlyout =
      currentSession?.mainFlyoutId === flyoutId ||
      currentSession?.childFlyoutId === flyoutId;

    // Checked against the sessions because an unmanaged flyout nested in a
    // managed one also sees `isInManagedContext`.
    const isInBackgroundedSession =
      !isActiveManagedFlyout &&
      !!managerSessions?.some(
        (session) =>
          session.mainFlyoutId === flyoutId ||
          session.childFlyoutId === flyoutId
      );

    // Switching between rendering in place (push) and in a portal (overlay)
    // remounts the flyout's content. A flyout in a backgrounded session is
    // off-screen, so it keeps the placement it had while active, and its content
    // keeps its state, such as the open state of a main flyout it opened. Only
    // placement is held: the mask, focus trap and Escape key follow the
    // `isPushed` mode and are off for any backgrounded session.
    const activeIsPushedRef = useRef(isPushed);
    if (!isInBackgroundedSession) {
      activeIsPushedRef.current = isPushed;
    }
    const isRenderedInPlace = isInBackgroundedSession
      ? activeIsPushedRef.current
      : isPushed;
    const isOverlayActive = !isPushed && !isInBackgroundedSession;

    const currentZIndexRef = useRef(managerState?.currentZIndex ?? 0);
    const isChildLevel = getIsManagedChildFlyout(managerState, flyoutId);

    const { flyoutMenuId, flyoutMenuProps, shouldRenderMenu, ariaLabelledBy } =
      useEuiFlyoutMenu({
        flyoutMenuProps: _flyoutMenuProps,
        flyoutMenuDisplayMode,
        ariaLabelledBy: _ariaLabelledBy,
        isChildFlyout: isChildLevel,
      });

    useEffect(() => {
      if (
        process.env.NODE_ENV === 'development' &&
        _flyoutMenuProps &&
        'hideTitle' in _flyoutMenuProps
      ) {
        console.warn(
          'EuiFlyout: `flyoutMenuProps.hideTitle` is deprecated. Use `EuiFlyoutHeader` for visible titles instead.'
        );
      }
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // Use a ref to access the latest flyoutManager without triggering effect re-runs
    const flyoutManagerRef = useRef(flyoutManager);
    useEffect(() => {
      flyoutManagerRef.current = flyoutManager;
    }, [flyoutManager]);

    useEffect(() => {
      // Keep track of unmanaged flyouts to properly calculate z-index
      // values for all flyouts
      if (!isInManagedContext) {
        flyoutManagerRef.current?.addUnmanagedFlyout(flyoutId);

        return () => flyoutManagerRef.current?.closeUnmanagedFlyout(flyoutId);
      }
    }, [isInManagedContext, flyoutId]);

    // Derive flyout identity and sibling info from the session this flyout
    // belongs to. Not the current (top-most) session: a newly opened main
    // renders once before it registers its own session, and a backgrounded
    // main is not in the current session at all. Reading the current session
    // in those cases would treat the other session's main as this flyout's
    // sibling and clamp the resizable width against it.
    const ownSession = useMemo(
      () =>
        managerSessions?.find(
          (session) =>
            session.mainFlyoutId === flyoutId ||
            session.childFlyoutId === flyoutId
        ) ?? null,
      [managerSessions, flyoutId]
    );
    const flyoutIdentity = useMemo(() => {
      if (!flyoutId || !ownSession) {
        return {
          isMainFlyout: false,
          siblingFlyoutId: null as string | null,
          hasValidSession: false,
        };
      }

      const siblingFlyoutId =
        ownSession.mainFlyoutId === flyoutId
          ? ownSession.childFlyoutId
          : ownSession.mainFlyoutId;

      return {
        isMainFlyout: ownSession.mainFlyoutId === flyoutId,
        siblingFlyoutId,
        hasValidSession: true,
      };
    }, [flyoutId, ownSession]);

    // Destructure for easier use
    const { siblingFlyoutId, isMainFlyout } = flyoutIdentity;

    // Derive sibling flyout data from manager state (single read, no extra hooks)
    const siblingFlyout = siblingFlyoutId
      ? managerState?.flyouts.find((f) => f.flyoutId === siblingFlyoutId) ??
        null
      : null;
    const _siblingFlyoutWidth = siblingFlyout?.width;
    const siblingFlyoutWidth =
      layoutMode === LAYOUT_MODE_STACKED ? 0 : _siblingFlyoutWidth;

    // The width a maximized main takes from a `fill` child doesn't count: the
    // child sizes itself against the width the main restores to
    let fillSiblingFlyoutWidth = siblingFlyoutWidth;
    if (siblingFlyout?.maximized && layoutMode !== LAYOUT_MODE_STACKED) {
      fillSiblingFlyoutWidth =
        siblingFlyout.restoredWidth ?? siblingFlyoutWidth;
    }

    // Set during render, once the sibling's width is known
    const maximizedPixelWidthRef = useRef(0);

    // The child clamps against this flyout's stored width, so the flag and the
    // width it paints must change in one store update. Restoring paints the
    // `restoredWidth` the store already holds.
    const setManagedMaximized = useCallback(
      (id: string, maximized: boolean) => {
        let width: number | undefined;
        if (maximized) width = maximizedPixelWidthRef.current;
        flyoutManagerRef.current?.dispatch(
          setFlyoutMaximized(id, maximized, width)
        );
      },
      []
    );

    const { isMaximized, canMaximize, toggleMaximize } = useEuiFlyoutMaximize({
      enabled: !!_flyoutMenuProps?.showMaximizeButton,
      flyoutId,
      isInManagedContext,
      isChildFlyout: isChildLevel,
      maximized: getIsManagedFlyoutMaximized(
        _flyoutMenuProps,
        managerState,
        flyoutId
      ),
      setMaximized: setManagedMaximized,
      onMaximizeChange: _flyoutMenuProps?.onMaximizeChange,
    });

    // Track the container's bounding rect for positioning the flyout.
    const [containerRect, setContainerRect] = useState<DOMRect | null>(null);

    useLayoutEffect(() => {
      if (!container) {
        setContainerRect(null);
        return;
      }
      setContainerRect(container.getBoundingClientRect());
    }, [container, containerDimensions.width]);

    useEffect(() => {
      if (!container) return;

      const updateRect = () => {
        const next = container.getBoundingClientRect();
        setContainerRect((prev) => {
          if (
            prev &&
            prev.top === next.top &&
            prev.left === next.left &&
            prev.width === next.width &&
            prev.height === next.height
          ) {
            return prev;
          }
          return next;
        });
      };

      window.addEventListener('scroll', updateRect, { passive: true });
      window.addEventListener('resize', updateRect, { passive: true });
      return () => {
        window.removeEventListener('scroll', updateRect);
        window.removeEventListener('resize', updateRect);
      };
    }, [container]);
    // Prefer the manager's reference width when available so resize clamp
    // uses the same value as layout mode. When we have a container, cap by
    // its measured width so we never allow resize past the container (e.g. if
    // manager had viewport fallback or timing mismatch).
    const managerRefWidth =
      isInManagedContext &&
      typeof managerState?.referenceWidth === 'number' &&
      managerState.referenceWidth > 0
        ? managerState.referenceWidth
        : undefined;
    const effectiveReferenceWidth =
      containerReferenceWidth != null && containerReferenceWidth > 0
        ? managerRefWidth != null
          ? Math.min(managerRefWidth, containerReferenceWidth)
          : containerReferenceWidth
        : managerRefWidth ?? containerReferenceWidth;

    // The child of a maximized main sits against the container's far edge, so
    // it resizes from the edge it shares with the main
    const isBesideMaximizedMain =
      !!siblingFlyout?.maximized && layoutMode === LAYOUT_MODE_SIDE_BY_SIDE;
    let resizeSide = side;
    if (isBesideMaximizedMain) {
      resizeSide = side === 'left' ? 'right' : 'left';
    }

    // The width the resize clamp leaves for the sibling. Stacked flyouts don't
    // share space. For fill siblings, clamp based on their minWidth rather
    // than their current measured width. Fill siblings dynamically adjust via
    // CSS (`calc(90% - mainWidth)`), so subtracting their current width from
    // the max creates a circular dependency where the main flyout can never
    // grow (max = 90% - (90% - main) = main). Using minWidth breaks this cycle
    // while ensuring the fill sibling never collapses below its configured
    // minimum. A maximized main makes room for its child the same way, but
    // keeps a share of the container: its hidden restore width clamps beside
    // the child, and the resize hook treats a width of 0 as unset.
    let clampSiblingWidth = siblingFlyoutWidth ?? undefined;
    if (layoutMode !== LAYOUT_MODE_STACKED && siblingFlyout?.maximized) {
      clampSiblingWidth = Math.max(
        siblingFlyout.minWidth ?? 0,
        (effectiveReferenceWidth ?? 0) * MAXIMIZED_MAIN_RESTORE_RATIO
      );
    } else if (
      layoutMode !== LAYOUT_MODE_STACKED &&
      siblingFlyout?.size === 'fill'
    ) {
      clampSiblingWidth = siblingFlyout.minWidth;
    }

    const {
      onMouseDown: onMouseDownResizableButton,
      onKeyDown: onKeyDownResizableButton,
      size,
      setFlyoutRef,
    } = useEuiFlyoutResizable({
      enabled: resizable,
      minWidth,
      maxWidth: typeof maxWidth === 'number' ? maxWidth : undefined,
      siblingFlyoutWidth: clampSiblingWidth,
      referenceWidth: effectiveReferenceWidth,
      onResize,
      side: resizeSide,
      size: _size,
      isChildFlyout: flyoutIdentity.hasValidSession && !isMainFlyout,
    });

    // Publish the main flyout's resolved width as a CSS custom property on
    // the document element so that the child (fill) flyout can track it
    // synchronously during drag resize, avoiding the 1-frame lag that
    // results from the async ResizeObserver → manager-state pipeline.
    // Only the active session's main publishes: a backgrounded main keeps its
    // `isMainFlyout` role but must not leave its width behind for the new
    // session's child to read.
    // A maximized main doesn't publish: its dragged width isn't what it paints,
    // so the child falls back to the stored width.
    useLayoutEffect(() => {
      if (!isMainFlyout || !isActiveManagedFlyout || isMaximized) return;

      // Only set when we have a computed percentage (during active resize)
      if (typeof size !== 'string' || !size.endsWith('%')) return;

      const { style } = document.documentElement;
      style.setProperty('--euiFlyoutMainWidth', size);

      return () => {
        // Flyouts in separate React roots can run this cleanup after another
        // main has already published its own width; leave that value alone.
        if (style.getPropertyValue('--euiFlyoutMainWidth') === size) {
          style.removeProperty('--euiFlyoutMainWidth');
        }
      };
    }, [isMainFlyout, isActiveManagedFlyout, isMaximized, size]);

    const isManagedMain = isInManagedContext && !isChildLevel;
    const fullWidth =
      containerRect?.width ??
      effectiveReferenceWidth ??
      document.documentElement.clientWidth;
    const maximizedPixelWidth = Math.max(
      0,
      fullWidth - (siblingFlyoutWidth || 0)
    );
    maximizedPixelWidthRef.current = maximizedPixelWidth;

    const ownFlyout = managerState?.flyouts.find(
      (f) => f.flyoutId === flyoutId
    );
    const storedRestoredWidth = ownFlyout?.restoredWidth;

    // Turning `showMaximizeButton` off restores the flyout, but the store keeps
    // its flag, which layout mode and the child still read
    const isStoreMaximized = !!ownFlyout?.maximized;
    useLayoutEffect(() => {
      if (isManagedMain && isStoreMaximized && !isMaximized) {
        setManagedMaximized(flyoutId, false);
      }
    }, [
      isManagedMain,
      isStoreMaximized,
      isMaximized,
      flyoutId,
      setManagedMaximized,
    ]);

    // The store records the measured width on maximize, since CSS limits such
    // as `maxWidth` or a named size's minimum can't be read back from `size`.
    // A resizable flyout restores to the resize hook's width instead, which
    // keeps clamping while maximized (e.g. beside a child that opens).
    useLayoutEffect(() => {
      if (!isMaximized || !isManagedMain || !resizable) return;
      const restoredWidth = getFlyoutPixelWidth(
        size,
        fullWidth,
        siblingFlyoutWidth || 0
      );
      if (restoredWidth === storedRestoredWidth) return;
      flyoutManagerRef.current?.dispatch(
        setFlyoutRestoredWidth(flyoutId, restoredWidth)
      );
    }, [
      isMaximized,
      isManagedMain,
      resizable,
      size,
      fullWidth,
      siblingFlyoutWidth,
      storedRestoredWidth,
      flyoutId,
    ]);

    /**
     * Setting up the refs on the actual flyout element in order to
     * accommodate for the `isPushed` state by adding padding to the body equal to the width of the element
     */
    const [resizeRef, setResizeRef] = useState<HTMLElement | null>(null);
    const setRef = useCombinedRefs([
      setResizeRef,
      ref,
      internalParentFlyoutRef,
      setFlyoutRef,
    ]);

    // A maximized main paints `container - child` from the child's stored
    // width. The resize observer only reports after paint, so a dragged child
    // would overlap the main, or leave a gap, for a frame.
    const ownStoredWidth = ownFlyout?.width;
    useLayoutEffect(() => {
      if (!isBesideMaximizedMain || !resizeRef) return;
      // Unrounded, matching the resize observer
      const paintedWidth = resizeRef.getBoundingClientRect().width;
      if (paintedWidth && paintedWidth !== ownStoredWidth) {
        flyoutManagerRef.current?.setFlyoutWidth(flyoutId, paintedWidth);
      }
    }, [
      isBesideMaximizedMain,
      resizeRef,
      size,
      containerRect,
      ownStoredWidth,
      flyoutId,
    ]);

    const { width } = useResizeObserver(isPushed ? resizeRef : null, 'width');
    // The measurement taken while maximized is the full container width; it
    // must not become the push offset when the flyout is restored.
    const pushWidthHoldRef = useRef<FlyoutWidthHold>({});

    /**
     * Effect for adding push padding so the flyout has room. Targets the
     * container element when one is provided, otherwise document.body.
     * Uses useLayoutEffect so padding is applied before child render.
     */
    useLayoutEffect(() => {
      const paddingTarget = container ?? document.body;
      const managerSide = side === 'left' ? 'left' : 'right';
      const styleKey = euiSideStyleKey(managerSide);
      const state = euiGetPushPaddingSideState(paddingTarget, managerSide);

      // Write the offset derived from all current contributions: the widest pushed flyout on
      // this target.
      const apply = () => {
        const total = euiMaxContribution(state.contributions);
        const isPushing = state.contributions.size > 0;
        paddingTarget.style[styleKey] = isPushing ? `${total}px` : state.base;
        // Without a `container` the offset is also exposed as a global CSS variable. It is
        // written inline on `<html>` rather than through `EuiProvider`, because every React root
        // has its own provider rendering its own `:root` block and the last one inserted would
        // win regardless of which root's flyouts are still open.
        if (container == null) {
          const cssVar = euiSideCssVarKey(managerSide);
          if (isPushing) {
            document.documentElement.style.setProperty(cssVar, `${total}px`);
          } else {
            document.documentElement.style.removeProperty(cssVar);
          }
        }
        // The manager only learns about managed flyouts, so it must not be told about a standalone
        // flyout's width: nothing would ever reset it once that flyout closes.
        if (isInManagedContext) {
          flyoutManagerRef.current?.setPushPadding(
            managerSide,
            euiMaxContribution(state.contributions, (c) => c.managed)
          );
        }
      };

      const resolved = resolveFlyoutWidth(
        pushWidthHoldRef.current,
        isMaximized,
        width
      );
      pushWidthHoldRef.current = resolved.hold;

      const paddingWidth =
        layoutMode === LAYOUT_MODE_STACKED &&
        isMainFlyout &&
        _siblingFlyoutWidth
          ? _siblingFlyoutWidth
          : resolved.width ?? width;

      // A standalone flyout pushes whenever it is in push mode. A managed flyout only pushes while
      // it is the active session's flyout; a backgrounded push flyout (e.g. under a new overlay
      // session) withdraws its contribution so the page is not left pushed for it.
      const shouldPush =
        isPushed &&
        !isMaximized &&
        (!isInManagedContext || isActiveManagedFlyout);

      if (!shouldPush) {
        return;
      }

      if (state.contributions.size === 0) {
        // First pushed flyout on this side: capture the app's own inline padding to restore later.
        state.base = paddingTarget.style[styleKey];
      }
      state.contributions.set(flyoutId, {
        width: paddingWidth,
        managed: isInManagedContext,
      });
      apply();

      return () => {
        state.contributions.delete(flyoutId);
        apply();
      };
    }, [
      isPushed,
      isMaximized,
      isInManagedContext,
      isActiveManagedFlyout,
      side,
      width,
      layoutMode,
      isMainFlyout,
      _siblingFlyoutWidth,
      container,
      flyoutId,
    ]);

    /**
     * This class doesn't actually do anything by EUI, but is nice to add for consumers (JIC)
     */
    useEffect(() => {
      document.body.classList.add('euiBody--hasFlyout');
      return () => {
        document.body.classList.remove('euiBody--hasFlyout');
      };
    }, []);

    const hasChildFlyout = currentSession?.childFlyoutId != null;
    const isChildFlyout =
      isInManagedContext &&
      hasChildFlyout &&
      currentSession?.childFlyoutId === id;

    const shouldCloseOnEscape = useMemo(() => {
      // Regular flyout - always close on ESC
      if (!isInManagedContext) {
        return true;
      }

      // Managed flyout with no child - close on ESC
      if (!hasChildFlyout) {
        return true;
      }

      // Child flyout - close on ESC
      if (isChildFlyout) {
        return true;
      }

      // Main flyout with child flyout - don't close on ESC
      return false;
    }, [isInManagedContext, hasChildFlyout, isChildFlyout]);

    const handleClose = useCallback(
      (event: EuiFlyoutCloseEvent, reason?: EuiFlyoutCloseReason) => {
        onClose(event, reason ? { reason } : undefined);
      },
      [onClose]
    );

    /**
     * ESC key closes flyout based on flyout hierarchy rules
     */
    const onKeyDown = useCallback(
      (event: KeyboardEvent) => {
        if (
          isOverlayActive &&
          event.key === keys.ESCAPE &&
          shouldCloseOnEscape
        ) {
          event.preventDefault();
          handleClose(event, 'escape');
        }
      },
      [handleClose, isOverlayActive, shouldCloseOnEscape]
    );

    let managedFlyoutIndex = currentZIndexRef.current;
    if (isInManagedContext && currentSession) {
      managedFlyoutIndex = currentSession.zIndex;
    }

    const { flyoutZIndex, maskZIndex } = useEuiFlyoutZIndex({
      headerZindexLocation: effectiveHeaderZindexLocation,
      isPushed,
      managedFlyoutIndex,
      isChildFlyout: isChildFlyout,
    });

    const { euiTheme } = useEuiTheme();

    const maxWidthProp = props.maxWidth;
    useEffect(() => {
      if (process.env.NODE_ENV !== 'development') return;

      if (typeof maxWidthProp === 'boolean') {
        console.warn(
          'EuiFlyout: boolean `maxWidth` is deprecated. Remove `false`. For `true`, pass a numeric width.'
        );
      }
      if (resizable && typeof maxWidthProp === 'string') {
        console.warn(
          'EuiFlyout: a resizable flyout only limits resizing with a numeric `maxWidth`. Pass a number in pixels.'
        );
      }
    }, [maxWidthProp, resizable]);

    /**
     * Inline styles position the flyout inside the reference container's
     * bounding rect (document.body or a specific element) while remaining in
     * document.body with position: fixed.
     */
    const inlineStyles = useMemo(() => {
      const composedStyles = composeFlyoutInlineStyles(
        size,
        layoutMode,
        siblingFlyoutId,
        fillSiblingFlyoutWidth || null,
        maxWidth,
        flyoutZIndex
      );

      // Constrain the flyout to the reference container's bounding rect.
      let containerPositionStyles: React.CSSProperties = {};
      if (containerRect) {
        const containerMaxWidth = containerRect.width * 0.9;
        // Use clientWidth (excludes scrollbar) to match the coordinate
        // system of getBoundingClientRect() and CSS position: fixed.
        const viewportWidth = document.documentElement.clientWidth;
        const containerRightOffset = viewportWidth - containerRect.right;

        // Compute the container-relative width for this flyout.
        //
        // For `position: fixed` elements CSS resolves `%` values against
        // the viewport, not the container. The resize hook outputs
        // percentage strings relative to `_referenceWidth` (the container),
        // so we must convert them to pixel values here.
        //
        // Named sizes use their standard proportions (matching
        // `composeFlyoutSizing`). Percentage strings from the resize hook
        // are parsed and resolved against the container width. Numeric
        // values are used directly.
        const sizePercentMap: Record<string, number> = {
          s: 0.25,
          m: 0.5,
          l: 0.75,
          fill: 0.9,
        };

        let containerRelativeWidth: number | undefined;
        if (typeof size === 'string') {
          const namedPct = sizePercentMap[size];
          if (namedPct !== undefined) {
            containerRelativeWidth = containerRect.width * namedPct;
          } else if (size.endsWith('%')) {
            // Percentage string from the resize hook — the value is
            // relative to `_referenceWidth` (container width). Parse it
            // and resolve against the container to get the correct pixels.
            const pct = parseFloat(size);
            if (!isNaN(pct)) {
              containerRelativeWidth = containerRect.width * (pct / 100);
            }
          }
        } else if (typeof size === 'number') {
          containerRelativeWidth = size;
        }

        // Pixel-based min-widths for named sizes within containers
        const containerMinWidthMap: Record<string, number> = {
          s: Math.round(euiTheme.breakpoint.m * 0.42),
          m: Math.round(euiTheme.breakpoint.m * 0.5),
        };
        const sizeMinWidth =
          typeof size === 'string' ? containerMinWidthMap[size] : undefined;
        const containerMinInlineSize =
          sizeMinWidth !== undefined
            ? Math.min(sizeMinWidth, containerMaxWidth)
            : 0;

        containerPositionStyles = {
          top: containerRect.top,
          height: containerRect.height,
          minInlineSize: containerMinInlineSize,
        };

        if (isChildFlyout) {
          // Child flyouts position themselves relative to the main flyout.
          // In side-by-side mode, `siblingFlyoutWidth` is the main flyout's
          // pixel width; in stacked mode it's 0 (child sits on top).
          const siblingPx = siblingFlyoutWidth || 0;
          if (isBesideMaximizedMain && side === 'left') {
            containerPositionStyles.left = 'auto';
            containerPositionStyles.right = containerRightOffset;
          } else if (isBesideMaximizedMain) {
            containerPositionStyles.left = containerRect.left;
            containerPositionStyles.right = 'auto';
          } else if (side === 'left') {
            containerPositionStyles.left = containerRect.left + siblingPx;
          } else {
            containerPositionStyles.right = containerRightOffset + siblingPx;
          }
          if (containerRelativeWidth !== undefined) {
            // Set `inlineSize` (logical property) so it properly overrides
            // `inlineSize` from composedStyles. We intentionally do NOT set
            // maxInlineSize — the CSS `max-inline-size` from the size class
            // provides the size-specific cap on initial render, and the
            // resize hook's clamp handles it after resize interactions.
            //
            // For fill-size children in side-by-side mode, subtract the
            // main flyout's width so the child takes only the remaining
            // available space. For non-fill children, do NOT subtract —
            // a fill-size main will shrink dynamically to accommodate.
            const fillDeduction =
              size === 'fill' &&
              layoutMode === LAYOUT_MODE_SIDE_BY_SIDE &&
              fillSiblingFlyoutWidth
                ? fillSiblingFlyoutWidth
                : 0;
            containerPositionStyles.inlineSize = Math.min(
              Math.max(0, containerRelativeWidth - fillDeduction),
              containerMaxWidth
            );
          } else {
            containerPositionStyles.maxInlineSize = containerMaxWidth;
          }
        } else {
          // Main/standalone flyouts align to the container's edge.
          if (side === 'left') {
            containerPositionStyles.left = containerRect.left;
          } else {
            containerPositionStyles.right = containerRightOffset;
          }

          if (containerRelativeWidth !== undefined) {
            // For fill-size flyouts in side-by-side mode, subtract the
            // sibling's width so the main shrinks to accommodate the child.
            const siblingPx =
              size === 'fill' &&
              layoutMode === LAYOUT_MODE_SIDE_BY_SIDE &&
              siblingFlyoutWidth
                ? siblingFlyoutWidth
                : 0;
            containerPositionStyles.inlineSize = Math.min(
              Math.max(0, containerRelativeWidth - siblingPx),
              containerMaxWidth
            );
          } else {
            containerPositionStyles.maxInlineSize = containerMaxWidth;
          }
        }
      }

      const maximizedStyles = getMaximizedFlyoutStyles({
        isMaximized,
        containerWidth: containerRect?.width,
        siblingFlyoutWidth,
      });

      return {
        ...style,
        ...composedStyles,
        ...containerPositionStyles,
        ...maximizedStyles,
      };
    }, [
      style,
      size,
      layoutMode,
      siblingFlyoutId,
      siblingFlyoutWidth,
      fillSiblingFlyoutWidth,
      maxWidth,
      flyoutZIndex,
      containerRect,
      side,
      isChildFlyout,
      isMaximized,
      isBesideMaximizedMain,
      euiTheme.breakpoint.m,
    ]);

    const styles = useEuiMemoizedStyles(euiFlyoutStyles);

    const cssStyles = [
      styles.euiFlyout,
      styles.paddingSizes[paddingSize],
      isEuiFlyoutSizeNamed(size) && styles[size],
      maxWidth === false && styles.noMaxWidth,
      // A maximized push flyout stops padding the page and swaps the push
      // border for the overlay shadow. `isPushed` still drives Escape, the
      // focus trap, and the mask.
      isPushed && !isMaximized ? styles.push.push : styles.overlay.overlay,
      isPushed && !isMaximized ? styles.push[side] : styles.overlay[side],
      !hasAnimation && styles.noAnimation,
      styles[side],
    ];

    const classes = classnames(
      'euiFlyout',
      isChildFlyout && hasChildBackground && 'euiFlyout--hasChildBackground',
      isMaximized && 'euiFlyout--maximized',
      className
    );

    // `nav` flyouts, such as a docked `EuiCollapsibleNav`, are already
    // landmarks. A landmark role needs an accessible name.
    const isPushedLandmark =
      isPushed && Element !== 'nav' && !!(ariaLabelledBy || rest['aria-label']);

    const flyoutToggle = useRef<Element | null>(document.activeElement);
    const [focusTrapShards, setFocusTrapShards] = useState<HTMLElement[]>([]);

    const { onFocus, onBlur, trapReturnFocus, onFocusTrapDisabledByClick } =
      useFlyoutReturnFocus({
        isFocusTrapDisabled: !isOverlayActive,
        isInBackgroundedSession,
        isFocusKeptInFlyout: isPushedLandmark,
        returnFocus: _focusTrapProps?.returnFocus,
        triggerRef: flyoutToggle,
        onFocus: _onFocus,
        onBlur: _onBlur,
      });

    const isSideBySideChild =
      isChildFlyout && layoutMode === LAYOUT_MODE_SIDE_BY_SIDE;
    // Side-by-side: main + child form a single modal unit; only main has aria-modal
    // to avoid competing dialog semantics. Stacked children are independent modals.
    const announcesAsModal = useMemo(() => {
      return !isPushed && !isSideBySideChild;
    }, [isPushed, isSideBySideChild]);

    const focusTrapSelectors = useMemo(() => {
      let selectors: string[] = [];

      if (includeSelectorInFocusTrap) {
        selectors = selectors.concat(includeSelectorInFocusTrap);
      }

      if (includeFixedHeadersInFocusTrap) {
        selectors.push('.euiHeader[data-fixed-header]');
      }

      // Include parent in focus trap shards for side-by-side mode (unified navigation).
      // In stacked mode, parent is hidden behind child so shouldn't be navigable.
      if (isSideBySideChild) {
        selectors.push(`[${PROPERTY_LEVEL}="${LEVEL_MAIN}"]`);
      }

      return selectors;
    }, [
      includeSelectorInFocusTrap,
      includeFixedHeadersInFocusTrap,
      isSideBySideChild,
    ]);

    const findShards = useCallback(() => {
      if (focusTrapSelectors.length > 0) {
        const shardsEls = focusTrapSelectors.flatMap((selector) =>
          Array.from(document.querySelectorAll<HTMLElement>(selector))
        );

        setFocusTrapShards(shardsEls);
      } else {
        // Clear existing shards if necessary, e.g. switching to `false`
        setFocusTrapShards((shards) => (shards.length ? [] : shards));
      }
    }, [focusTrapSelectors]);

    useEffect(() => {
      findShards();

      const unsubscribe = focusTrapPubSub.subscribe(findShards);
      return unsubscribe;
    }, [findShards]);

    const isInBackgroundedSessionRef = useRef(isInBackgroundedSession);
    isInBackgroundedSessionRef.current = isInBackgroundedSession;
    const isPushedLandmarkRef = useRef(isPushedLandmark);
    isPushedLandmarkRef.current = isPushedLandmark;
    const isFirstPushFocusRunRef = useRef(true);
    useEffect(() => {
      const isFirstRun = isFirstPushFocusRunRef.current;
      isFirstPushFocusRunRef.current = false;
      if (!isPushed || !isPushedLandmarkRef.current) return;
      if (isInBackgroundedSessionRef.current) return;

      const flyoutEl = internalParentFlyoutRef.current;
      const active = document.activeElement;
      if (!flyoutEl || flyoutEl.contains(active)) return;

      // After a switch from overlay, focus on the page was put there by the
      // user, for example by clicking outside an `ownFocus={false}` flyout.
      const isFocusStranded = !active || active === document.body;
      if (isFirstRun || isFocusStranded) flyoutEl.focus();
    }, [isPushed]);

    /**
     * When a flyout is toggled from within a shard, focus is already inside
     * the trap, so its `autoFocus` doesn't move focus to the flyout. The
     * wrapper is focused here because the trap records its return focus
     * target before calling `onActivation`; focusing it any earlier would make
     * the wrapper that target.
     *
     * Only the first activation of a trap auto-focuses: the trap reactivates
     * when a child flyout closes, and focus belongs on the child's trigger
     * then. A pushed flyout has no active trap, and the trap is remounted when
     * the flyout becomes an overlay again, so that counts as a first activation.
     */
    const hasActivatedFocusTrap = useRef(false);
    if (isPushed) hasActivatedFocusTrap.current = false;
    const onFocusTrapActivation = useCallback(() => {
      if (hasActivatedFocusTrap.current) return;
      hasActivatedFocusTrap.current = true;

      const toggle = flyoutToggle.current;
      if (focusTrapSelectors.some((selector) => toggle?.closest(selector))) {
        internalParentFlyoutRef.current?.focus();
      }
    }, [focusTrapSelectors]);

    const focusTrapProps: EuiFlyoutComponentProps['focusTrapProps'] = useMemo(
      () => ({
        ..._focusTrapProps,
        shards: [...focusTrapShards, ...(_focusTrapProps?.shards || [])],
      }),
      [_focusTrapProps, focusTrapShards]
    );

    /*
     * Provide meaningful screen reader instructions/details
     */
    const hasOverlayMask = ownFocus && isOverlayActive;
    const descriptionId = useGeneratedHtmlId();
    const ariaDescribedBy = classnames(descriptionId, _ariaDescribedBy);

    const screenReaderDescription = useMemo(
      () => (
        <EuiScreenReaderOnly>
          <p id={descriptionId}>
            {hasOverlayMask ? (
              <EuiI18n
                token="euiFlyout.screenReaderModalDialog"
                default="You are in a modal dialog. Press Escape or tap/click outside the dialog on the shadowed overlay to close."
              />
            ) : (
              <EuiI18n
                token="euiFlyout.screenReaderNoOverlayMaskDialog"
                default="You are in a modal dialog. To close the dialog, press Escape."
              />
            )}{' '}
            {focusTrapShards.length > 0 && (
              <EuiI18n
                token="euiFlyout.screenReaderFocusTrapShards"
                default="You can still continue tabbing through other global page landmarks."
              />
            )}
          </p>
        </EuiScreenReaderOnly>
      ),
      [hasOverlayMask, descriptionId, focusTrapShards.length]
    );

    /*
     * Trap focus even when `ownFocus={false}`, otherwise closing
     * the flyout won't return focus to the originating button.
     *
     * Set `clickOutsideDisables={true}` when `ownFocus={false}`
     * to allow non-keyboard users the ability to interact with
     * elements outside the flyout.
     *
     * Set `onClickOutside={onClose}` when `ownFocus` and `type` are the defaults,
     * or if `outsideClickCloses={true}` to close on clicks that target
     * (both mousedown and mouseup) the overlay mask.
     */
    const onClickOutside = useCallback(
      (event: MouseEvent | TouchEvent) => {
        if (!ownFocus) onFocusTrapDisabledByClick();
        // Do not close the flyout for any external click
        if (outsideClickCloses === false) return undefined;
        if (hasOverlayMask) {
          // The overlay mask is present, so only clicks on the mask should close the flyout, regardless of outsideClickCloses
          if (event.target === maskRef.current)
            return handleClose(event, 'outside-click');
        } else {
          // No overlay mask is present, so any outside clicks should close the flyout
          if (outsideClickCloses === true)
            return handleClose(event, 'outside-click');
        }
        // Otherwise if ownFocus is false and outsideClickCloses is undefined, outside clicks should not close the flyout
        return undefined;
      },
      [
        handleClose,
        hasOverlayMask,
        outsideClickCloses,
        ownFocus,
        onFocusTrapDisabledByClick,
      ]
    );

    const maskCombinedRefs = useCombinedRefs([maskProps?.maskRef, maskRef]);

    /**
     * For overlay flyouts in managed contexts, coordinate scroll locking with push flyout state.
     */
    const pushPadding = managerState?.pushPadding ?? { left: 0, right: 0 };
    const hasPushPaddingInManager =
      pushPadding.left > 0 || pushPadding.right > 0;
    const shouldDeferScrollLock =
      !isPushed && isInManagedContext && hasPushPaddingInManager;
    const shouldUseScrollLock = hasOverlayMask && !shouldDeferScrollLock;

    return (
      <EuiFlyoutOverlay
        hasOverlayMask={hasOverlayMask}
        isRenderedInPlace={isRenderedInPlace}
        maskZIndex={maskZIndex}
        headerZindexLocation={effectiveHeaderZindexLocation}
        containerRect={containerRect}
        maskProps={{
          ...maskProps,
          maskRef: maskCombinedRefs,
          hasAnimation,
        }}
      >
        <EuiWindowEvent event="keydown" handler={onKeyDown} />
        <EuiFocusTrap
          disabled={!isOverlayActive}
          scrollLock={shouldUseScrollLock}
          clickOutsideDisables={!ownFocus}
          onClickOutside={onClickOutside}
          onActivation={onFocusTrapActivation}
          {...focusTrapProps}
          returnFocus={trapReturnFocus}
        >
          <Element
            className={classes}
            css={cssStyles}
            style={inlineStyles}
            ref={setRef}
            id={id}
            {...(rest as ComponentPropsWithRef<T>)}
            role={
              announcesAsModal
                ? 'dialog'
                : rest.role ?? (isPushedLandmark ? 'complementary' : undefined)
            }
            aria-modal={announcesAsModal ? true : undefined}
            tabIndex={
              !isPushed
                ? 0
                : rest.tabIndex ?? (isPushedLandmark ? -1 : undefined)
            }
            aria-describedby={!isPushed ? ariaDescribedBy : _ariaDescribedBy}
            aria-labelledby={ariaLabelledBy}
            data-autofocus={!isPushed || undefined}
            onAnimationEnd={onAnimationEnd}
            onFocus={onFocus}
            onBlur={onBlur}
          >
            {!isPushed && screenReaderDescription}
            {shouldRenderMenu ? (
              <EuiFlyoutMenu
                {...flyoutMenuProps}
                titleId={flyoutMenuId}
                isMaximized={isMaximized}
                canMaximize={canMaximize}
                onToggleMaximize={toggleMaximize}
              />
            ) : (
              !hideCloseButton && (
                <EuiFlyoutCloseButton
                  {...closeButtonProps}
                  onClose={(event) => handleClose(event, 'close-button')}
                  closeButtonPosition={closeButtonPosition}
                  side={side}
                />
              )
            )}
            {resizable && !isMaximized && (
              <EuiFlyoutResizeButton
                type={type}
                side={resizeSide}
                ownFocus={ownFocus}
                isPushed={isPushed}
                onMouseDown={onMouseDownResizableButton}
                onTouchStart={onMouseDownResizableButton}
                onKeyDown={onKeyDownResizableButton}
              />
            )}
            <div
              className="euiFlyout__content"
              css={styles.content}
              data-test-subj="euiFlyoutContent"
              ref={scrollContainerRef}
            >
              <EuiFlyoutParentProvider>{children}</EuiFlyoutParentProvider>
            </div>
          </Element>
        </EuiFocusTrap>
      </EuiFlyoutOverlay>
    );
  }
  // React.forwardRef interferes with the inferred element type
  // Casting to ensure correct element prop type checking for `as`
  // e.g., `href` is not on a `div`
) as <T extends ElementType = 'div' | 'nav'>(
  props: EuiFlyoutComponentProps<T>
) => JSX.Element;
// Recast to allow `displayName`
(EuiFlyoutComponent as FunctionComponent).displayName = 'EuiFlyoutComponent';
