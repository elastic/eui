/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { FunctionComponent, ReactNode, HTMLAttributes } from 'react';
import { CommonProps } from '../common';

export type EuiTableHeaderProps = CommonProps &
  HTMLAttributes<HTMLElement> & {
    /**
     * Header cells. Use `td` or `th` elements by default, or `tr` elements when `wrapWithTableRow` is `false`.
     */
    children?: ReactNode;
    /**
     * Wraps the children in a `<tr>`. Set to `false` to render them directly inside `<thead>`, for example to provide your own rows.
     */
    wrapWithTableRow?: boolean;
  };

/**
 * Renders the `<thead>` of an `EuiTable`.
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
 * @see {@link https://eui.elastic.co/docs/components/custom-table/|EuiTableHeader documentation}
 * @see {@link https://eui.elastic.co/docs/components/custom-table.md|EuiTableHeader documentation as Markdown, for agents}
 */
export const EuiTableHeader: FunctionComponent<EuiTableHeaderProps> = ({
  children,
  className,
  wrapWithTableRow = true,
  ...rest
}) => {
  return (
    <thead className={className} {...rest}>
      {wrapWithTableRow ? <tr>{children}</tr> : children}
    </thead>
  );
};
