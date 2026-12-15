/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { FunctionComponent, HTMLAttributes } from 'react';
import classNames from 'classnames';
import { CommonProps } from '../../common';

/**
 * Layout `div` for grouping custom content inside a page header.
 */
export interface EuiPageHeaderSectionProps
  extends CommonProps,
    HTMLAttributes<HTMLDivElement> {}

/**
 * A `div` that groups content inside `EuiPageHeader`, such as the title area or the right side actions.
 *
 * @see {@link https://eui.elastic.co/docs/components/page-header/|EuiPageHeaderSection documentation}
 * @see {@link https://eui.elastic.co/docs/components/page-header.md|EuiPageHeaderSection documentation as Markdown, for agents}
 */
export const EuiPageHeaderSection: FunctionComponent<
  EuiPageHeaderSectionProps
> = ({ children, className, ...rest }) => {
  const classes = classNames('euiPageHeaderSection', className);

  return (
    <div className={classes} {...rest}>
      {children}
    </div>
  );
};
