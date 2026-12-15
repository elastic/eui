/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { FunctionComponent, PropsWithChildren, Ref } from 'react';
import { CommonProps } from '../common';

export type EuiTableBodyProps = PropsWithChildren &
  CommonProps & {
    /**
     * Ref to the `<tbody>` element.
     */
    bodyRef?: Ref<HTMLTableSectionElement>;
  };

/**
 * Renders the `<tbody>` of an `EuiTable`. Its children should be `EuiTableRow` elements.
 *
 * @example
 * ```tsx
 * <EuiTable>
 *   <EuiTableHeader>
 *     <EuiTableHeaderCell>Name</EuiTableHeaderCell>
 *     <EuiTableHeaderCell align="right">Size</EuiTableHeaderCell>
 *   </EuiTableHeader>
 *   <EuiTableBody>
 *     <EuiTableRow>
 *       <EuiTableRowCell mobileOptions={{ header: 'Name' }}>
 *         report.pdf
 *       </EuiTableRowCell>
 *       <EuiTableRowCell align="right" mobileOptions={{ header: 'Size' }}>
 *         2 MB
 *       </EuiTableRowCell>
 *     </EuiTableRow>
 *     <EuiTableRow>
 *       <EuiTableRowCell mobileOptions={{ header: 'Name' }}>
 *         notes.txt
 *       </EuiTableRowCell>
 *       <EuiTableRowCell align="right" mobileOptions={{ header: 'Size' }}>
 *         12 KB
 *       </EuiTableRowCell>
 *     </EuiTableRow>
 *   </EuiTableBody>
 * </EuiTable>
 * ```
 * @see {@link https://eui.elastic.co/docs/components/custom-table/|EuiTableBody documentation}
 * @see {@link https://eui.elastic.co/docs/components/custom-table.md|EuiTableBody documentation as Markdown, for agents}
 */
export const EuiTableBody: FunctionComponent<EuiTableBodyProps> = ({
  children,
  className,
  bodyRef,
  ...rest
}) => {
  return (
    <tbody className={className} ref={bodyRef} {...rest}>
      {children}
    </tbody>
  );
};
