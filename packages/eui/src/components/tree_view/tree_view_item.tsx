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
  ReactNode,
  Ref,
  memo,
} from 'react';
import classNames from 'classnames';

import { useEuiMemoizedStyles } from '../../services';
import { CommonProps } from '../common';
import { EuiIcon } from '../icon';

import { EuiTreeViewProps } from './tree_view';
import { euiTreeViewItemStyles } from './tree_view_item.styles';

export type EuiTreeViewItemProps = Omit<
  HTMLAttributes<HTMLButtonElement>,
  'id' | 'children'
> &
  CommonProps & {
    /**
     * Sets the `id` of the item button.
     */
    id: string;
    /**
     * Content of the item button, shown after the icon. Long content is truncated.
     */
    label: ReactNode;
    /**
     * Rendered below the button inside the item, typically a nested `EuiTreeView`. Also controls whether `hasArrow` shows an arrow.
     */
    children?: ReactNode;
    /**
     * Optional icon to render. Pass, e.g., `<EuiIcon />` or `<EuiToken />`
     */
    icon?: ReactNode;
    /**
     * Shows an expansion arrow if `children` is set. Otherwise shows blank space of the same size.
     */
    hasArrow?: boolean;
    /**
     * Adds the `euiTreeView__node--active` class to the button to mark it as the active item.
     */
    isActive?: boolean;
    /**
     * Sets `aria-expanded` on the button, flips the arrow direction and styles the item as expanded.
     */
    isExpanded?: boolean;
    /**
     * Use `compressed` for smaller text and icons.
     */
    display?: EuiTreeViewProps['display'];
    /**
     * Ref to the item `<button>` element.
     */
    buttonRef?: Ref<HTMLButtonElement>;
    /**
     * Props passed to the wrapping `<li>`. A `className` is merged with the built-in classes.
     */
    wrapperProps?: HTMLAttributes<HTMLLIElement>;
  };

/**
 * @see {@link https://eui.elastic.co/docs/components/tree-view/|EuiTreeViewItem documentation}
 * @see {@link https://eui.elastic.co/docs/components/tree-view.md|EuiTreeViewItem documentation as Markdown, for agents}
 */
export const EuiTreeViewItem: FunctionComponent<EuiTreeViewItemProps> = memo(
  ({
    id,
    label,
    className,
    children,
    display = 'default',
    icon,
    hasArrow,
    isActive,
    isExpanded,
    buttonRef,
    wrapperProps,
    ...rest
  }) => {
    const styles = useEuiMemoizedStyles(euiTreeViewItemStyles);

    const wrapperClasses = classNames(
      'euiTreeView__node',
      { 'euiTreeView__node--expanded': isExpanded },
      wrapperProps?.className
    );
    const wrapperStyles = [
      styles.li.euiTreeView__node,
      styles.li[display],
      isExpanded && styles.li.expanded,
    ];

    const buttonClasses = classNames('euiTreeView__nodeInner', className, {
      'euiTreeView__node--active': isActive,
    });
    const buttonStyles = [
      styles.button.euiTreeView__nodeInner,
      styles.button[display],
    ];

    const iconStyles = [
      styles.icon.euiTreeView__iconWrapper,
      styles.icon[display],
    ];

    return (
      <li {...wrapperProps} css={wrapperStyles} className={wrapperClasses}>
        <button
          id={id}
          css={buttonStyles}
          className={buttonClasses}
          aria-expanded={isExpanded}
          ref={buttonRef}
          {...rest}
        >
          {hasArrow &&
            (!!children ? (
              <EuiIcon
                className="euiTreeView__expansionArrow"
                size={display === 'compressed' ? 's' : 'm'}
                type={isExpanded ? 'chevronSingleDown' : 'chevronSingleRight'}
                aria-hidden={true}
              />
            ) : (
              <span
                css={iconStyles}
                className="euiTreeView__arrowPlaceholder"
              />
            ))}
          {icon && (
            <span css={iconStyles} className="euiTreeView__iconWrapper">
              {icon}
            </span>
          )}
          <span className="euiTreeView__nodeLabel eui-textTruncate">
            {label}
          </span>
        </button>
        {children}
      </li>
    );
  }
);
EuiTreeViewItem.displayName = 'EuiTreeViewItem';
