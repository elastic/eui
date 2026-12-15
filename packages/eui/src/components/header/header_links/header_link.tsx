/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { FunctionComponent } from 'react';
import classNames from 'classnames';

import { EuiButtonEmpty, EuiButtonEmptyProps } from '../../button';

export type EuiHeaderLinkProps = EuiButtonEmptyProps & {
  /**
   * Marks the link as the current one and colors it `primary` instead of `text`. An explicit `color` takes precedence.
   */
  isActive?: boolean;
};

/**
 * Link-styled button for use inside `EuiHeaderLinks`. Wraps `EuiButtonEmpty` with `size="s"` by default.
 *
 * @example
 * ```tsx
 * <EuiHeader
 *   sections={[
 *     {
 *       items: [<EuiHeaderLogo href="#" aria-label="Go to home page" />],
 *       breadcrumbs: [{ text: 'Management', href: '#' }, { text: 'Users' }],
 *     },
 *     {
 *       items: [
 *         <EuiHeaderLinks>
 *           <EuiHeaderLink>Docs</EuiHeaderLink>
 *           <EuiHeaderLink>Support</EuiHeaderLink>
 *         </EuiHeaderLinks>,
 *       ],
 *     },
 *   ]}
 * />
 * ```
 * @see {@link https://eui.elastic.co/docs/components/header/|EuiHeaderLink documentation}
 * @see {@link https://eui.elastic.co/docs/components/header.md|EuiHeaderLink documentation as Markdown, for agents}
 */
export const EuiHeaderLink: FunctionComponent<EuiHeaderLinkProps> = ({
  isActive,
  className,
  size = 's',
  ...rest
}) => {
  const classes = classNames(
    'euiHeaderLink',
    { 'euiHeaderLink-isActive': isActive },
    className
  );

  return (
    <EuiButtonEmpty
      className={classes}
      color={isActive ? 'primary' : 'text'}
      size={size}
      {...rest}
    />
  );
};
