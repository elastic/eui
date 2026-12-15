/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, {
  FunctionComponent,
  ChangeEventHandler,
  ReactNode,
  InputHTMLAttributes,
  LabelHTMLAttributes,
  useCallback,
  Ref,
} from 'react';
import classNames from 'classnames';

import { useCombinedRefs, useEuiMemoizedStyles } from '../../../services';
import { CommonProps } from '../../common';

import { EuiCheckboxControl } from './checkbox_control';
import { euiCheckboxStyles } from './checkbox.styles';

export interface EuiCheckboxProps
  extends CommonProps,
    InputHTMLAttributes<HTMLInputElement> {
  /**
   * Required. Sets the input `id` and links the `label` to it through `htmlFor`.
   */
  id: string;
  /**
   * Whether the checkbox is checked. Use together with `onChange` to control it.
   */
  checked?: boolean;
  /**
   * Called with the change event when the user toggles the checkbox. Required.
   */
  onChange: ChangeEventHandler<HTMLInputElement>; // overriding to make it required
  /**
   * Ref to the underlying `input` element. Accepts a ref object or a callback ref.
   */
  inputRef?: Ref<HTMLInputElement> | ((element: HTMLInputElement) => void);
  /**
   * Content of the `label` element shown next to the checkbox. No label is rendered when unset.
   */
  label?: ReactNode;
  /**
   * Prevents interaction and dims the checkbox
   */
  disabled?: boolean;
  /**
   * Shows a dash instead of a check and sets the input's `indeterminate` property. Takes visual precedence over `checked`.
   */
  indeterminate?: boolean;
  /**
   * Object of props passed to the `label` element
   */
  labelProps?: CommonProps & LabelHTMLAttributes<HTMLLabelElement>;
}

/**
 * A styled checkbox input with an optional label.
 *
 * @example
 * ```tsx
 * const [checked, setChecked] = useState(false);
 *
 * <EuiCheckbox
 *   checked={checked}
 *   id="basic-checkbox"
 *   label="Send me product updates"
 *   onChange={(event) => setChecked(event.target.checked)}
 * />
 * ```
 * @see {@link https://eui.elastic.co/docs/components/checkbox/|EuiCheckbox documentation}
 * @see {@link https://eui.elastic.co/docs/components/checkbox.md|EuiCheckbox documentation as Markdown, for agents}
 */
export const EuiCheckbox: FunctionComponent<EuiCheckboxProps> = ({
  className,
  id,
  checked = false,
  label,
  onChange,
  type,
  disabled = false,
  readOnly = false,
  indeterminate = false,
  inputRef,
  labelProps,
  ...rest
}) => {
  const classes = classNames('euiCheckbox', className);

  const styles = useEuiMemoizedStyles(euiCheckboxStyles);
  const inputStyles = [
    styles.input.euiCheckbox__square,
    !!label && styles.input.hasLabel,
    readOnly && styles.input.readOnly,
  ];

  const labelClasses = classNames('euiCheckbox__label', labelProps?.className);
  const labelStyles = [
    styles.label.euiCheckbox__label,
    disabled ? styles.label.disabled : styles.label.enabled,
    readOnly && styles.label.readOnly,
    labelProps?.css,
  ];

  // @see https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/checkbox#indeterminate_state_checkboxes
  const setIndeterminateState = useCallback(
    (input?: HTMLInputElement) => {
      if (input) input.indeterminate = indeterminate;
    },
    [indeterminate]
  );
  const refs = useCombinedRefs([inputRef, setIndeterminateState]);

  return (
    <div css={styles.euiCheckbox} className={classes}>
      <div css={inputStyles} className="euiCheckbox__square">
        <EuiCheckboxControl
          checked={checked}
          indeterminate={indeterminate}
          disabled={disabled}
        />
        <input
          css={styles.input.euiCheckbox__input}
          className="euiCheckbox__input"
          type="checkbox"
          id={id}
          checked={checked}
          onChange={onChange}
          disabled={disabled}
          readOnly={readOnly}
          ref={refs}
          {...rest}
        />
      </div>

      {label && (
        <label
          {...labelProps}
          css={labelStyles}
          className={labelClasses}
          htmlFor={id}
        >
          {label}
        </label>
      )}
    </div>
  );
};
