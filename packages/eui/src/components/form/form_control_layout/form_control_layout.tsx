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
  ReactElement,
  ReactNode,
  useMemo,
} from 'react';
import classNames from 'classnames';

import { useEuiMemoizedStyles } from '../../../services';
import { CommonProps } from '../../common';

import { EuiFormLabel } from '../form_label';
import { useFormContext } from '../eui_form_context';
import { getIconAffordanceStyles, isRightSideIcon } from './_num_icons';
import {
  EuiFormControlLayoutIcons,
  EuiFormControlLayoutIconsProps,
} from './form_control_layout_icons';
import {
  euiFormControlLayoutStyles,
  euiFormControlLayoutSideNodeStyles,
} from './form_control_layout.styles';
import { EuiFormAppend, EuiFormPrepend } from './append_prepend';
import { EuiFormControlLayoutContextProvider } from './form_control_layout_context';

type StringOrReactElement = string | ReactElement;
type PrependAppendType = StringOrReactElement | StringOrReactElement[];

export type EuiFormControlLayoutProps = CommonProps &
  HTMLAttributes<HTMLDivElement> & {
    /**
     * Creates an input group with element(s) coming before children.
     * `string` | `ReactElement` or an array of these
     */
    prepend?: PrependAppendType;
    /**
     * Creates an input group with element(s) coming after children.
     * `string` | `ReactElement` or an array of these
     */
    append?: PrependAppendType;
    /**
     * The form control to wrap, such as an input or a select.
     */
    children?: ReactNode;
    /**
     * Icon shown inside the control. Pass an icon type, or an object with `type` and `side` (`left` by default, or `right`) to place it.
     */
    icon?: EuiFormControlLayoutIconsProps['icon'];
    /**
     * Determines whether icons are absolutely or statically rendered. For single inputs,
     * absolute rendering is typically preferred.
     * @default absolute
     */
    iconsPosition?: EuiFormControlLayoutIconsProps['iconsPosition'];
    /**
     * Shows a clear button on the right side of the control. Accepts button props such as `onClick` to handle the click.
     */
    clear?: EuiFormControlLayoutIconsProps['clear'];
    /**
     * Expand to fill 100% of the parent.
     * Defaults to `fullWidth` prop of `<EuiForm>`.
     * @default false
     */
    fullWidth?: boolean;
    /**
     * Shows a loading spinner on the right side of the control.
     */
    isLoading?: boolean;
    /**
     * Applies disabled styling to the control and its prepend and append nodes, and hides the dropdown icon. Disable the wrapped control separately.
     */
    isDisabled?: boolean;
    /**
     * Adds a class to the layout's root element.
     */
    className?: string;
    /**
     * Reduces the height of the control and its prepend and append nodes.
     */
    compressed?: boolean;
    /**
     * Applies read-only styling to the control and its prepend and append nodes, and hides the dropdown icon. Make the wrapped control read-only separately.
     */
    readOnly?: boolean;
    /**
     * Shows an invalid icon on the right side of the control.
     */
    isInvalid?: boolean;
    /**
     * Controls the adding of and visibility of a down arrow icon. Pass an object
     * to configure the icon as an interactive button.
     */
    isDropdown?: EuiFormControlLayoutIconsProps['isDropdown'];
    /**
     * The `id` of the input. String `prepend` and `append` labels use it as their `htmlFor`.
     */
    inputId?: string;
    /**
     * Allows passing optional additional props to `.euiFormControlLayout__childrenWrapper`
     */
    wrapperProps?: CommonProps & HTMLAttributes<HTMLDivElement>;
  };

/**
 * Wraps a form control to add icons, a clear button, loading and invalid states, and prepend or append nodes.
 *
 * @example
 * ```tsx
 * <EuiFormControlLayout
 *   icon={{
 *     type: 'faceHappy',
 *     side: 'right',
 *   }}
 *   clear={{
 *     size: 'm',
 *   }}
 * >
 *   <EuiFieldText
 *     controlOnly
 *     aria-label="EuiFormControlLayout icon and clear API demo"
 *   />
 * </EuiFormControlLayout>
 * ```
 * @see {@link https://eui.elastic.co/docs/components/form-control-layout/|EuiFormControlLayout documentation}
 * @see {@link https://eui.elastic.co/docs/components/form-control-layout.md|EuiFormControlLayout documentation as Markdown, for agents}
 */
export const EuiFormControlLayout: FunctionComponent<
  EuiFormControlLayoutProps & {
    /**
     * Internal prop used by `EuiFormControlLayoutDelimited`. Renders the layout as a group.
     * @internal
     */
    isDelimited?: boolean;
  }
> = (props) => {
  const { defaultFullWidth } = useFormContext();
  const {
    inputId,
    className,
    children,
    icon,
    iconsPosition = 'absolute',
    clear,
    isDropdown,
    isLoading,
    isInvalid,
    isDisabled,
    readOnly,
    compressed,
    prepend,
    append,
    isDelimited,
    wrapperProps,
    fullWidth = defaultFullWidth,
    ...rest
  } = props;

  const isGroup = !!(prepend || append || isDelimited);

  const classes = classNames(
    'euiFormControlLayout',
    {
      'euiFormControlLayout--group': isGroup && !isDelimited,
      'euiFormControlLayout-isDisabled': isDisabled,
      'euiFormControlLayout-readOnly': readOnly,
    },
    className
  );

  const styles = useEuiMemoizedStyles(euiFormControlLayoutStyles);

  const cssStyles = [
    styles.euiFormControlLayout,
    compressed ? styles.compressed : styles.uncompressed,
    fullWidth ? styles.fullWidth : styles.formWidth,
    ...(isGroup
      ? [
          styles.group.group,
          compressed ? styles.group.compressed : styles.group.uncompressed,
          (isDisabled || readOnly) && styles.group.disabled,
        ]
      : []),
  ];

  const childrenWrapperStyles = [
    styles.children.euiFormControlLayout__childrenWrapper,
    isGroup && styles.children.inGroup,
    wrapperProps?.css,
  ];

  const hasDropdownIcon = !readOnly && !isDisabled && isDropdown;
  const hasRightIcon = isRightSideIcon(icon);
  const hasLeftIcon = icon && !hasRightIcon;
  const hasRightIcons =
    hasRightIcon || clear || isLoading || isInvalid || hasDropdownIcon;

  const iconAffordanceStyles = useMemo(() => {
    if (iconsPosition === 'static') return; // Static icons don't need padding affordance

    return getIconAffordanceStyles({
      icon,
      clear,
      isInvalid,
      isLoading,
      isDropdown: hasDropdownIcon,
    });
  }, [iconsPosition, icon, clear, isInvalid, isLoading, hasDropdownIcon]);

  const sideNodeCommonProps = {
    inputId: inputId,
    compressed: compressed,
    isDisabled: isDisabled,
    readOnly: readOnly,
  };

  return (
    <div css={cssStyles} className={classes} {...rest}>
      <EuiFormControlLayoutContextProvider
        value={{
          compressed: !!compressed,
          inputId,
          isDisabled: isDisabled,
          isInvalid: isInvalid,
          readOnly: readOnly,
          isLoading: isLoading,
        }}
      >
        <EuiFormControlLayoutSideNodes
          side="prepend"
          nodes={prepend}
          {...sideNodeCommonProps}
        />
        <div
          {...wrapperProps}
          css={childrenWrapperStyles}
          className={classNames(
            'euiFormControlLayout__childrenWrapper',
            wrapperProps?.className
          )}
          style={{ ...iconAffordanceStyles, ...wrapperProps?.style }}
        >
          {hasLeftIcon && (
            <EuiFormControlLayoutIcons
              side="left"
              icon={icon}
              iconsPosition={iconsPosition}
              compressed={compressed}
              isDisabled={isDisabled}
            />
          )}

          {children}

          {hasRightIcons && (
            <EuiFormControlLayoutIcons
              side="right"
              icon={hasRightIcon ? icon : undefined}
              iconsPosition={iconsPosition}
              compressed={compressed}
              clear={clear}
              isLoading={isLoading}
              isInvalid={isInvalid}
              isDropdown={hasDropdownIcon}
              isDisabled={isDisabled}
            />
          )}
        </div>
        <EuiFormControlLayoutSideNodes
          side="append"
          nodes={append}
          {...sideNodeCommonProps}
        />
      </EuiFormControlLayoutContextProvider>
    </div>
  );
};

/**
 * Internal subcomponent utility for prepend/append nodes
 */
const EuiFormControlLayoutSideNodes: FunctionComponent<{
  side: 'append' | 'prepend';
  nodes?: PrependAppendType; // For some bizarre reason if you make this the `children` prop instead, React doesn't properly override cloned keys :|
  inputId?: string;
  compressed?: boolean;
  isDisabled?: boolean;
  readOnly?: boolean;
}> = (props) => {
  const { side, nodes, inputId, compressed, isDisabled, readOnly } = props;

  const className = `euiFormControlLayout__${side}`;
  const styles = useEuiMemoizedStyles(euiFormControlLayoutSideNodeStyles);
  const cssStyles = [
    styles.euiFormControlLayout__side,
    compressed
      ? [styles.compressed.compressed, styles.compressed[side]]
      : [styles.uncompressed.uncompressed, styles.uncompressed[side]],
    isDisabled && styles.disabled,
    readOnly && styles.readOnly,
  ];

  if (!nodes) return null;

  let content;

  const AppendOrPrepend = side === 'append' ? EuiFormAppend : EuiFormPrepend;

  if (Array.isArray(nodes)) {
    if (nodes.length === 0) return null;

    content = React.Children.map(nodes, (node) =>
      typeof node === 'string' ? (
        <EuiFormLabel htmlFor={inputId}>{node}</EuiFormLabel>
      ) : (
        node
      )
    );
  } else if (typeof nodes === 'string') {
    content = (
      <AppendOrPrepend
        inputId={inputId}
        compressed={compressed}
        label={nodes}
      />
    );
  } else {
    content = nodes;
  }

  return (
    <div css={cssStyles} className={className}>
      {content}
    </div>
  );
};
