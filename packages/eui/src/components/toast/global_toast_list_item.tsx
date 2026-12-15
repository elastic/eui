/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import { FunctionComponent, ReactElement } from 'react';
import classNames from 'classnames';
import { useEuiMemoizedStyles, cloneElementWithCss } from '../../services';
import { CommonProps } from '../common';
import { euiGlobalToastListItemStyles } from './global_toast_list.styles';

export interface EuiGlobalToastListItemProps extends CommonProps {
  /**
   * Fades the item out. Set while the toast is being removed.
   */
  isDismissed?: boolean;
  /**
   * The element to wrap. It receives the item class name and styles. Renders nothing when omitted.
   */
  children?: ReactElement;
}

/**
 * Applies the item styles and fade-out to a single child inside `EuiGlobalToastList`.
 *
 * @see {@link https://eui.elastic.co/docs/components/global-toast-list/|EuiGlobalToastListItem documentation}
 * @see {@link https://eui.elastic.co/docs/components/global-toast-list.md|EuiGlobalToastListItem documentation as Markdown, for agents}
 */
export const EuiGlobalToastListItem: FunctionComponent<
  EuiGlobalToastListItemProps
> = ({ children, className, isDismissed }) => {
  const styles = useEuiMemoizedStyles(euiGlobalToastListItemStyles);

  if (!children) return null;

  const cssStyles = [
    styles.euiGlobalToastListItem,
    isDismissed && styles.dismissed,
  ];
  const classes = classNames(
    'euiGlobalToastListItem',
    children.props.className,
    className
  );

  return cloneElementWithCss(children, {
    ...children.props,
    ...{ className: classes, css: cssStyles },
  });
};
