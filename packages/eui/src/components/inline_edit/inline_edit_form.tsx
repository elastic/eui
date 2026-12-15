/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, {
  ReactNode,
  FunctionComponent,
  useState,
  useRef,
  useEffect,
  useMemo,
  HTMLAttributes,
  MouseEvent,
  KeyboardEvent,
} from 'react';
import classNames from 'classnames';

import { CommonProps, ExclusiveUnion } from '../common';
import {
  EuiFormRow,
  EuiFormRowProps,
  EuiFieldText,
  EuiFieldTextProps,
} from '../form';
import { euiFormVariables } from '../form/form.styles';
import { EuiButtonIcon, EuiButtonEmpty } from '../button';
import { EuiButtonIconPropsForButton } from '../button/button_icon';
import { EuiButtonEmptyPropsForButton } from '../button/button_empty/button_empty';
import { EuiFlexGroup, EuiFlexItem } from '../flex';
import { EuiSkeletonLoading, EuiSkeletonRectangle } from '../skeleton';
import { useEuiMemoizedStyles, useCombinedRefs, keys } from '../../services';
import { EuiI18n, useEuiI18n } from '../i18n';
import { useGeneratedHtmlId } from '../../services/accessibility';
import { euiInlineEditReadModeStyles } from './inline_edit_form.styles';

// Props shared between the internal form component as well as consumer-facing components
export type EuiInlineEditCommonProps = Omit<
  HTMLAttributes<HTMLDivElement>,
  'children'
> &
  CommonProps & {
    /**
     * Shown in read mode and as the input placeholder in edit mode while the value is empty.
     */
    placeholder?: string;
    /**
     * Called with the edited text when the user clicks the save button or presses Enter. Return `false` (or a promise resolving to `false`) to stay in edit mode, for example to show `isInvalid`. Any other return value returns to read mode.
     */
    onSave?: (value: string) => void | boolean | Promise<boolean | void>;
    /**
     * Sets the `aria-label` of the edit mode input. Required because the input has no visible label.
     */
    inputAriaLabel: string;
    /**
     * Starts in edit mode instead of read mode. Only applies on the first render.
     */
    startWithEditOpen?: boolean;
    /**
     * Props passed to the `EuiButtonEmpty` shown in read mode. An `onClick` runs after edit mode opens, and `buttonRef` is combined with the internal ref.
     */
    readModeProps?: Partial<EuiButtonEmptyPropsForButton>;
    /**
     * Props for the edit mode components: `formRowProps` go to `EuiFormRow`, `inputProps` to `EuiFieldText`, and `saveButtonProps` and `cancelButtonProps` to the matching `EuiButtonIcon`.
     */
    editModeProps?: {
      formRowProps?: Partial<EuiFormRowProps>;
      inputProps?: Partial<EuiFieldTextProps>;
      saveButtonProps?: Partial<EuiButtonIconPropsForButton>;
      cancelButtonProps?: Partial<EuiButtonIconPropsForButton>;
    };
    /**
     * Shows a loading spinner in the input and replaces the save and cancel buttons with skeletons. Only applies in edit mode.
     */
    isLoading?: boolean;
    /**
     * Marks the input and form row as invalid, and shows `editModeProps.formRowProps.error` if set. Only applies in edit mode.
     */
    isInvalid?: boolean;
    /**
     * Disables the read mode button, hides its pencil icon, and closes edit mode if it is open.
     */
    isReadOnly?: boolean;
  } & ExclusiveUnion<
    {
      /**
       * Initial inline edit text value
       */
      defaultValue: string;
      /**
       * Called with the previous read mode value when the user cancels the edit.
       */
      onCancel?: (previousValue: string) => void;
    },
    {
      /**
       * Makes the component controlled. Update it from `onChange` while editing, and reset it in `onCancel`.
       */
      value: string;
      /**
       * Called with the change event of the input when the user types. Use it to update `value`.
       */
      onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
      /**
       * Called with the previous read mode value when the user cancels the edit. Required to reset `value` in controlled mode.
       */
      onCancel: (previousValue: string) => void;
    }
  >;

// Internal-only props, passed by the consumer-facing components
export type EuiInlineEditFormProps = EuiInlineEditCommonProps & {
  /**
   * Form sizes
   */
  sizes: {
    compressed: boolean;
    buttonSize: EuiButtonEmptyPropsForButton['size'];
    iconSize: EuiButtonEmptyPropsForButton['iconSize'];
  };
  /**
   * Render prop that returns the read mode value as an arg
   */
  children: (readModeValue: ReactNode) => ReactNode;
};

export const SMALL_SIZE_FORM = {
  iconSize: 's',
  compressed: true,
  buttonSize: 's',
} as const;

export const MEDIUM_SIZE_FORM = {
  iconSize: 'm',
  compressed: false,
  buttonSize: 'm',
} as const;

export const EuiInlineEditForm: FunctionComponent<EuiInlineEditFormProps> = ({
  className,
  children,
  sizes,
  defaultValue = '',
  value: controlledValue = '',
  onChange,
  onCancel,
  placeholder = '',
  inputAriaLabel,
  startWithEditOpen,
  readModeProps,
  editModeProps,
  isLoading = false,
  isInvalid,
  onSave,
  isReadOnly,
  ...rest
}) => {
  const classes = classNames('euiInlineEdit', className);

  const { controlHeight, controlCompressedHeight } =
    useEuiMemoizedStyles(euiFormVariables);
  const loadingSkeletonSize = sizes.compressed
    ? controlCompressedHeight
    : controlHeight;

  const defaultSaveButtonAriaLabel = useEuiI18n(
    'euiInlineEditForm.saveButtonAriaLabel',
    'Save edit'
  );
  const defaultCancelButtonAriaLabel = useEuiI18n(
    'euiInlineEditForm.cancelButtonAriaLabel',
    'Cancel edit'
  );

  const readModeDescribedById = useGeneratedHtmlId({ prefix: 'inlineEdit' });
  const editModeDescribedById = useGeneratedHtmlId({ prefix: 'inlineEdit' });

  const readModeFocusRef = useRef<HTMLButtonElement | null>(null);
  const editModeFocusRef = useRef<HTMLInputElement | null>(null);
  const setReadModeRefs = useCombinedRefs([
    readModeFocusRef,
    readModeProps?.buttonRef,
  ]);
  const setEditModeRefs = useCombinedRefs([
    editModeFocusRef,
    editModeProps?.inputProps?.inputRef,
  ]);

  const [isEditing, setIsEditing] = useState(false || startWithEditOpen);
  const [editModeValue, setEditModeValue] = useState(defaultValue);

  // readModeValue accepts controlledValue here to provide a reliable backup for the onCancel callback
  const [readModeValue, setReadModeValue] = useState(
    controlledValue || defaultValue
  );

  const value = useMemo(() => {
    if (controlledValue) {
      return controlledValue;
    } else {
      return isEditing ? editModeValue : readModeValue || placeholder;
    }
  }, [controlledValue, editModeValue, readModeValue, isEditing, placeholder]);

  const readModeStyles = useEuiMemoizedStyles(euiInlineEditReadModeStyles);
  const readModeCssStyles = [
    readModeStyles.euiInlineEditReadMode,
    isReadOnly && readModeStyles.isReadOnly,
    placeholder && !readModeValue && readModeStyles.hasPlaceholder,
  ];

  const activateEditMode = () => {
    setIsEditing(true);
    // Waits a tick for state to settle and the focus target to render
    requestAnimationFrame(() => editModeFocusRef.current?.focus());
  };

  const cancelInlineEdit = () => {
    setEditModeValue(readModeValue);
    onCancel?.(readModeValue);
    setIsEditing(false);
    requestAnimationFrame(() => readModeFocusRef.current?.focus());
  };

  const saveInlineEditValue = async () => {
    // If an onSave callback is present, and returns false, stay in edit mode
    if (onSave) {
      const onSaveReturn = onSave(value);
      const awaitedReturn =
        onSaveReturn instanceof Promise ? await onSaveReturn : onSaveReturn;
      if (awaitedReturn === false) return;
    }

    setReadModeValue(editModeValue);
    setIsEditing(false);
    requestAnimationFrame(() => readModeFocusRef.current?.focus());
  };

  const editModeInputOnKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    switch (event.key) {
      case keys.ENTER:
        event.preventDefault(); // Enter keypresses will not proceed otherwise on webkit browsers & screen readers
        saveInlineEditValue();
        break;
      case keys.ESCAPE:
        cancelInlineEdit();
        break;
    }
  };

  // If the state of isReadOnly changes while in edit mode, switch back to read mode
  useEffect(() => {
    if (isReadOnly) {
      setIsEditing(false);
    }
  }, [isReadOnly]);

  const editModeForm = (
    <EuiFlexGroup gutterSize="s" responsive={false}>
      <EuiFlexItem>
        <EuiFormRow
          fullWidth
          isInvalid={isInvalid}
          error={isInvalid && editModeProps?.formRowProps?.error}
          {...editModeProps?.formRowProps}
        >
          <EuiFieldText
            fullWidth
            value={value}
            aria-label={inputAriaLabel}
            compressed={sizes.compressed}
            isInvalid={isInvalid}
            isLoading={isLoading}
            data-test-subj="euiInlineEditModeInput"
            placeholder={placeholder || undefined} // Opt not to render the prop entirely if an empty string is passed
            {...editModeProps?.inputProps}
            inputRef={setEditModeRefs}
            onChange={(e) => {
              setEditModeValue(e.target.value);
              onChange?.(e);
              editModeProps?.inputProps?.onChange?.(e);
            }}
            onKeyDown={(e) => {
              editModeInputOnKeyDown(e);
              editModeProps?.inputProps?.onKeyDown?.(e);
            }}
            aria-describedby={classNames(
              editModeDescribedById,
              editModeProps?.inputProps?.['aria-describedby']
            )}
          />
        </EuiFormRow>
        <span id={editModeDescribedById} hidden>
          <EuiI18n
            token="euiInlineEditForm.inputKeyboardInstructions"
            default="Press Enter to save your edited text. Press Escape to cancel your edit."
          />
        </span>
      </EuiFlexItem>

      <EuiFlexItem grow={false}>
        <EuiSkeletonLoading
          isLoading={isLoading}
          announceLoadingStatus={true}
          announceLoadedStatus={false}
          loadingContent={
            <EuiFlexGroup gutterSize="s">
              <EuiSkeletonRectangle
                height={loadingSkeletonSize}
                width={loadingSkeletonSize}
                borderRadius="m"
              />
              <EuiSkeletonRectangle
                height={loadingSkeletonSize}
                width={loadingSkeletonSize}
                borderRadius="m"
              />
            </EuiFlexGroup>
          }
          loadedContent={
            <EuiFlexGroup gutterSize="s">
              <EuiButtonIcon
                iconType="check"
                aria-label={defaultSaveButtonAriaLabel}
                color="success"
                display="base"
                size={sizes.buttonSize}
                iconSize={sizes.iconSize}
                data-test-subj="euiInlineEditModeSaveButton"
                {...editModeProps?.saveButtonProps}
                onClick={(e: MouseEvent<HTMLButtonElement>) => {
                  saveInlineEditValue();
                  editModeProps?.saveButtonProps?.onClick?.(e);
                }}
              />
              <EuiButtonIcon
                iconType="cross"
                aria-label={defaultCancelButtonAriaLabel}
                color="danger"
                display="base"
                size={sizes.buttonSize}
                iconSize={sizes.iconSize}
                data-test-subj="euiInlineEditModeCancelButton"
                {...editModeProps?.cancelButtonProps}
                onClick={(e: MouseEvent<HTMLButtonElement>) => {
                  cancelInlineEdit();
                  editModeProps?.cancelButtonProps?.onClick?.(e);
                }}
              />
            </EuiFlexGroup>
          }
        />
      </EuiFlexItem>
    </EuiFlexGroup>
  );

  const readModeElement = (
    <>
      <EuiButtonEmpty
        color="text"
        iconType={isReadOnly ? undefined : 'pencil'}
        iconSide="right"
        flush="both"
        iconSize={sizes.iconSize}
        size={sizes.buttonSize}
        data-test-subj="euiInlineReadModeButton"
        disabled={isReadOnly}
        css={readModeCssStyles}
        title={value}
        {...readModeProps}
        buttonRef={setReadModeRefs}
        aria-describedby={classNames(
          readModeDescribedById,
          readModeProps?.['aria-describedby']
        )}
        onClick={(e: MouseEvent<HTMLButtonElement>) => {
          activateEditMode();
          readModeProps?.onClick?.(e);
        }}
      >
        {children(value)}
      </EuiButtonEmpty>
      <span id={readModeDescribedById} hidden>
        {!isReadOnly && (
          <EuiI18n
            token="euiInlineEditForm.activateEditModeDescription"
            default="Click to edit this text inline."
          />
        )}
      </span>
    </>
  );

  return (
    <div className={classes} {...rest}>
      {isEditing ? editModeForm : readModeElement}
    </div>
  );
};
