/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, {
  FunctionComponent,
  HTMLAttributes,
  ReactNode,
  useState,
} from 'react';
import classNames from 'classnames';

import { useEuiMemoizedStyles, useGeneratedHtmlId } from '../../services';
import { CommonProps } from '../common';
import { EuiLoadingSpinner } from '../loading';
import type { EuiButtonIconProps } from '../button';

import { EuiAccordionTrigger } from './accordion_trigger';
import { EuiAccordionChildren } from './accordion_children';
import { euiAccordionStyles } from './accordion.styles';

export const PADDING_SIZES = ['none', 'xs', 's', 'm', 'l', 'xl'] as const;
export type EuiAccordionPaddingSize = (typeof PADDING_SIZES)[number];

/**
 * Section with a trigger that shows and hides its content.
 */
export type EuiAccordionProps = CommonProps &
  Omit<HTMLAttributes<HTMLElement>, 'id' | 'role'> & {
    /**
     * Id of the content region. The trigger references it with `aria-controls`.
     */
    id: string;
    /**
     * Element type of the accordion wrapper. `fieldset` also forces `buttonElement` to `legend`.
     */
    element?: 'div' | 'fieldset';
    /**
     * ARIA role of the content region. Consider `region` if the content is significant enough to be a [landmark](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles/region_role#accessibility_concerns).
     * @default group
     */
    role?: HTMLAttributes<HTMLElement>['role'];
    /**
     * Adds a class to the trigger button element.
     */
    buttonClassName?: string;
    /**
     * Props passed to the trigger button. `paddingSize` (`s`, `m` or `l`) adds padding, except on the side closest to the arrow. An `id` here replaces the generated button id.
     */
    buttonProps?: CommonProps &
      HTMLAttributes<HTMLElement> & { paddingSize?: 's' | 'm' | 'l' };
    /**
     * Adds a class to the element wrapping `buttonContent`.
     */
    buttonContentClassName?: string;
    /**
     * Content of the trigger button, shown next to the arrow.
     */
    buttonContent?: ReactNode;
    /**
     * Element type of the trigger. Only `button` is itself focusable and toggles on click, so for `div` and `legend` the arrow stays visible and becomes the focusable toggle even with `arrowDisplay="none"`.
     */
    buttonElement?: 'div' | 'legend' | 'button';
    /**
     * Props passed to the `EuiButtonIcon` that renders the arrow.
     */
    arrowProps?: Partial<
      Omit<EuiButtonIconProps, 'iconType' | 'onClick' | 'aria-labelledby'>
    >;
    /**
     * Content shown at the end of the trigger row, outside the toggle button. Use it for separate actions like deletion. Replaced by a spinner when `isLoading` is set.
     */
    extraAction?: ReactNode;
    /**
     * Opens the accordion on first render. Ignored when `forceState` is set.
     */
    initialIsOpen?: boolean;
    /**
     * Called with the next open state (`isOpen`) when the user toggles the accordion. With `forceState`, the state does not change unless you update it.
     */
    onToggle?: (isOpen: boolean) => void;
    /**
     * Padding around the accordion content.
     */
    paddingSize?: EuiAccordionPaddingSize;
    /**
     * Side of the trigger the arrow appears on, or `none` to hide it. `none` is only honored when `buttonElement` is `button`.
     */
    arrowDisplay?: 'left' | 'right' | 'none';
    /**
     * Adds borders around the accordion: `horizontal` for top and bottom only, `all` for every side.
     */
    borders?: 'horizontal' | 'all' | 'none';
    /**
     * Makes the open state controlled. The accordion stays in this state and only reports toggles through `onToggle`.
     */
    forceState?: 'closed' | 'open';
    /**
     * Replaces `extraAction` with a loading spinner. Also replaces the content when `isLoadingMessage` is set.
     */
    isLoading?: boolean;
    /**
     * While `isLoading`, replaces the content with a spinner and a message. `true` shows the default message, a node shows a custom one.
     */
    isLoadingMessage?: boolean | ReactNode;
    /**
     * Disables toggling and styles the trigger as disabled.
     */
    isDisabled?: boolean;
  };

/**
 * A bare, collapsible section. A button toggles its content open and closed.
 *
 * @example
 * ```tsx
 * <EuiAccordion buttonContent="Click to toggle" id="accordion-docs">
 *   Accordion content
 * </EuiAccordion>
 * ```
 * @see {@link https://eui.elastic.co/docs/components/accordion/|EuiAccordion documentation}
 * @see {@link https://eui.elastic.co/docs/components/accordion.md|EuiAccordion documentation as Markdown, for agents}
 */
export const EuiAccordion: FunctionComponent<EuiAccordionProps> = ({
  children,
  className,
  id,
  role = 'group',
  element: Element = 'div',
  buttonElement = 'button',
  buttonProps,
  buttonClassName,
  buttonContentClassName,
  buttonContent,
  arrowDisplay = 'left',
  arrowProps,
  extraAction,
  paddingSize = 'none',
  borders = 'none',
  initialIsOpen = false,
  forceState,
  isLoading = false,
  isLoadingMessage = false,
  isDisabled = false,
  onToggle,
  ...rest
}) => {
  const [isOpenState, setIsOpenState] = useState(
    forceState ? forceState === 'open' : initialIsOpen
  );

  const isOpen = forceState ? forceState === 'open' : isOpenState;

  const onAccordionToggle = () => {
    if (forceState) {
      onToggle?.(!isOpen);
    } else {
      const nextState = !isOpenState;
      setIsOpenState(nextState);
      onToggle?.(nextState);
    }
  };

  const generatedId = useGeneratedHtmlId();
  const buttonId = buttonProps?.id ?? generatedId;

  const classes = classNames(
    'euiAccordion',
    { 'euiAccordion-isOpen': isOpen },
    className
  );

  const styles = useEuiMemoizedStyles(euiAccordionStyles);
  const cssStyles = [
    styles.euiAccordion,
    borders !== 'none' && styles.borders.borders,
    borders !== 'none' && styles.borders[borders],
  ];

  return (
    <Element className={classes} css={cssStyles} {...rest}>
      <EuiAccordionTrigger
        ariaControlsId={id}
        buttonId={buttonId}
        // Force button element to be a legend if the element is a fieldset
        buttonElement={Element === 'fieldset' ? 'legend' : buttonElement}
        buttonClassName={buttonClassName}
        buttonContent={buttonContent}
        buttonContentClassName={buttonContentClassName}
        buttonProps={buttonProps}
        arrowProps={arrowProps}
        arrowDisplay={arrowDisplay}
        isDisabled={isDisabled}
        isOpen={isOpen}
        onToggle={onAccordionToggle}
        extraAction={isLoading ? <EuiLoadingSpinner /> : extraAction}
      />

      <EuiAccordionChildren
        role={role}
        id={id}
        aria-labelledby={buttonId}
        paddingSize={paddingSize}
        isLoading={isLoading}
        isLoadingMessage={isLoadingMessage}
        isOpen={isOpen}
        initialIsOpen={initialIsOpen}
      >
        {children}
      </EuiAccordionChildren>
    </Element>
  );
};
