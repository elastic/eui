/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, {
  FunctionComponent,
  ComponentProps,
  ReactNode,
  useEffect,
  useRef,
} from 'react';
import classnames from 'classnames';

import { useEuiMemoizedStyles, useCombinedRefs } from '../../services';
import {
  EuiButtonColor,
  EuiButton,
  EuiButtonEmpty,
  EuiButtonPropsForButton,
} from '../button';
import { EuiButtonEmptyPropsForButton } from '../button/button_empty/button_empty';
import { DataAttributeProps } from '../common';
import { EuiText } from '../text';

import { EuiModal, EuiModalProps } from './modal';
import { EuiModalFooter } from './modal_footer';
import { EuiModalHeader } from './modal_header';
import {
  EuiModalHeaderTitle,
  EuiModalHeaderTitleProps,
} from './modal_header_title';
import { EuiModalBody } from './modal_body';
import { euiModalStyles } from './modal.styles';

export interface EuiConfirmModalProps
  extends Omit<EuiModalProps, 'children' | 'onClose' | 'title'> {
  /**
   * ReactNode to render as this component's content
   */
  children?: ReactNode;
  /**
   * Content of the modal title, rendered in the modal header. No header is rendered when omitted.
   */
  title?: ReactNode;
  /**
   * Extra props passed to the title element, e.g. `component` to change the heading level.
   */
  titleProps?: ComponentProps<EuiModalHeaderTitleProps>;
  /**
   * Content of the cancel button. There is no default label, so always provide one.
   */
  cancelButtonText?: ReactNode;
  /**
   * Content of the confirm button. There is no default label, so always provide one.
   */
  confirmButtonText?: ReactNode;
  /**
   * Called when the user clicks the cancel button, the close icon, or presses Escape, and on outside click when `outsideClickCloses` is `true`.
   */
  onCancel: (
    event?:
      | React.KeyboardEvent<HTMLDivElement>
      | React.MouseEvent<HTMLButtonElement>
      | MouseEvent
      | TouchEvent
  ) => void;
  /**
   * Called when the user clicks the confirm button. The modal does not close itself, so unmount it here.
   */
  onConfirm?: (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void;
  /**
   * Disables the confirm button. The cancel button stays enabled.
   */
  confirmButtonDisabled?: boolean;
  /**
   * Passes additional props to the confirm button that aren't covered by
   * `confirmButtonText`, `buttonColor`, `isLoading`, `confirmButtonDisabled` and `onConfirm`.
   */
  confirmButtonProps?: DataAttributeProps &
    Omit<
      EuiButtonPropsForButton,
      | 'children'
      | 'element'
      | 'color'
      | 'fill'
      | 'isLoading'
      | 'isDisabled'
      | 'disabled'
      | 'autoFocus'
      | 'isSelected'
      | 'onClick'
    >;
  /**
   * Passes additional props to the cancel button that aren't covered by
   * `cancelButtonText` and `onCancel`.
   */
  cancelButtonProps?: DataAttributeProps &
    Omit<
      EuiButtonEmptyPropsForButton,
      | 'children'
      | 'color'
      | 'flush'
      | 'href'
      | 'target'
      | 'rel'
      | 'autoFocus'
      | 'isSelected'
      | 'onClick'
    >;
  /**
   * Adds a class to the modal, in addition to `euiModal--confirmation`.
   */
  className?: string;
  /**
   * Allows focusing either the confirm or cancel button on modal initialization.
   * Will take precedence over `initialFocus`, if `initialFocus` is passed.
   */
  defaultFocusedButton?: typeof CONFIRM_BUTTON | typeof CANCEL_BUTTON;
  /**
   * Color of the confirm button, e.g. `danger` for destructive actions.
   */
  buttonColor?: EuiButtonColor;
  // For docs only, will get passed with ...rest
  /**
   * Sets the max-width of the modal.
   * Set to `true` to use the default (`euiBreakpoints 'm'`),
   * set to `false` to not restrict the width,
   * set to a number for a custom width in px,
   * set to a string for a custom width in custom measurement.
   */
  maxWidth?: boolean | number | string;
  /**
   * Shows a loading spinner in the confirm button and disables it.
   */
  isLoading?: boolean;
}

export const CONFIRM_BUTTON = 'confirm';
export const CANCEL_BUTTON = 'cancel';

/**
 * A modal with a title, a message and cancel and confirm buttons, for confirming an action.
 *
 * @example
 * ```tsx
 * const [isOpen, setIsOpen] = useState(false);
 *
 * <>
 *   <EuiButton onClick={() => setIsOpen(true)}>Discard changes</EuiButton>
 *   {isOpen && (
 *     <EuiConfirmModal
 *       aria-labelledby="confirmModalTitleId"
 *       buttonColor="danger"
 *       cancelButtonText="Keep editing"
 *       confirmButtonText="Discard changes"
 *       defaultFocusedButton="confirm"
 *       onCancel={() => setIsOpen(false)}
 *       onConfirm={() => setIsOpen(false)}
 *       title="Discard dashboard changes?"
 *       titleProps={{ id: 'confirmModalTitleId' }}
 *     >
 *       <p>You will lose all unsaved changes made to this dashboard.</p>
 *     </EuiConfirmModal>
 *   )}
 * </>
 * ```
 * @see {@link https://eui.elastic.co/docs/components/confirm-modal/|EuiConfirmModal documentation}
 * @see {@link https://eui.elastic.co/docs/components/confirm-modal.md|EuiConfirmModal documentation as Markdown, for agents}
 */
export const EuiConfirmModal: FunctionComponent<EuiConfirmModalProps> = ({
  children,
  title,
  titleProps,
  onCancel,
  onConfirm,
  cancelButtonText,
  confirmButtonText,
  confirmButtonDisabled,
  confirmButtonProps,
  cancelButtonProps,
  className,
  buttonColor = 'primary',
  defaultFocusedButton,
  isLoading,
  ...rest
}) => {
  const cancelButtonRef = useRef<HTMLButtonElement | HTMLAnchorElement>(null);
  const confirmButtonRef = useRef<HTMLButtonElement>(null);

  const cancelRef = useCombinedRefs([
    cancelButtonRef,
    cancelButtonProps?.buttonRef,
  ]);
  const confirmRef = useCombinedRefs([
    confirmButtonRef,
    confirmButtonProps?.buttonRef,
  ]);

  useEffect(() => {
    // We have to do this instead of using `autoFocus` because React's polyfill for auto-focusing
    // elements conflicts with the focus-trap logic we have on EuiModal.
    // Wait a beat for the focus-trap to complete, and then set focus to the right button. Check that
    // the buttons exist first, because it's possible the modal has been closed already.
    setTimeout(() => {
      if (defaultFocusedButton === CANCEL_BUTTON && cancelButtonRef.current) {
        cancelButtonRef.current.focus();
      } else if (
        defaultFocusedButton === CONFIRM_BUTTON &&
        confirmButtonRef.current
      ) {
        confirmButtonRef.current.focus();
      }
    });
  }, [defaultFocusedButton, cancelButtonRef, confirmButtonRef]);

  const classes = classnames('euiModal--confirmation', className);

  const styles = useEuiMemoizedStyles(euiModalStyles);
  const cssStyles = [styles.confirmation];

  let modalTitle;

  if (title) {
    modalTitle = (
      <EuiModalHeader>
        <EuiModalHeaderTitle
          data-test-subj="confirmModalTitleText"
          {...titleProps}
        >
          {title}
        </EuiModalHeaderTitle>
      </EuiModalHeader>
    );
  }

  let message;

  if (typeof children === 'string' && children.length > 0) {
    message = <p>{children}</p>;
  } else {
    message = children;
  }

  return (
    <EuiModal
      className={classes}
      css={cssStyles}
      onClose={onCancel}
      role="alertdialog"
      {...rest}
    >
      {modalTitle}

      {message && (
        <EuiModalBody>
          <EuiText data-test-subj="confirmModalBodyText">{message}</EuiText>
        </EuiModalBody>
      )}

      <EuiModalFooter>
        <EuiButtonEmpty
          data-test-subj="confirmModalCancelButton"
          {...cancelButtonProps}
          onClick={onCancel}
          buttonRef={cancelRef}
        >
          {cancelButtonText}
        </EuiButtonEmpty>

        <EuiButton
          data-test-subj="confirmModalConfirmButton"
          {...confirmButtonProps}
          color={buttonColor}
          isLoading={isLoading}
          isDisabled={confirmButtonDisabled}
          fill
          onClick={onConfirm}
          buttonRef={confirmRef}
        >
          {confirmButtonText}
        </EuiButton>
      </EuiModalFooter>
    </EuiModal>
  );
};
