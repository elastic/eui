/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, {
  FunctionComponent,
  ReactNode,
  useEffect,
  useRef,
  useState,
} from 'react';
import classNames from 'classnames';
import { tabbable } from 'tabbable';

import {
  EuiRadio,
  EuiRadioProps,
  EuiCheckbox,
  EuiCheckboxProps,
} from '../../form';
import { EuiSplitPanel } from '../../panel';
import { _EuiSplitPanelOuterProps } from '../../panel/split_panel';
import { useEuiMemoizedStyles } from '../../../services';
import { euiCheckableCardStyles } from './checkable_card.styles';

interface EuiCheckableCardBaseProps {
  /**
   * Required. Set on the input, linked to the label with `htmlFor`, and used for the `${id}-details` element that describes the card.
   */
  id: string;
  /**
   * Label content next to the control. Clicking it selects the card.
   */
  label: ReactNode;
  /**
   * Adds a shadow to the card. Only applies when `hasBorder` is `false`.
   */
  hasShadow?: _EuiSplitPanelOuterProps['hasShadow'];
  /**
   * Adds a slight 1px border around the card. Set to `false` to use `hasShadow` instead.
   */
  hasBorder?: _EuiSplitPanelOuterProps['hasBorder'];
}

// if `checkableType` is left out or set to 'radio', use EuiRadioProps
interface EuiCheckableCardAsRadioProps
  extends Omit<EuiRadioProps, 'compressed'> {
  /**
   * Renders the card as a radio button (default) or a checkbox. The other props then follow `EuiRadio` or `EuiCheckbox`.
   */
  checkableType?: 'radio';
}

// if `checkableType` is set to 'checkbox', use EuiCheckboxProps
interface EuiCheckableCardAsCheckboxProps
  extends Omit<EuiCheckboxProps, 'compressed'> {
  /**
   * Renders the card as a radio button (default) or a checkbox. The other props then follow `EuiRadio` or `EuiCheckbox`.
   */
  checkableType: 'checkbox';
}

export type EuiCheckableCardProps = Omit<
  EuiCheckableCardAsCheckboxProps | EuiCheckableCardAsRadioProps,
  'label' | 'id'
> &
  EuiCheckableCardBaseProps;
/**
 * A card with a radio button or checkbox that selects it when clicked.
 *
 * @example
 * ```tsx
 * <EuiCheckableCard
 *   checkableType="checkbox"
 *   id="checkable-card-documentation"
 *   label="Example option"
 *   onChange={() => {}}
 *   value="checkbox1"
 * />
 * ```
 * @see {@link https://eui.elastic.co/docs/components/checkable-card/|EuiCheckableCard documentation}
 * @see {@link https://eui.elastic.co/docs/components/checkable-card.md|EuiCheckableCard documentation as Markdown, for agents}
 */
export const EuiCheckableCard: FunctionComponent<EuiCheckableCardProps> = ({
  children,
  className,
  css,
  checkableType = 'radio',
  label,
  labelProps,
  name,
  checked,
  disabled,
  hasShadow,
  hasBorder = true,
  ...rest
}) => {
  const styles = useEuiMemoizedStyles(euiCheckableCardStyles);
  const baseStyles = [
    styles.euiCheckableCard,
    checked && !disabled && styles.isChecked,
    css,
  ];
  const labelStyles = [
    styles.label.euiCheckableCard__label,
    disabled && styles.label.isDisabled,
  ];
  const childStyles = [styles.euiCheckableCard__children];

  const { id } = rest;
  const labelEl = useRef<HTMLLabelElement>(null);
  const inputEl = useRef<HTMLInputElement>(null);
  const childrenWrapperEl = useRef<HTMLDivElement>(null);

  const classes = classNames('euiCheckableCard', className);

  const [hasInteractiveChildren, setHasInteractiveChildren] = useState(false);

  useEffect(() => {
    const interactiveElements = childrenWrapperEl.current
      ? tabbable(childrenWrapperEl.current)
      : [];
    setHasInteractiveChildren(interactiveElements.length > 0);
  }, [children, childrenWrapperEl]);

  let checkableElement;
  if (checkableType === 'radio') {
    checkableElement = (
      <EuiRadio
        name={name}
        checked={checked}
        disabled={disabled}
        {...(rest as EuiRadioProps)}
      />
    );
  } else {
    checkableElement = (
      <EuiCheckbox
        inputRef={inputEl}
        name={name}
        checked={checked}
        disabled={disabled}
        {...rest}
      />
    );
  }

  const labelClasses = classNames('euiCheckableCard__label');

  const onChangeAffordance = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!labelEl.current || e.target === inputEl.current) return;
    labelEl.current.click();
  };

  const onChildrenClick = () => {
    if (hasInteractiveChildren) return;
    labelEl.current?.click();
  };

  return (
    <EuiSplitPanel.Outer
      responsive={false}
      hasShadow={hasShadow}
      hasBorder={hasBorder}
      direction="row"
      className={classes}
      css={baseStyles}
    >
      <EuiSplitPanel.Inner
        // Bubbles up the change event when clicking on the whole div for extra affordance
        onClick={disabled ? undefined : onChangeAffordance}
        color={checked ? 'primary' : 'subdued'}
        grow={false}
      >
        {checkableElement}
      </EuiSplitPanel.Inner>
      <EuiSplitPanel.Inner>
        <label
          {...labelProps}
          ref={labelEl}
          className={labelClasses}
          css={labelStyles}
          htmlFor={id}
          aria-describedby={children ? `${id}-details` : undefined}
        >
          {label}
        </label>
        {children && (
          <div
            ref={childrenWrapperEl}
            id={`${id}-details`}
            className="euiCheckableCard__children"
            css={childStyles}
            onClick={disabled ? undefined : onChildrenClick}
            style={{
              cursor:
                !disabled && !hasInteractiveChildren ? 'pointer' : undefined,
            }}
          >
            {children}
          </div>
        )}
      </EuiSplitPanel.Inner>
    </EuiSplitPanel.Outer>
  );
};
