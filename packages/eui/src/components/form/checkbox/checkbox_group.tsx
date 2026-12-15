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
import { EuiCheckbox, EuiCheckboxProps } from './checkbox';
import { euiCheckboxGroupStyles } from './checkbox_group.styles';

export interface EuiCheckboxGroupOption
  extends Omit<EuiCheckboxProps, 'checked' | 'onChange'> {
  id: string;
}

export interface EuiCheckboxGroupIdToSelectedMap {
  [id: string]: boolean;
}

// Must omit inherit `onChange` properties or else TS complains when applying to the EuiRadio
type AsDivProps = Omit<HTMLAttributes<HTMLDivElement>, 'onChange'>;
type WithLegendProps = Omit<EuiFormFieldsetProps, 'onChange'> & {
  /**
   * If the individual labels for each checkbox do not provide a sufficient description, add a legend.
   * Wraps the group in a `EuiFormFieldset` which adds an `EuiFormLegend` for titling the whole group.
   * Accepts an `EuiFormLegendProps` shape.
   */
  legend?: EuiFormLegendProps;
};

export type EuiCheckboxGroupProps = CommonProps & {
  /**
   * Checkboxes to render, in order. Each option takes `EuiCheckbox` props, except `checked` and `onChange`, and needs a unique `id`.
   */
  options: EuiCheckboxGroupOption[];
  /**
   * Maps each option `id` to its checked state. Options missing from the map are unchecked.
   */
  idToSelectedMap: EuiCheckboxGroupIdToSelectedMap;
  /**
   * Called with the `id` of the option whose checkbox the user toggled. Update `idToSelectedMap` to reflect the change.
   */
  onChange: (optionId: string) => void;
  /**
   * Tightens up the spacing between checkbox rows
   */
  compressed?: boolean;
  /**
   * Disables every checkbox. Options can also be disabled individually with their own `disabled`.
   */
  disabled?: boolean;
} & ExclusiveUnion<AsDivProps, WithLegendProps>;

/**
 * A group of related checkboxes, rendered from a list of options and a map of their checked state.
 *
 * @example
 * ```tsx
 * const [idToSelectedMap, setIdToSelectedMap] = useState<
 *   Record<string, boolean>
 * >({ logs: true });
 *
 * <EuiCheckboxGroup
 *   idToSelectedMap={idToSelectedMap}
 *   legend={{ children: 'Data to ship' }}
 *   onChange={(id) =>
 *     setIdToSelectedMap({ ...idToSelectedMap, [id]: !idToSelectedMap[id] })
 *   }
 *   options={[
 *     { id: 'logs', label: 'Logs' },
 *     { id: 'metrics', label: 'Metrics' },
 *     { id: 'traces', label: 'Traces' },
 *   ]}
 * />
 * ```
 * @see {@link https://eui.elastic.co/docs/components/checkbox-group/|EuiCheckboxGroup documentation}
 * @see {@link https://eui.elastic.co/docs/components/checkbox-group.md|EuiCheckboxGroup documentation as Markdown, for agents}
 */
export const EuiCheckboxGroup: FunctionComponent<EuiCheckboxGroupProps> = ({
  options = [],
  idToSelectedMap = {},
  onChange,
  className,
  disabled,
  compressed,
  legend,
  ...rest
}) => {
  const classes = classNames('euiCheckboxGroup', className);

  const styles = useEuiMemoizedStyles(euiCheckboxGroupStyles);
  const cssStyles = [
    styles.euiCheckboxGroup,
    compressed ? styles.compressed : styles.uncompressed,
  ];

  const checkboxes = options.map((option, index) => {
    const {
      disabled: isOptionDisabled,
      className: optionClass,
      ...optionRest
    } = option;
    return (
      <EuiCheckbox
        className={classNames('euiCheckboxGroup__item', optionClass)}
        key={index}
        checked={idToSelectedMap[option.id]}
        disabled={disabled || isOptionDisabled}
        onChange={onChange.bind(null, option.id)}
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
        {checkboxes}
      </EuiFormFieldset>
    );
  }

  return (
    <div
      css={cssStyles}
      className={classes}
      {...(rest as HTMLAttributes<HTMLDivElement>)}
    >
      {checkboxes}
    </div>
  );
};
