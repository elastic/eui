/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, {
  FunctionComponent,
  HTMLAttributes,
  CSSProperties,
  useMemo,
} from 'react';
import classNames from 'classnames';

import { useEuiMemoizedStyles, cloneElementWithCss } from '../../services';
import { logicalStyle } from '../../global_styling';
import { CommonProps } from '../common';

import { EuiListGroupItem, EuiListGroupItemProps } from './list_group_item';
import { euiListGroupStyles } from './list_group.styles';

export type EuiListGroupProps = CommonProps &
  Omit<HTMLAttributes<HTMLUListElement>, 'color'> & {
    /**
     * Adds a border around the list.
     */
    bordered?: boolean;

    /**
     * Items to render in the group, each an {@link EuiListGroupItem} props object. Takes precedence over `children`.
     */
    listItems?: EuiListGroupItemProps[];

    /**
     * Default color for all items. Items inherit it unless they set their own `color`.
     * @default text
     */
    color?: EuiListGroupItemProps['color'];

    /**
     * Sets the max-width of the list. Use `true` for the default width, `false` for no limit, or a number or CSS string for a custom width.
     */
    maxWidth?: boolean | CSSProperties['maxWidth'];

    /**
     * Shows a tooltip with the item label on every item. Items can override it with their own `showToolTip`.
     */
    showToolTips?: boolean;

    /**
     * Wraps long item labels onto multiple lines instead of truncating them. Applies to `listItems` only.
     */
    wrapText?: boolean;
    /**
     * Sets `aria-labelledby` on the list to the ID of the element that labels it.
     */
    ariaLabelledby?: string;
  };

/**
 * A vertical list of text, link or button items, optionally with icons and extra actions.
 *
 * @example
 * ```tsx
 * <EuiListGroup>
 *   <EuiListGroupItem label="First item" />
 *   <EuiListGroupItem label="Second item" />
 *   <EuiListGroupItem label="Third item" isActive />
 *   <EuiListGroupItem label="Fourth item" isDisabled />
 * </EuiListGroup>
 * ```
 * @see {@link https://eui.elastic.co/docs/components/list-group/|EuiListGroup documentation}
 * @see {@link https://eui.elastic.co/docs/components/list-group.md|EuiListGroup documentation as Markdown, for agents}
 */
export const EuiListGroup: FunctionComponent<EuiListGroupProps> = ({
  children,
  className,
  listItems,
  style,
  bordered = false,
  wrapText = false,
  maxWidth = true,
  showToolTips = false,
  color = 'text',
  ariaLabelledby,
  ...rest
}) => {
  const classes = classNames('euiListGroup', className);
  const styles = useEuiMemoizedStyles(euiListGroupStyles);
  const cssStyles = [
    styles.euiListGroup,
    bordered && styles.bordered,
    maxWidth === true && styles.maxWidthDefault,
  ];

  const maxWidthStyle = useMemo(() => {
    if (maxWidth && maxWidth !== true) {
      return logicalStyle('max-width', maxWidth);
    }
  }, [maxWidth]);

  const renderedListItems = useMemo(() => {
    if (listItems && listItems.length) {
      return listItems.map((item, index) => (
        <EuiListGroupItem
          key={`title-${index}`}
          showToolTip={showToolTips}
          wrapText={wrapText}
          // we're passing the parent `color` and `size` down to the children
          // so that they can inherit it if they don't have one
          color={color}
          {...item}
        />
      ));
    }
  }, [listItems, color, wrapText, showToolTips]);

  const listItemsOrChildren =
    renderedListItems ||
    // Note that there's no point in memoizing `children`, as JSX changes every rerender
    React.Children.map(children, (child) => {
      if (React.isValidElement(child)) {
        return cloneElementWithCss(child, {
          // we're passing the parent `color` and `size` down to the children
          // so that they can inherit it if they don't have one
          color: color,
          ...(showToolTips && { showToolTip: true }),
          ...child.props,
        });
      }
    });

  return (
    <ul
      className={classes}
      css={cssStyles}
      style={{ ...style, ...maxWidthStyle }}
      aria-labelledby={ariaLabelledby}
      {...rest}
    >
      {listItemsOrChildren}
    </ul>
  );
};
