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
import { CommonProps } from '../../common';

import type { EuiTableProps } from '../table';
import { useIsEuiTableResponsive } from './responsive_context';
import { euiTableHeaderMobileStyles } from './table_header_mobile.styles';
import { useComponentDefaults } from '../../provider/component_defaults';

/**
 * Header bar shown above the cards in the responsive layout, typically holding sort and select-all controls. Renders nothing above the responsive breakpoint.
 *
 * @see {@link https://eui.elastic.co/docs/components/custom-table/|EuiTableHeaderMobile documentation}
 * @see {@link https://eui.elastic.co/docs/components/custom-table.md|EuiTableHeaderMobile documentation as Markdown, for agents}
 */
export const EuiTableHeaderMobile: FunctionComponent<
  CommonProps &
    HTMLAttributes<HTMLDivElement> &
    Pick<EuiTableProps, 'responsiveBreakpoint'>
> = ({
  children,
  className,
  responsiveBreakpoint: responsiveBreakpointProp,
  ...rest
}) => {
  const responsiveBreakpointDefault =
    useComponentDefaults().EuiTable?.responsiveBreakpoint;
  const responsiveBreakpoint =
    responsiveBreakpointProp ?? responsiveBreakpointDefault;
  const isResponsive = useIsEuiTableResponsive(responsiveBreakpoint);

  const styles = useEuiMemoizedStyles(euiTableHeaderMobileStyles);
  const classes = classNames('euiTableHeaderMobile', className);

  if (!isResponsive) {
    return null;
  }

  return (
    <div className={classes} css={styles.euiTableHeaderMobile} {...rest}>
      {children}
    </div>
  );
};
