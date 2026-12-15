/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, {
  cloneElement,
  FunctionComponent,
  Children,
  HTMLAttributes,
  ReactElement,
  ReactNode,
  useState,
  useCallback,
  useMemo,
} from 'react';
import classNames from 'classnames';

import { useGeneratedHtmlId, useEuiMemoizedStyles } from '../../../services';
import { ExclusiveUnion, CommonProps } from '../../common';
import { EuiSpacer } from '../../spacer';

import { EuiFormHelpText } from '../form_help_text';
import { EuiFormErrorText } from '../form_error_text';
import { EuiFormLabel } from '../form_label';
import { EuiFormLabelAppend } from '../form_label_append';
import { useFormContext } from '../eui_form_context';
import { euiFormRowStyles } from './form_row.styles';

export const DISPLAYS = [
  'row',
  'columnCompressed',
  'center',
  'centerCompressed',
  /**
   * This currently does not affect styles/appearances
   * in EUI's present primary theme, but may in the future.
   */
  'rowCompressed',
] as const;

export type EuiFormRowDisplayKeys = (typeof DISPLAYS)[number];

type EuiFormRowCommonProps = CommonProps & {
  /**
   * Sets the layout. `row` stacks the label above the field, `columnCompressed` places them side by side, and `center` or `centerCompressed` vertically center non-input content in the field area. `rowCompressed` is deprecated and renders like `row`.
   */
  display?: EuiFormRowDisplayKeys;
  /**
   * Reserves the space of a label when no `label` or `labelAppend` is set, so the field lines up with labelled rows in inline layouts.
   */
  hasEmptyLabelSpace?: boolean;
  /**
   * Expands the row to fill 100% of the parent. Falls back to the `fullWidth` of the parent `EuiForm`.
   * @default false
   */
  fullWidth?: boolean;
  /**
   * IDs of additional elements that should be part of children's `aria-describedby`
   */
  describedByIds?: string[];
  /**
   * Set to `false` when the child renders its own label. The row's label is then not linked to the field with `htmlFor`.
   */
  hasChildLabel?: boolean;
  /**
   * ReactElement to render as this component's content
   */
  children: ReactElement;
  /**
   * Label shown above the field, or next to it with `columnCompressed`. Rendered as a `label`, or a `legend` when `labelType` is `legend`.
   */
  label?: ReactNode;
  /**
   * Adds an extra node to the right of the form label without
   * being contained inside the form label. Good for things
   * like required fields or documentation links.
   */
  labelAppend?: ReactNode;
  /**
   * Sets the `id` of the child field, so the label's `htmlFor` points at it. The row itself gets `{id}-row`. Generated if not set.
   */
  id?: string;
  /**
   * Marks the label and its error text as invalid. Needed for `error` to be shown.
   */
  isInvalid?: boolean;
  /**
   * Error message or array of messages shown below the field. Only rendered when `isInvalid` is `true`.
   */
  error?: ReactNode | ReactNode[];
  /**
   *  Adds a single node/string or an array of nodes/strings below the input
   */
  helpText?: ReactNode | ReactNode[];
  /**
   * Disables the label styling and the child field. The child's own `disabled` or `isDisabled` takes precedence.
   */
  isDisabled?: boolean;
};

type LabelProps = {
  labelType?: 'label';
} & EuiFormRowCommonProps &
  HTMLAttributes<HTMLDivElement>;

type LegendProps = {
  /**
   * Defaults to rendering a `<label>` but if passed `'legend'` for labelType,
   * will render both a `<legend>` and the surrounding container as a `<fieldset>`
   */
  labelType?: 'legend';
} & EuiFormRowCommonProps &
  Omit<HTMLAttributes<HTMLFieldSetElement>, 'disabled'>;

export type EuiFormRowProps = ExclusiveUnion<LabelProps, LegendProps>;

/**
 * Wraps a single form control with a label, help text and error messages.
 *
 * @example
 * ```tsx
 * <EuiFormRow helpText="I am some friendly help text." label="Text field label">
 *   <EuiFieldText />
 * </EuiFormRow>
 * ```
 * @see {@link https://eui.elastic.co/docs/components/form-row/|EuiFormRow documentation}
 * @see {@link https://eui.elastic.co/docs/components/form-row.md|EuiFormRow documentation as Markdown, for agents}
 */
export const EuiFormRow: FunctionComponent<EuiFormRowProps> = ({
  className,
  children,
  helpText,
  isInvalid,
  error,
  label,
  labelType = 'label',
  labelAppend,
  hasEmptyLabelSpace = false,
  fullWidth: _fullWidth,
  describedByIds,
  display = 'row',
  hasChildLabel = true,
  id: propsId,
  isDisabled,
  ...rest
}) => {
  const { defaultFullWidth } = useFormContext();
  const fullWidth = _fullWidth ?? defaultFullWidth;
  const id = useGeneratedHtmlId({ conditionalId: propsId });
  const hasLabel = label || labelAppend;

  const [isFocused, setIsFocused] = useState(false);
  const onFocusWithin = useCallback(() => setIsFocused(true), []);
  const onBlurWithin = useCallback(() => setIsFocused(false), []);

  const classes = classNames(
    'euiFormRow',
    {
      'euiFormRow--hasEmptyLabelSpace': hasEmptyLabelSpace,
      'euiFormRow--hasLabel': hasLabel,
    },
    className
  );

  const styles = useEuiMemoizedStyles(euiFormRowStyles);
  const cssStyles = [
    styles.euiFormRow,
    fullWidth ? styles.fullWidth : styles.formWidth,
    styles[display],
  ];

  const optionalHelpTexts = useMemo(() => {
    if (!helpText) return;
    const helpTexts = Array.isArray(helpText) ? helpText : [helpText];

    return helpTexts.map((helpText, i) => {
      const key = typeof helpText === 'string' ? helpText : i;
      return (
        <EuiFormHelpText
          key={key}
          id={`${id}-help-${i}`}
          className="euiFormRow__text"
        >
          {helpText}
        </EuiFormHelpText>
      );
    });
  }, [helpText, id]);

  const optionalErrors = useMemo(() => {
    if (!(error && isInvalid)) return;
    const errorTexts = Array.isArray(error) ? error : [error];

    return errorTexts.map((error, i) => {
      const key = typeof error === 'string' ? error : i;
      return (
        <EuiFormErrorText
          key={key}
          id={`${id}-error-${i}`}
          className="euiFormRow__text"
        >
          {error}
        </EuiFormErrorText>
      );
    });
  }, [error, isInvalid, id]);

  const ariaDescribedBy = useMemo(() => {
    const describingIds = [...(describedByIds || [])];

    if (optionalHelpTexts?.length) {
      optionalHelpTexts.forEach((optionalHelpText) =>
        describingIds.push(optionalHelpText.props.id)
      );
    }
    if (optionalErrors?.length) {
      optionalErrors.forEach((error) => describingIds.push(error.props.id));
    }
    if (describingIds.length) {
      return describingIds.join(' ');
    }
  }, [describedByIds, optionalHelpTexts, optionalErrors]);

  const field = useMemo(() => {
    const child = Children.only(children);
    return cloneElement(child, {
      id,
      // Allow the child's disabled or isDisabled prop to supercede the `isDisabled`
      disabled: child.props.disabled ?? child.props.isDisabled ?? isDisabled,
      'aria-describedby': ariaDescribedBy,
    });
  }, [children, id, isDisabled, ariaDescribedBy]);

  const Element = labelType === 'legend' ? 'fieldset' : 'div';

  return (
    <Element
      css={cssStyles}
      className={classes}
      id={`${id}-row`}
      {...(rest as HTMLAttributes<HTMLElement>)}
    >
      {hasLabel ? (
        <div className="euiFormRow__labelWrapper">
          <EuiFormLabel
            className="euiFormRow__label"
            aria-invalid={isInvalid}
            isInvalid={isInvalid}
            isDisabled={isDisabled}
            isFocused={isFocused && !isDisabled}
            id={`${id}-label`}
            // ExclusiveUnion shenanigans
            {...(labelType === 'legend'
              ? { type: labelType }
              : {
                  type: labelType,
                  htmlFor: hasChildLabel ? id : undefined,
                })}
          >
            {label}
          </EuiFormLabel>
          {labelAppend && (
            <>
              {' '}
              <EuiFormLabelAppend className="euiFormRow__labelAppend">
                {labelAppend}
              </EuiFormLabelAppend>
            </>
          )}
        </div>
      ) : (
        hasEmptyLabelSpace && (
          <EuiSpacer size="m" className="euiFormRow__labelWrapper" />
        )
      )}
      <div
        className="euiFormRow__fieldWrapper"
        onFocus={onFocusWithin}
        onBlur={onBlurWithin}
      >
        {field}
        {optionalErrors}
        {optionalHelpTexts}
      </div>
    </Element>
  );
};
