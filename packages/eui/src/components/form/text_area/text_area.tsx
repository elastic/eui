/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, {
  TextareaHTMLAttributes,
  Ref,
  FunctionComponent,
  useRef,
  useMemo,
} from 'react';
import classNames from 'classnames';

import { CommonProps } from '../../common';
import { useCombinedRefs, useEuiMemoizedStyles } from '../../../services';

import { EuiFormControlLayout } from '../form_control_layout';
import { EuiValidatableControl } from '../validatable_control';
import { useFormContext } from '../eui_form_context';
import { EuiFormControlLayoutIconsProps } from '../form_control_layout/form_control_layout_icons';

import { euiTextAreaStyles } from './text_area.styles';

export const RESIZE = ['vertical', 'horizontal', 'both', 'none'] as const;

export type EuiTextAreaProps = TextareaHTMLAttributes<HTMLTextAreaElement> &
  CommonProps & {
    /**
     * Icon shown inside the textarea. Pass an icon type, or an object with `type` and an optional `side` (`left` or `right`).
     */
    icon?: EuiFormControlLayoutIconsProps['icon'];
    /**
     * Shows a loading spinner inside the textarea.
     */
    isLoading?: boolean;
    /**
     * Marks the textarea as invalid: sets `aria-invalid` and shows a warning icon.
     */
    isInvalid?: boolean;
    /**
     * Shows a button that empties the textarea, fires `onChange` and moves focus back to it.
     */
    isClearable?: boolean;
    /**
     * Expand to fill 100% of the parent.
     * Defaults to `fullWidth` prop of `<EuiForm>`.
     * @default false
     */
    fullWidth?: boolean;
    /**
     * Uses smaller padding and, unless `rows` is set, 3 visible rows instead of 6.
     */
    compressed?: boolean;

    /**
     * Direction in which users can drag to resize the textarea. `none` disables resizing.
     * @default vertical
     */
    resize?: (typeof RESIZE)[number];

    /**
     * Ref to the `<textarea>` element.
     */
    inputRef?: Ref<HTMLTextAreaElement>;
  };

/**
 * Multi-line text input for form fields.
 *
 * @example
 * ```tsx
 * <EuiTextArea
 *   aria-label="Use aria labels when no actual label is in use"
 *   placeholder="Placeholder text"
 * />
 * ```
 * @see {@link https://eui.elastic.co/docs/components/text-area/|EuiTextArea documentation}
 * @see {@link https://eui.elastic.co/docs/components/text-area.md|EuiTextArea documentation as Markdown, for agents}
 */
export const EuiTextArea: FunctionComponent<EuiTextAreaProps> = (props) => {
  const { defaultFullWidth } = useFormContext();
  const {
    children,
    className,
    compressed,
    fullWidth = defaultFullWidth,
    id,
    icon,
    inputRef,
    isLoading,
    isInvalid,
    isClearable,
    name,
    placeholder,
    resize = 'vertical',
    rows,
    ...rest
  } = props;

  const classes = classNames('euiTextArea', className);

  const styles = useEuiMemoizedStyles(euiTextAreaStyles);
  const cssStyles = [
    styles.euiTextArea,
    styles.resize[resize],
    compressed ? styles.compressed : styles.uncompressed,
    fullWidth ? styles.fullWidth : styles.formWidth,
  ];

  const ref = useRef<HTMLTextAreaElement | null>(null);
  const refs = useCombinedRefs([ref, inputRef]);

  const clear = useMemo(() => {
    if (isClearable) {
      return {
        onClick: () => {
          if (ref.current) {
            // Updates the displayed value and fires `onChange` callbacks
            // @see https://stackoverflow.com/questions/23892547/what-is-the-best-way-to-trigger-onchange-event-in-react-js
            const nativeValueSetter = Object.getOwnPropertyDescriptor(
              window.HTMLTextAreaElement.prototype,
              'value'
            )!.set!;
            nativeValueSetter.call(ref.current, '');

            const event = new Event('input', {
              bubbles: true,
              cancelable: false,
            });
            ref.current.dispatchEvent(event);

            // Set focus back to the textarea
            ref.current.focus();
          }
        },
        'data-test-subj': 'clearTextAreaButton',
      };
    }
  }, [isClearable]);

  return (
    <EuiFormControlLayout
      fullWidth={fullWidth}
      isLoading={isLoading}
      isInvalid={isInvalid}
      isDisabled={rest.disabled}
      clear={clear}
      icon={icon}
      className="euiFormControlLayout--euiTextArea"
      css={styles.formControlLayout.euiTextArea}
    >
      <EuiValidatableControl isInvalid={isInvalid}>
        <textarea
          className={classes}
          css={cssStyles}
          {...rest}
          rows={rows ? rows : compressed ? 3 : 6}
          name={name}
          id={id}
          ref={refs}
          placeholder={placeholder}
        >
          {children}
        </textarea>
      </EuiValidatableControl>
    </EuiFormControlLayout>
  );
};
