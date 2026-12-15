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
  HTMLAttributes,
  LabelHTMLAttributes,
  ReactNode,
} from 'react';
import classNames from 'classnames';

import { useEuiMemoizedStyles } from '../../../services';
import { CommonProps, ExclusiveUnion } from '../../common';
import { EuiIcon } from '../../icon';

import { euiRadioStyles } from './radio.styles';

export interface RadioProps {
  /**
   * Focuses the radio input when it mounts.
   */
  autoFocus?: boolean;
  /**
   * Sets the `name` of the radio input. Radios with the same `name` form a group where only one can be checked.
   */
  name?: string;
  /**
   * Sets the `value` of the radio input.
   */
  value?: string;
  /**
   * Whether the radio is selected. The component is controlled, so update it in `onChange`.
   */
  checked?: boolean;
  /**
   * Prevents interaction and dims the radio
   */
  disabled?: boolean;
  /**
   * Called with the change event when the user selects the radio.
   */
  onChange: ChangeEventHandler<HTMLInputElement>;
  /**
   * Object of props passed to the `label` element
   */
  labelProps?: CommonProps & LabelHTMLAttributes<HTMLLabelElement>;
}

interface idWithLabel extends RadioProps {
  /**
   * Content of the label rendered next to the radio. Requires `id`, which links the label to the input.
   */
  label: ReactNode;
  /**
   * Sets the `id` of the radio input. Required with `label`, which references it through `htmlFor`.
   */
  id: string;
}

interface withId extends RadioProps {
  /**
   * Sets the `id` of the radio input.
   */
  id: string;
}

export type EuiRadioProps = CommonProps &
  Omit<HTMLAttributes<HTMLDivElement>, 'onChange' | 'id'> &
  ExclusiveUnion<ExclusiveUnion<RadioProps, idWithLabel>, withId>;

/**
 * A single radio input with an optional label, for choosing one option from a set.
 *
 * @example
 * ```tsx
 * const [selected, setSelected] = useState('small');
 *
 * <>
 *   <EuiRadio
 *     checked={selected === 'small'}
 *     id="documentation-radio-small"
 *     label="Small"
 *     name="size"
 *     onChange={() => setSelected('small')}
 *   />
 *   <EuiRadio
 *     checked={selected === 'large'}
 *     id="documentation-radio-large"
 *     label="Large"
 *     name="size"
 *     onChange={() => setSelected('large')}
 *   />
 * </>
 * ```
 * @see {@link https://eui.elastic.co/docs/components/radio/|EuiRadio documentation}
 * @see {@link https://eui.elastic.co/docs/components/radio.md|EuiRadio documentation as Markdown, for agents}
 */
export const EuiRadio: FunctionComponent<EuiRadioProps> = ({
  className,
  id,
  name,
  checked,
  label,
  value,
  onChange,
  disabled,
  autoFocus,
  labelProps,
  ...rest
}) => {
  const classes = classNames('euiRadio', className);

  const styles = useEuiMemoizedStyles(euiRadioStyles);
  const inputStyles = [
    styles.input.euiRadio__circle,
    !!label && styles.input.hasLabel,
    disabled
      ? checked
        ? styles.input.disabled.selected
        : styles.input.disabled.unselected
      : checked
      ? styles.input.enabled.selected
      : styles.input.enabled.unselected,
  ];

  const labelClasses = classNames('euiRadio__label', labelProps?.className);
  const labelStyles = [
    styles.label.euiRadio__label,
    disabled ? styles.label.disabled : styles.label.enabled,
    labelProps?.css,
  ];

  return (
    <div css={styles.euiRadio} className={classes} {...rest}>
      <div css={inputStyles} className="euiRadio__circle">
        <EuiIcon
          css={styles.input.euiRadio__icon}
          type={checked ? 'dot' : 'empty'} // Note that the icon does explicitly need to be empty for Windows high contrast themes
          aria-hidden={true}
        />
        <input
          css={styles.input.euiRadio__input}
          className="euiRadio__input"
          type="radio"
          id={id}
          name={name}
          value={value}
          checked={checked}
          onChange={onChange}
          disabled={disabled}
          autoFocus={autoFocus}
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
