/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, {
  Component,
  KeyboardEvent,
  CSSProperties,
  HTMLAttributes,
  ReactNode,
  Ref,
  RefCallback,
  PropsWithChildren,
  ContextType,
} from 'react';
import classNames from 'classnames';
import { focusable, type FocusableElement } from 'tabbable';

import { CommonProps, NoArgCallback } from '../common';
import { FocusTarget, EuiFocusTrap, EuiFocusTrapProps } from '../focus_trap';

import {
  keys,
  getTransitionTimings,
  getWaitDuration,
  performOnFrame,
  htmlIdGenerator,
  focusTrapPubSub,
} from '../../services';
import { setMultipleRefs } from '../../services/hooks/useCombinedRefs';

import { EuiScreenReaderOnly } from '../accessibility';

import { EuiPortal } from '../portal';

import { EuiMutationObserver } from '../observer/mutation_observer';

import {
  findPopoverPosition,
  getElementZIndex,
  EuiPopoverPosition,
} from '../../services/popover';
import {
  createRepositionOnScroll,
  type CreateRepositionOnScrollReturnType,
} from '../../services/popover/reposition_on_scroll';

import { EuiI18n } from '../i18n';
import { EuiOutsideClickDetector } from '../outside_click_detector';
import { EuiPopoverArrow, EuiPopoverArrowPositions } from './popover_arrow';
import { euiPopoverStyles } from './popover.styles';
import { EuiPopoverPanel } from './popover_panel';
import { EuiPopoverPanelProps } from './popover_panel/_popover_panel';
import { EuiButtonResetProvider } from '../button/button_context';
import { EuiPaddingSize } from '../../global_styling';
import { EuiComponentDefaultsContext } from '../provider/component_defaults';

export const popoverAnchorPosition = [
  'upCenter',
  'upLeft',
  'upRight',
  'downCenter',
  'downLeft',
  'downRight',
  'leftCenter',
  'leftUp',
  'leftDown',
  'rightCenter',
  'rightUp',
  'rightDown',
] as const;

export type PopoverAnchorPosition = (typeof popoverAnchorPosition)[number];
type AnchorPosition = 'up' | 'right' | 'down' | 'left';

export interface EuiPopoverProps extends PropsWithChildren, CommonProps {
  /**
   * Side of the button the popover opens on (`up`, `down`, `left`, `right`) followed by its alignment along that side. The popover moves to another side when it does not fit.
   * @default downLeft
   */
  anchorPosition?: PopoverAnchorPosition;
  /**
   * Renders the popover attached to the anchor, without an arrow (`hasArrow` is ignored) and with a smaller gap. Intended for inputs as anchors, e.g. `EuiInputPopover`.
   */
  attachToAnchor?: boolean;
  /**
   * Anchor element the popover is positioned against. Rendered inside the popover's wrapper element.
   */
  button: NonNullable<ReactNode>;
  /**
   * Called when the popover should close, on Escape or a click outside. It should set
   * `isOpen` to `false`. It is not called while the popover is already closed.
   */
  closePopover: NoArgCallback<void>;
  /**
   * Keeps the popover inside this element's bounds. Falls back to the window viewport when unset.
   */
  container?: HTMLElement;
  /**
   * CSS `display` of the wrapper element around the button, e.g. `block` for a full-width anchor.
   */
  display?: CSSProperties['display'];
  /**
   * Props passed to `EuiFocusTrap`. They are applied last, so they override the popover's own focus trap settings, such as `initialFocus`.
   */
  focusTrapProps?: Partial<EuiFocusTrapProps>;
  /**
   * Renders an arrow pointing at the button and widens the gap to it. Ignored when `attachToAnchor` is set.
   * @default false
   */
  hasArrow?: boolean;
  /**
   * Element that gets focus when the popover opens: a DOM node, a selector string passed to `document.querySelector()`, or a function returning a DOM node. Defaults to the popover panel.
   */
  initialFocus?: FocusTarget;
  /**
   * Passed directly to EuiPortal for DOM positioning. Both properties are
   * required if prop is specified
   */
  insert?: {
    sibling: HTMLElement;
    position: 'before' | 'after';
  };
  /**
   * Renders the popover panel when `true`. Control it from state and reset it in `closePopover`.
   */
  isOpen?: boolean;
  /**
   * Traps focus in the popover panel, moves initial focus into it and returns focus to
   * the anchor on close. Also announces dialog instructions to screen readers.
   */
  ownFocus?: boolean;
  /**
   * Custom class added to the EuiPanel containing the popover contents
   */
  panelClassName?: string;
  /**
   * Padding on all sides of the popover panel. `EuiPopoverTitle` and `EuiPopoverFooter` inherit it.
   */
  panelPaddingSize?: EuiPaddingSize;
  /**
   * Inline `style` of the panel. `top`, `left` and `z-index` are overwritten by the calculated position (use `zIndex` instead).
   */
  panelStyle?: CSSProperties;
  /**
   * Props passed to the `EuiPanel` containing the popover contents. `style`, `hasShadow`, `hasBorder` and `color` cannot be set. See `EuiPopoverPanelProps`
   */
  panelProps?: Omit<
    EuiPopoverPanelProps,
    'style' | 'hasShadow' | 'hasBorder' | 'color'
  >;
  /**
   * Ref callback called with the popover panel DOM node, and with `null` when it unmounts
   */
  panelRef?: RefCallback<HTMLElement | null>;
  /**
   * Optional screen reader instructions to announce upon popover open,
   * in addition to EUI's default popover instructions for Escape on close.
   * Useful for popovers that may have additional keyboard capabilities such as
   * arrow navigation.
   */
  popoverScreenReaderText?: string | ReactNode;
  /**
   * Ref to the wrapper element that contains the `button` anchor
   */
  popoverRef?: Ref<HTMLDivElement>;
  /**
   * When `true`, the popover's position is re-calculated when the user
   * scrolls, this supports having fixed-position popover anchors. When nesting
   * an `EuiPopover` in a scrollable container, `repositionOnScroll` should be `true`
   */
  repositionOnScroll?: boolean;
  /**
   * Lets the popover move to the other axis (e.g. from above or below the button to its sides) when it does not fit along the chosen one. Set to `false` to disable, which may leave the popover partly offscreen.
   *
   * @default true
   */
  repositionToCrossAxis?: boolean;
  /**
   * By default, popover content inherits the z-index of the anchor
   * component; pass `zIndex` to override
   */
  zIndex?: number;
  /**
   * Distance in pixels between the anchor and the popover
   * @default 4 (0 when `hasArrow=true`)
   */
  offset?: number;
  /**
   * Minimum distance between the popover and the bounding container;
   * Pass an array of 4 values to adjust each side differently: `[top, right, bottom, left]`
   * @default 16
   */
  buffer?: number | [number, number, number, number];
  /**
   * Element to pass as the child element of the arrow;
   * Use case is typically limited to an accompanying `EuiBeacon`
   */
  arrowChildren?: ReactNode;
  /**
   * Provide a name to the popover panel
   */
  'aria-label'?: string;
  /**
   * Alternative option to `aria-label` that takes an `id`.
   * Usually takes the `id` of the popover title
   */
  'aria-labelledby'?: string;
  /**
   * Called with the resolved position of the popover relative to the anchor (`top`,
   * `right`, `bottom` or `left`) each time the popover is positioned
   */
  onPositionChange?: (position: EuiPopoverPosition) => void;
}

const anchorPositionToPopoverPositionMap: {
  [position in AnchorPosition]: EuiPopoverPosition;
} = {
  up: 'top',
  right: 'right',
  down: 'bottom',
  left: 'left',
};

export function getPopoverPositionFromAnchorPosition(
  anchorPosition: PopoverAnchorPosition
) {
  // maps the anchor position to the matching popover position
  // e.g. "upLeft" -> "top", "downRight" -> "bottom"

  // extract the first positional word from anchorPosition:
  // starts at the beginning (" ^ ") of anchorPosition and
  // captures all of the characters (" (.*?) ") until the
  // first capital letter (" [A-Z] ") is encountered
  const [, primaryPosition] = anchorPosition.match(/^(.*?)[A-Z]/)!;
  return anchorPositionToPopoverPositionMap[primaryPosition as AnchorPosition];
}

export function getPopoverAlignFromAnchorPosition(
  anchorPosition: PopoverAnchorPosition
) {
  // maps the gravity to the matching popover position
  // e.g. "upLeft" -> "left", "rightDown" -> "bottom"

  // extract the second positional word from anchorPosition:
  // starts a capture group at the first capital letter
  // and includes everything after it
  const [, align] = anchorPosition.match(/([A-Z].*)/)!;

  // this performs two tasks:
  // 1. normalizes the align position by lowercasing it
  // 2. `center` doesn't exist in the lookup map which converts it to `undefined` meaning no align
  return anchorPositionToPopoverPositionMap[
    align.toLowerCase() as AnchorPosition
  ];
}

const DEFAULT_POPOVER_STYLES = {
  top: 50,
  left: 50,
};

const returnFocusConfig = { preventScroll: true };
const closingTransitionTime = 250; // TODO: DRY out var when converting to CSS-in-JS

export type Props = EuiPopoverProps & HTMLAttributes<HTMLDivElement>;

interface State {
  prevProps: {
    isOpen?: boolean;
  };
  suppressingPopover?: boolean;
  isClosing: boolean;
  isOpening: boolean;
  popoverStyles: CSSProperties;
  arrowStyles?: CSSProperties;
  arrowPosition: EuiPopoverArrowPositions | null;
  openPosition: any; // What should this be?
  isOpenStable: boolean;
}

type PropsWithDefaults = Props & {
  anchorPosition: PopoverAnchorPosition;
  hasArrow: boolean;
  isOpen: boolean;
  ownFocus: boolean;
  panelPaddingSize: EuiPaddingSize;
};

/**
 * Shows content in a floating panel anchored to a button, e.g. for menus and small forms.
 *
 * @example
 * ```tsx
 * const [isOpen, setIsOpen] = useState(false);
 *
 * <EuiPopover
 *   aria-label="Example popover"
 *   button={<EuiButton onClick={() => setIsOpen(!isOpen)}>Open</EuiButton>}
 *   closePopover={() => setIsOpen(false)}
 *   isOpen={isOpen}
 * >
 *   <EuiPopoverTitle>Popover title</EuiPopoverTitle>
 *   <EuiText style={{ width: 240 }}>
 *     <p>Popover content</p>
 *   </EuiText>
 * </EuiPopover>
 * ```
 * @see {@link https://eui.elastic.co/docs/components/popover/|EuiPopover documentation}
 * @see {@link https://eui.elastic.co/docs/components/popover.md|EuiPopover documentation as Markdown, for agents}
 */
export class EuiPopover extends Component<Props, State> {
  static contextType = EuiComponentDefaultsContext;
  declare context: ContextType<typeof EuiComponentDefaultsContext>;
  private repositionOnScroll: CreateRepositionOnScrollReturnType;

  static defaultProps: Partial<PropsWithDefaults> = {
    isOpen: false,
    ownFocus: true,
    repositionToCrossAxis: true,
    anchorPosition: 'downLeft',
    panelPaddingSize: 'm',
    hasArrow: false,
    display: 'inline-block',
  };

  static getDerivedStateFromProps(
    nextProps: Props,
    prevState: State
  ): Partial<State> | null {
    if (prevState.prevProps.isOpen && !nextProps.isOpen) {
      return {
        prevProps: {
          isOpen: nextProps.isOpen,
        },
        isClosing: true,
        isOpening: false,
      };
    }

    if (prevState.prevProps.isOpen !== nextProps.isOpen) {
      return {
        prevProps: {
          isOpen: nextProps.isOpen,
        },
      };
    }

    return null;
  }

  private repositionTimeout: number | undefined;
  private strandedFocusTimeout: number | undefined;
  private closingTransitionTimeout: number | undefined;
  private closingTransitionAnimationFrame: number | undefined;
  private button: HTMLElement | null = null;
  private panel: HTMLElement | null = null;
  private idGenerator = htmlIdGenerator('euiPopover');
  private panelId: string = this.idGenerator('panelId');
  private descriptionId: string = this.idGenerator('descriptionId');

  constructor(props: Props) {
    super(props);

    this.state = {
      prevProps: {
        isOpen: props.isOpen,
      },
      suppressingPopover: props.isOpen, // only suppress if created with isOpen=true
      isClosing: false,
      isOpening: false,
      popoverStyles: DEFAULT_POPOVER_STYLES,
      arrowStyles: {},
      arrowPosition: null,
      openPosition: null, // once a stable position has been found, keep the contents on that side
      isOpenStable: false, // wait for any initial opening transitions to finish before marking as stable
    };

    this.repositionOnScroll = createRepositionOnScroll(() => ({
      repositionOnScroll: this.props.repositionOnScroll,
      componentDefaults: this.context.EuiPopover,
      repositionFn: this.positionPopoverFixed,
    }));
  }

  closePopover = () => {
    if (this.props.isOpen) {
      this.props.closePopover();
    }
  };

  onEscapeKey = (event: Event) => {
    if (this.props.isOpen) {
      event.preventDefault();
      event.stopPropagation();
      this.closePopover();
      this.handleStrandedFocus();
    }
  };

  getFocusableToggleButton = () => {
    if (this.button) {
      try {
        const focusableItems = focusable(this.button);
        if (focusableItems.length) {
          return focusableItems[0];
        }
      } catch {
        // tabbable's focusable() can throw in environments that don't
        // fully support CSS selector parsing (e.g. jsdom with :has())
      }
    }
  };

  handleStrandedFocus = () => {
    this.strandedFocusTimeout = window.setTimeout(() => {
      // If `returnFocus` failed and focus was stranded,
      // attempt to manually restore focus to the toggle button.
      // The stranded focus is either in most cases on body but
      // it will be on the panel instead on mount when isOpen=true
      if (
        document.activeElement === document.body ||
        this.panel?.contains(document.activeElement) // if focus is on OR within this.panel
      ) {
        const toggleButton = this.getFocusableToggleButton();

        if (toggleButton) {
          toggleButton.focus(returnFocusConfig);
        }
      }
    }, closingTransitionTime);
  };

  onKeyDown = (event: KeyboardEvent) => {
    if (event.key === keys.ESCAPE) {
      this.onEscapeKey(event as unknown as Event);
    }
  };

  onClickOutside = (event: Event) => {
    // only close the popover if the event source isn't the anchor button
    // otherwise, it is up to the anchor to toggle the popover's open status
    if (this.button && this.button.contains(event.target as Node) === false) {
      this.closePopover();
    }
  };

  onOpenPopover = () => {
    clearTimeout(this.strandedFocusTimeout);
    clearTimeout(this.closingTransitionTimeout);
    if (this.closingTransitionAnimationFrame) {
      cancelAnimationFrame(this.closingTransitionAnimationFrame);
    }
    // We need to set this state a beat after the render takes place, so that the CSS
    // transition can take effect.
    this.closingTransitionAnimationFrame = window.requestAnimationFrame(() => {
      this.setState({
        isOpening: true,
        isClosing: false,
      });
    });

    // for each child element of `this.panel`, find any transition duration we should wait for before stabilizing
    const { durationMatch, delayMatch } = Array.prototype.slice
      .call(this.panel ? [this.panel, ...Array.from(this.panel.children)] : [])
      .reduce(
        ({ durationMatch, delayMatch }, element) => {
          const transitionTimings = getTransitionTimings(element);

          return {
            durationMatch: Math.max(
              durationMatch,
              transitionTimings.durationMatch
            ),
            delayMatch: Math.max(delayMatch, transitionTimings.delayMatch),
          };
        },
        { durationMatch: 0, delayMatch: 0 }
      );

    clearTimeout(this.repositionTimeout);
    this.repositionTimeout = window.setTimeout(() => {
      this.setState({ isOpenStable: true }, () => {
        this.positionPopoverFixed();
        focusTrapPubSub.publish();
      });
    }, durationMatch + delayMatch);
  };

  /**
   * Updates ARIA attributes on the popover trigger button
   * Only applies ARIA when the trigger is button-like (semantic <button> or role="button").
   * Avoids adding incorrect ARIA on inputs or other non-button elements.
   */
  private updateTriggerButtonAriaAttributes = (
    toggleButton: FocusableElement | undefined,
    isOpen: boolean
  ) => {
    if (!toggleButton) return;

    const tag = toggleButton.tagName?.toLowerCase();
    const role = toggleButton.getAttribute('role')?.toLowerCase();
    const isButtonLike = tag === 'button' || role === 'button';
    if (!isButtonLike) return;

    toggleButton.setAttribute('aria-expanded', isOpen ? 'true' : 'false');

    if (isOpen) {
      toggleButton.setAttribute('aria-controls', this.panelId);
    } else {
      toggleButton.removeAttribute('aria-controls');
    }
  };

  componentDidMount() {
    if (this.state.suppressingPopover) {
      // component was created with isOpen=true; now that it's mounted
      // stop suppressing and start opening
      this.setState({ suppressingPopover: false, isOpening: true }, () => {
        this.onOpenPopover();
      });
    }

    this.updateTriggerButtonAriaAttributes(
      this.getFocusableToggleButton(),
      this.props.isOpen ?? false
    );

    this.repositionOnScroll.subscribe();
  }

  componentDidUpdate(prevProps: Props) {
    // The popover is being opened.
    if (!prevProps.isOpen && this.props.isOpen) {
      this.onOpenPopover();
    }

    // Update ARIA attributes on the toggle when open state changes
    if (prevProps.isOpen !== this.props.isOpen) {
      this.updateTriggerButtonAriaAttributes(
        this.getFocusableToggleButton(),
        this.props.isOpen ?? false
      );
    }

    // ensure recalculation of panel position on prop updates
    if (
      this.props.isOpen &&
      (prevProps.anchorPosition !== this.props.anchorPosition ||
        prevProps.buffer !== this.props.buffer ||
        prevProps.offset !== this.props.offset ||
        prevProps.panelPaddingSize !== this.props.panelPaddingSize)
    ) {
      this.positionPopoverFluid();
    }

    // update scroll listener
    this.repositionOnScroll.update();

    // The popover is being closed.
    if (prevProps.isOpen && !this.props.isOpen) {
      // If the user has just closed the popover, queue up the removal of the content after the
      // transition is complete.
      this.closingTransitionTimeout = window.setTimeout(() => {
        this.setState({
          isClosing: false,
        });
        focusTrapPubSub.publish();
      }, closingTransitionTime);
    }
  }

  componentWillUnmount() {
    this.repositionOnScroll.cleanup();
    clearTimeout(this.repositionTimeout);
    clearTimeout(this.strandedFocusTimeout);
    clearTimeout(this.closingTransitionTimeout);
    cancelAnimationFrame(this.closingTransitionAnimationFrame!);
    focusTrapPubSub.publish();
  }

  onMutation = (records: MutationRecord[]) => {
    const waitDuration = getWaitDuration(records);
    this.positionPopoverFixed();

    performOnFrame(waitDuration, this.positionPopoverFixed);
  };

  positionPopover = (allowEnforcePosition: boolean) => {
    if (this.button == null || this.panel == null) return;

    const { anchorPosition, offset: _offset } = this.props as PropsWithDefaults;
    const offset = _offset != null ? _offset : this.props.hasArrow ? 0 : 4;

    let position = getPopoverPositionFromAnchorPosition(anchorPosition);
    let forcePosition = undefined;
    if (
      allowEnforcePosition &&
      this.state.isOpenStable &&
      this.state.openPosition != null
    ) {
      position = this.state.openPosition;
      forcePosition = true;
    }

    const {
      top,
      left,
      position: foundPosition,
      arrow,
    } = findPopoverPosition({
      container: this.props.container,
      position,
      forcePosition,
      align: getPopoverAlignFromAnchorPosition(anchorPosition),
      anchor: this.button,
      popover: this.panel,
      offset: this.props.attachToAnchor
        ? offset
        : this.props.hasArrow
        ? 16 + offset
        : 8 + offset,
      arrowConfig: this.props.hasArrow
        ? { arrowWidth: 16, arrowBuffer: 10, borderRadius: 12 }
        : { arrowWidth: 0, arrowBuffer: 0 },
      returnBoundingBox: this.props.attachToAnchor,
      allowCrossAxis: this.props.repositionToCrossAxis,
      buffer: this.props.buffer,
    });

    // the popover's z-index must inherit from the button
    // this keeps a button's popover under a flyout that would cover the button
    // but a popover triggered inside a flyout will appear over that flyout
    const { zIndex: zIndexProp } = this.props;
    const zIndex =
      zIndexProp == null
        ? getElementZIndex(this.button, this.panel) + 2000
        : zIndexProp;

    const popoverStyles = {
      ...this.props.panelStyle,
      top,
      left,
      zIndex,
    };

    const willRenderArrow = !this.props.attachToAnchor && this.props.hasArrow;
    const arrowStyles = willRenderArrow ? arrow : undefined;
    const arrowPosition: EuiPopoverPosition = foundPosition;

    this.props.onPositionChange && this.props.onPositionChange(arrowPosition);

    this.setState({
      popoverStyles,
      arrowStyles,
      arrowPosition,
      openPosition: foundPosition,
    });
  };

  positionPopoverFixed = () => {
    this.positionPopover(true);
  };

  positionPopoverFluid = () => {
    this.positionPopover(false);
  };

  panelRef = (node: HTMLElement | null) => {
    this.panel = node;
    this.props.panelRef && this.props.panelRef(node);

    if (node == null) {
      // panel has unmounted, restore the state defaults
      this.setState({
        popoverStyles: DEFAULT_POPOVER_STYLES,
        arrowStyles: {},
        arrowPosition: null,
        openPosition: null,
        isOpenStable: false,
      });
      window.removeEventListener('resize', this.positionPopoverFluid);
    } else {
      // panel is coming into existence
      this.positionPopoverFluid();
      window.addEventListener('resize', this.positionPopoverFluid);
    }
  };

  popoverRef = (node: HTMLDivElement | null) => {
    this.button = node;
    setMultipleRefs([this.props.popoverRef], node);
  };

  render() {
    const {
      anchorPosition,
      button,
      insert,
      isOpen,
      ownFocus,
      children,
      className,
      closePopover,
      panelClassName,
      panelPaddingSize,
      panelProps,
      panelRef,
      panelStyle,
      popoverScreenReaderText,
      popoverRef,
      hasArrow,
      arrowChildren,
      repositionOnScroll,
      repositionToCrossAxis,
      zIndex,
      attachToAnchor,
      display,
      offset,
      onPositionChange,
      buffer,
      'aria-label': ariaLabel,
      'aria-labelledby': ariaLabelledBy,
      'aria-live': ariaLiveProp,
      container,
      focusTrapProps,
      initialFocus: initialFocusProp,
      tabIndex: _tabIndexProp,
      ...rest
    } = this.props;
    const tabIndexProp = panelProps?.tabIndex ?? _tabIndexProp;

    const styles = euiPopoverStyles();
    const popoverStyles = [styles.euiPopover, { display, label: display }];
    const classes = classNames(
      'euiPopover',
      {
        'euiPopover-isOpen': this.state.isOpening,
      },
      className
    );

    const showArrow = hasArrow && !attachToAnchor;

    let panel;

    if (!this.state.suppressingPopover && (isOpen || this.state.isClosing)) {
      let tabIndex = tabIndexProp;
      let initialFocus = initialFocusProp;
      let ariaDescribedby;
      let ariaLive: HTMLAttributes<any>['aria-live'];

      const panelAriaModal = panelProps?.hasOwnProperty('aria-modal')
        ? panelProps['aria-modal']
        : 'true';
      const panelRole = panelProps?.hasOwnProperty('role')
        ? panelProps.role
        : 'dialog';

      if (ownFocus || panelAriaModal !== 'true') {
        tabIndex = tabIndexProp ?? 0;
        ariaLive = 'off';
        if (!initialFocus) {
          initialFocus = () => this.panel!;
        }
      } else {
        ariaLive = ariaLiveProp ?? 'assertive';
      }

      let focusTrapScreenReaderText;
      if (ownFocus || popoverScreenReaderText) {
        ariaDescribedby = this.descriptionId;

        focusTrapScreenReaderText = (
          <EuiScreenReaderOnly>
            <p id={this.descriptionId}>
              {ownFocus && (
                <EuiI18n
                  token="euiPopover.screenReaderAnnouncement"
                  default="You are in a dialog. Press Escape, or tap/click outside the dialog to close."
                />
              )}
              {popoverScreenReaderText}
            </p>
          </EuiScreenReaderOnly>
        );
      }

      const returnFocus = this.state.isOpenStable ? returnFocusConfig : false;

      panel = (
        <EuiPortal {...(insert && { insert })}>
          <EuiFocusTrap
            clickOutsideDisables={true}
            onClickOutside={this.onClickOutside}
            returnFocus={returnFocus} // Ignore temporary state of indecisive focus
            initialFocus={initialFocus}
            onEscapeKey={this.onEscapeKey}
            disabled={
              !ownFocus || !this.state.isOpenStable || this.state.isClosing
            }
            {...focusTrapProps}
          >
            <EuiButtonResetProvider>
              <EuiPopoverPanel
                id={this.panelId}
                {...(panelProps as EuiPopoverPanelProps)}
                panelRef={this.panelRef}
                isOpen={this.state.isOpening}
                position={this.state.arrowPosition}
                isAttached={attachToAnchor}
                className={classNames(panelClassName, panelProps?.className)}
                hasShadow={false}
                hasBorder={false}
                paddingSize={panelPaddingSize}
                tabIndex={tabIndex}
                aria-live={ariaLive}
                role={panelRole}
                aria-label={ariaLabel}
                aria-labelledby={ariaLabelledBy}
                aria-modal={panelAriaModal}
                aria-describedby={ariaDescribedby}
                style={{
                  ...this.state.popoverStyles,
                  // Adding `will-change` to reduce risk of a blurry animation in Chrome 86+
                  willChange: !this.state.isOpenStable
                    ? 'transform, opacity'
                    : undefined,
                }}
              >
                {showArrow && this.state.arrowPosition && (
                  <EuiPopoverArrow
                    position={this.state.arrowPosition}
                    style={this.state.arrowStyles}
                  >
                    {arrowChildren}
                  </EuiPopoverArrow>
                )}
                {focusTrapScreenReaderText}
                <EuiMutationObserver
                  observerOptions={{
                    attributes: true, // element attribute changes
                    childList: true, // added/removed elements
                    characterData: true, // text changes
                    subtree: true, // watch all child elements
                  }}
                  onMutation={this.onMutation}
                >
                  {(mutationRef) => <div ref={mutationRef}>{children}</div>}
                </EuiMutationObserver>
              </EuiPopoverPanel>
            </EuiButtonResetProvider>
          </EuiFocusTrap>
        </EuiPortal>
      );
    }

    // react-focus-on and related do not register outside click detection
    // when disabled, so we still need to conditionally check for that ourselves
    if (ownFocus) {
      return (
        <div
          css={popoverStyles}
          className={classes}
          ref={this.popoverRef}
          {...rest}
        >
          {button instanceof HTMLElement ? null : button}
          {panel}
        </div>
      );
    } else {
      return (
        <EuiOutsideClickDetector onOutsideClick={this.closePopover}>
          <div
            css={popoverStyles}
            className={classes}
            ref={this.popoverRef}
            onKeyDown={this.onKeyDown}
            {...rest}
          >
            {button instanceof HTMLElement ? null : button}
            {panel}
          </div>
        </EuiOutsideClickDetector>
      );
    }
  }
}
