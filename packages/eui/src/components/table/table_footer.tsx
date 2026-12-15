/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { FunctionComponent, PropsWithChildren } from 'react';
import { CommonProps } from '../common';

/**
 * Renders the `<tfoot>` of an `EuiTable` with a single `<tr>` wrapping its children, which should be `EuiTableFooterCell` elements.
 *
 * @see {@link https://eui.elastic.co/docs/components/custom-table/|EuiTableFooter documentation}
 * @see {@link https://eui.elastic.co/docs/components/custom-table.md|EuiTableFooter documentation as Markdown, for agents}
 */
export const EuiTableFooter: FunctionComponent<
  PropsWithChildren & CommonProps
> = ({ children, className, ...rest }) => {
  return (
    <tfoot className={className} {...rest}>
      <tr>{children}</tr>
    </tfoot>
  );
};
