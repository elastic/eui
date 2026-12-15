/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, {
  CSSProperties,
  FocusEventHandler,
  forwardRef,
  HTMLAttributes,
  KeyboardEventHandler,
  ReactElement,
  ReactNode,
  Ref,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import classNames from 'classnames';
import { tabbable } from 'tabbable';

import { keys, useEuiMemoizedStyles, useEuiTheme } from '../../../services';
import { CommonProps } from '../../common';
import type { EuiAvatarSize, EuiAvatarType } from '../avatar';

import { euiAvatarSizes } from '../avatar.styles';

import { EuiAvatarContext } from '../avatar_context';
import {
  euiAvatarGroupOverlapAmount,
  euiAvatarGroupStyles,
} from './avatar_group.styles';
import { EuiAvatarGroupSurplus } from './avatar_group_surplus';

/** One face plus the `+N` surplus. */
const MIN_SLOTS = 2;

// Unwrap fragments so `{avatars}` and nested `<>...</>` count as individual children
function flattenAvatarGroupChildren(children: ReactNode): ReactElement[] {
  const result: ReactElement[] = [];
  React.Children.forEach(children, (child) => {
    if (!React.isValidElement(child)) return;
    if (child.type === React.Fragment) {
      result.push(
        ...flattenAvatarGroupChildren(
          (child as ReactElement<{ children: ReactNode }>).props.children
        )
      );
    } else {
      result.push(child);
    }
  });
  return result;
}

export type EuiAvatarGroupProps = CommonProps &
  HTMLAttributes<HTMLDivElement> & {
    /**
     * `EuiAvatar` children to stack. Fragments are flattened.
     * The group sets their size and provides a default type.
     * When there are no avatars and no surplus, the group renders nothing.
     */
    children?: ReactNode;
    /**
     * Accessible name for the group (`aria-label`).
     * Describe what the avatars represent, e.g. `"Assignees"`.
     */
    legend: string;
    /**
     * Size of every avatar in the group, including the surplus indicator.
     * Takes precedence over `size` set on individual avatars.
     * @default m
     */
    size?: EuiAvatarSize;
    /**
     * Shape applied to every avatar (and the surplus) that does not set its own `type`.
     * @default user
     */
    type?: EuiAvatarType;
    /**
     * Total number of avatars represented by the group, including those omitted
     * from `children`. Defaults to the number of children and cannot be lower
     * than that count.
     */
    total?: number;
    /**
     * Maximum number of slots, including the `+N` surplus. When there are more
     * avatars than slots, the last slot shows the remaining count.
     * Values below 2 are treated as 2.
     * @default 4
     */
    max?: number;
    /**
     * Keeps the stack collapsed on hover and keyboard focus.
     * Use it in tight containers where the expanded stack could extend past
     * the container edge. Avatar tooltips still appear on hover.
     * While expansion is on, the group is a single Tab stop unless a child is
     * already focusable, and Escape collapses the stack until focus leaves.
     * @default false
     */
    disableExpand?: boolean;
  };

/**
 * @see {@link https://eui.elastic.co/docs/components/display/avatar/|EuiAvatar documentation}
 */
export const EuiAvatarGroup = forwardRef(
  (
    {
      children,
      className,
      legend,
      size = 'm',
      type = 'user',
      total,
      max = 4,
      disableExpand = false,
      style,
      onKeyDown,
      onBlur,
      ...rest
    }: EuiAvatarGroupProps,
    ref: Ref<HTMLDivElement>
  ) => {
    const euiThemeContext = useEuiTheme();
    const styles = useEuiMemoizedStyles(euiAvatarGroupStyles);

    const avatars = useMemo(
      () => flattenAvatarGroupChildren(children),
      [children]
    );

    const maxSlots = Math.max(Math.floor(max), MIN_SLOTS);
    const resolvedTotal = Math.max(total ?? avatars.length, avatars.length);
    const hasOverflow = resolvedTotal > maxSlots;
    const visibleAvatarCount = hasOverflow
      ? maxSlots - 1
      : Math.min(avatars.length, maxSlots);
    const visibleAvatars = avatars.slice(0, visibleAvatarCount);
    const surplusCount = resolvedTotal - visibleAvatars.length;
    const itemCount = visibleAvatars.length + (surplusCount > 0 ? 1 : 0);
    const isExpandable = !disableExpand && itemCount > 1;
    const avatarSize = euiAvatarSizes(euiThemeContext)[size];
    const overlapAmount = euiAvatarGroupOverlapAmount(euiThemeContext, size);

    const bodyRef = useRef<HTMLDivElement>(null);
    const [hasTabbableChild, setHasTabbableChild] = useState(false);
    useEffect(() => {
      setHasTabbableChild(
        !!bodyRef.current && tabbable(bodyRef.current).length > 0
      );
    }, [avatars, visibleAvatarCount]);
    const isFocusable = isExpandable && !hasTabbableChild;

    const [isCollapsed, setIsCollapsed] = useState(false);

    const handleKeyDown: KeyboardEventHandler<HTMLDivElement> = (event) => {
      onKeyDown?.(event);
      if (event.key === keys.ESCAPE && isExpandable && !isCollapsed) {
        event.preventDefault();
        event.stopPropagation();
        setIsCollapsed(true);
      }
    };

    const handleBlur: FocusEventHandler<HTMLDivElement> = (event) => {
      onBlur?.(event);
      if (!event.currentTarget.contains(event.relatedTarget)) {
        setIsCollapsed(false);
      }
    };

    const classes = classNames(
      'euiAvatarGroup',
      { 'euiAvatarGroup-isExpandable': isExpandable },
      className
    );
    const cssStyles = [
      styles.euiAvatarGroup,
      styles.overlapped,
      isExpandable && styles.isExpandable,
      isExpandable && !isCollapsed && styles.expandOnInteraction,
      isFocusable && styles.isFocusable,
    ];
    const inlineStyles = {
      '--euiAvatarGroup-size': avatarSize,
      '--euiAvatarGroup-overlap': overlapAmount,
      '--euiAvatarGroup-count': itemCount,
      ...style,
    } as CSSProperties;

    const contextValue = useMemo(() => ({ size, type }), [size, type]);

    if (itemCount === 0) {
      return null;
    }

    return (
      <EuiAvatarContext.Provider value={contextValue}>
        {/* eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions */}
        <div
          ref={ref}
          className={classes}
          css={cssStyles}
          tabIndex={isFocusable ? 0 : undefined}
          onKeyDown={handleKeyDown}
          onBlur={handleBlur}
          {...rest}
          role="group"
          aria-label={legend}
          style={inlineStyles}
        >
          <div
            ref={bodyRef}
            className="euiAvatarGroup__body"
            css={styles.euiAvatarGroup__body}
          >
            {visibleAvatars.map((avatar, index) => (
              <div
                key={avatar.key ?? index}
                className="euiAvatarGroup__item"
                css={styles.euiAvatarGroup__item}
                style={
                  {
                    ['--euiAvatarGroup-index' as string]: index,
                  } as CSSProperties
                }
              >
                {avatar}
              </div>
            ))}
            {surplusCount > 0 && (
              <div
                className="euiAvatarGroup__item"
                css={styles.euiAvatarGroup__item}
                style={
                  {
                    ['--euiAvatarGroup-index' as string]: visibleAvatars.length,
                  } as CSSProperties
                }
              >
                <EuiAvatarGroupSurplus
                  count={surplusCount}
                  size={size}
                  type={type}
                />
              </div>
            )}
          </div>
        </div>
      </EuiAvatarContext.Provider>
    );
  }
);

EuiAvatarGroup.displayName = 'EuiAvatarGroup';
