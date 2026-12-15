/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { FunctionComponent, HTMLAttributes } from 'react';
import classNames from 'classnames';

import { useEuiMemoizedStyles } from '../../../services';
import { CommonProps, ExclusiveUnion } from '../../common';

import {
  EuiFormFieldsetProps,
  EuiFormLegendProps,
  EuiFormFieldset,
} from '../form_fieldset';

import { EuiRadio, EuiRadioProps } from './radio';
import { euiRadioGroupStyles } from './radio_group.styles';

export interface EuiRadioGroupOption
  extends Omit<EuiRadioProps, 'checked' | 'onChange'> {
  id: string;
}

export type EuiRadioGroupChangeCallback = (id: string, value?: string) => void;

// Must omit inherit `onChange` properties or else TS complains when applying to the EuiRadio
type AsDivProps = Omit<HTMLAttributes<HTMLDivElement>, 'onChange'>;
type WithLegendProps = Omit<EuiFormFieldsetProps, 'onChange'> & {
  /**
   * Adds a legend that titles the whole group, for when the radio labels alone do not describe it. Wraps the group in an `EuiFormFieldset` and takes `EuiFormLegendProps`.
   */
  legend?: EuiFormLegendProps;
};

export type EuiRadioGroupProps = CommonProps & {
  /**
   * Disables every radio in the group. A single option can also be disabled through its own `disabled` property.
   */
  disabled?: boolean;
  /**
   * Tightens up the spacing between radio rows. Also passed to the `legend`.
   */
  compressed?: boolean;
  /**
   * Sets the `name` attribute on every radio input in the group.
   */
  name?: string;
  /**
   * The radios to render. Each option needs a unique `id`, and the other `EuiRadio` props, such as `label`, `value` and `disabled`, are passed to its radio.
   */
  options: EuiRadioGroupOption[];
  /**
   * The `id` of the option that is selected. No radio is checked when unset or when no option matches.
   */
  idSelected?: string;
  /**
   * Called with the `id` and `value` of the option when the user selects a radio. Update `idSelected` from it, as the group does not keep its own selection.
   */
  onChange: EuiRadioGroupChangeCallback;
} & ExclusiveUnion<AsDivProps, WithLegendProps>;

/**
 * A group of radio buttons built from an `options` array, where only one can be selected.
 *
 * @example
 * ```tsx
 * const [idSelected, setIdSelected] = useState('logs');
 *
 * <EuiRadioGroup
 *   idSelected={idSelected}
 *   legend={{ children: 'Data to ship' }}
 *   name="data-type"
 *   onChange={(id) => setIdSelected(id)}
 *   options={[
 *     { id: 'logs', label: 'Logs' },
 *     { id: 'metrics', label: 'Metrics' },
 *     { id: 'traces', label: 'Traces' },
 *   ]}
 * />
 * ```
 * @see {@link https://eui.elastic.co/docs/components/radio-group/|EuiRadioGroup documentation}
 * @see {@link https://eui.elastic.co/docs/components/radio-group.md|EuiRadioGroup documentation as Markdown, for agents}
 */
export const EuiRadioGroup: FunctionComponent<EuiRadioGroupProps> = ({
  options = [],
  idSelected,
  onChange,
  name,
  className,
  disabled,
  compressed,
  legend,
  ...rest
}) => {
  const classes = classNames('euiRadioGroup', className);

  const styles = useEuiMemoizedStyles(euiRadioGroupStyles);
  const cssStyles = [
    styles.euiRadioGroup,
    compressed ? styles.compressed : styles.uncompressed,
  ];

  const radios = options.map((option, index) => {
    const {
      disabled: isOptionDisabled,
      className: optionClass,
      id,
      label,
      ...optionRest
    } = option;
    return (
      <EuiRadio
        className={classNames('euiRadioGroup__item', optionClass)}
        key={index}
        name={name}
        checked={id === idSelected}
        disabled={disabled || isOptionDisabled}
        onChange={onChange.bind(null, id, option.value)}
        id={id}
        label={label}
        {...optionRest}
      />
    );
  });

  if (!!legend) {
    // Be sure to pass down the compressed option to the legend
    legend.compressed = compressed;

    return (
      <EuiFormFieldset
        css={cssStyles}
        className={classes}
        legend={legend}
        {...(rest as EuiFormFieldsetProps)}
      >
        {radios}
      </EuiFormFieldset>
    );
  }

  return (
    <div
      css={cssStyles}
      className={classes}
      {...(rest as HTMLAttributes<HTMLDivElement>)}
    >
      {radios}
    </div>
  );
};
