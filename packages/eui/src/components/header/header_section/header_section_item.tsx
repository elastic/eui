/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { FunctionComponent, ReactNode } from 'react';
import classNames from 'classnames';

import { useEuiMemoizedStyles } from '../../../services';
import { CommonProps } from '../../common';

import { euiHeaderSectionItemStyles } from './header_section_item.styles';

export type EuiHeaderSectionItemProps = CommonProps & {
  /**
   * Content of the item. When empty, nothing is rendered.
   */
  children?: ReactNode;
};

/**
 * Wrapper for a single item inside an {@link EuiHeaderSection}, typically a button, link or menu.
 *
 * @see {@link https://eui.elastic.co/docs/components/header/|EuiHeaderSectionItem documentation}
 * @see {@link https://eui.elastic.co/docs/components/header.md|EuiHeaderSectionItem documentation as Markdown, for agents}
 */
export const EuiHeaderSectionItem: FunctionComponent<
  EuiHeaderSectionItemProps
> = ({ children, className, ...rest }) => {
  const styles = useEuiMemoizedStyles(euiHeaderSectionItemStyles);

  const classes = classNames('euiHeaderSectionItem', className);

  // we check if there is any children and if not, we don't render anything
  return children ? (
    <div className={classes} css={styles.euiHeaderSectionItem} {...rest}>
      {children}
    </div>
  ) : null;
};
