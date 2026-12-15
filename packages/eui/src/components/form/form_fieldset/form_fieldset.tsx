/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { HTMLAttributes, FunctionComponent } from 'react';
import { CommonProps } from '../../common';
import { EuiFormLegendProps, EuiFormLegend } from './form_legend';

export interface EuiFormFieldsetProps
  extends CommonProps,
    HTMLAttributes<HTMLFieldSetElement> {
  /**
   * Props for an `EuiFormLegend` rendered as the first child of the fieldset. No legend is rendered when omitted.
   */
  legend?: EuiFormLegendProps;
}

/**
 * A `<fieldset>` that groups related form controls, with an optional legend.
 *
 * @example
 * ```tsx
 * <EuiFormFieldset
 *   legend={{
 *     children: 'form legend',
 *     display: 'visible',
 *     compressed: false,
 *   }}
 * >
 *   <EuiSwitch label="Switch 1" onChange={() => {}} checked={false} />
 *   <EuiSpacer size="s" />
 *   <EuiSwitch label="Switch 2" onChange={() => {}} checked={true} />
 * </EuiFormFieldset>
 * ```
 * @see {@link https://eui.elastic.co/docs/components/form-fieldset/|EuiFormFieldset documentation}
 * @see {@link https://eui.elastic.co/docs/components/form-fieldset.md|EuiFormFieldset documentation as Markdown, for agents}
 */
export const EuiFormFieldset: FunctionComponent<EuiFormFieldsetProps> = ({
  children,
  className,
  legend,
  ...rest
}) => {
  const legendDisplay = !!legend && <EuiFormLegend {...legend} />;

  return (
    <fieldset className={className} {...rest}>
      {legendDisplay}
      {children}
    </fieldset>
  );
};
