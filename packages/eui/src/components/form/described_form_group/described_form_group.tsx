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
  HTMLAttributes,
  isValidElement,
} from 'react';
import classNames from 'classnames';

import { useEuiMemoizedStyles, useGeneratedHtmlId } from '../../../services';
import { CommonProps, PropsOf } from '../../common';
import { EuiTitle, EuiTitleSize, EuiTitleProps } from '../../title';
import { EuiText } from '../../text';
import {
  EuiFlexGroup,
  EuiFlexItem,
  EuiFlexGroupGutterSize,
  EuiFlexItemProps,
} from '../../flex';

import { useFormContext } from '../eui_form_context';
import { euiDescribedFormGroupStyles } from './described_form_group.styles';

export type EuiDescribedFormGroupProps = CommonProps &
  Omit<HTMLAttributes<HTMLDivElement>, 'title'> & {
    /**
     * One or more `EuiFormRow`s.
     */
    children?: ReactNode;
    /**
     * Space between the description column and the fields column, using the `EuiFlexGroup` gutter sizes.
     * @default l
     */
    gutterSize?: EuiFlexGroupGutterSize;
    /**
     * Fills 100% of the parent. Otherwise the group is limited to twice the form max width. Falls back to the `fullWidth` of `EuiForm`.
     * @default false
     */
    fullWidth?: boolean;
    /**
     * Width of the description column relative to the fields column: `half` is 1:1, `third` is 1:2 and `quarter` is 1:3.
     * Child fields may need `fullWidth` to fill their column.
     * @default half
     */
    ratio?: 'half' | 'third' | 'quarter';
    /**
     * Title element, styled by `EuiTitle`. Use an HTML heading. It also labels the group, unless `aria-label` or `aria-labelledby` is set.
     */
    title: EuiTitleProps['children'];
    /**
     * Visual size of the title, passed as `size` to the `EuiTitle` that wraps `title`.
     * @default xs
     */
    titleSize?: EuiTitleSize;
    /**
     * Subdued text shown below the title. A string is wrapped in a paragraph.
     */
    description?: ReactNode;
    /**
     * Props passed to the `EuiFlexItem` that holds the title and description.
     */
    descriptionFlexItemProps?: PropsOf<typeof EuiFlexItem>;
    /**
     * Props passed to the `EuiFlexItem` that holds the fields. Its `grow` overrides the one set by `ratio`.
     */
    fieldFlexItemProps?: PropsOf<typeof EuiFlexItem>;
  };

/**
 * A form group with a title and description on one side and related `EuiFormRow`s on the other.
 *
 * @example
 * ```tsx
 * <EuiDescribedFormGroup description="Descriptions are wrapped in a small, subdued EuiTextBlock." title={<h2>Form group title</h2>}>
 *   <EuiFormRow label="Text field">
 *     <EuiFieldText name="first" />
 *   </EuiFormRow>
 * </EuiDescribedFormGroup>
 * ```
 * @see {@link https://eui.elastic.co/docs/components/described-form-group/|EuiDescribedFormGroup documentation}
 * @see {@link https://eui.elastic.co/docs/components/described-form-group.md|EuiDescribedFormGroup documentation as Markdown, for agents}
 */
export const EuiDescribedFormGroup: FunctionComponent<
  EuiDescribedFormGroupProps
> = (props) => {
  const { defaultFullWidth } = useFormContext();
  const {
    children,
    className,
    gutterSize = 'l',
    fullWidth = defaultFullWidth,
    ratio = 'half',
    titleSize = 'xs',
    title,
    description,
    descriptionFlexItemProps,
    fieldFlexItemProps,
    'aria-label': ariaLabel,
    'aria-labelledby': ariaLabelledby,
    ...rest
  } = props;

  const generatedTitleId = useGeneratedHtmlId({
    prefix: 'euiDescribedFormGroupTitle',
  });
  // Reuse an `id` already set on the title element, so that consumers
  // referencing it from their own `aria-labelledby` keep working
  const titleId =
    (isValidElement<{ id?: string }>(title) && title.props.id) ||
    generatedTitleId;

  const styles = useEuiMemoizedStyles(euiDescribedFormGroupStyles);
  const cssStyles = [
    styles.euiDescribedFormGroup,
    fullWidth ? styles.fullWidth : styles.formWidth,
  ];
  const descriptionColumnStyles = [
    styles.euiDescribedFormGroup__descriptionColumn,
    descriptionFlexItemProps?.css,
  ];
  const fieldColumnStyles = [
    styles.euiDescribedFormGroup__fields,
    fieldFlexItemProps?.css,
  ];

  const classes = classNames('euiDescribedFormGroup', className);

  const fieldClasses = classNames(
    'euiDescribedFormGroup__fields',
    fieldFlexItemProps && fieldFlexItemProps.className
  );

  let renderedDescription: ReactNode;

  if (description) {
    renderedDescription = (
      <EuiText
        size="s"
        color="subdued"
        css={styles.euiDescribedFormGroup__description}
        className="euiDescribedFormGroup__description"
      >
        {
          // If the description is just a string, wrap it in a paragraph element
          typeof description === 'string' ? <p>{description}</p> : description
        }
      </EuiText>
    );
  }

  let fieldGrowth: EuiFlexItemProps['grow'];
  switch (ratio) {
    case 'half':
      fieldGrowth = 1;
      break;
    case 'third':
      fieldGrowth = 2;
      break;
    case 'quarter':
      fieldGrowth = 3;
      break;
    default:
      console.warn('Please provide an allowed ratio to EuiDescribedFromRow');
      break;
  }

  return (
    <EuiFlexGroup
      role="group"
      aria-label={ariaLabel}
      // The title names the group, unless the consumer provides their own label
      aria-labelledby={
        ariaLabelledby ?? (ariaLabel == null ? titleId : undefined)
      }
      {...rest}
      css={cssStyles}
      className={classes}
      alignItems="baseline"
      gutterSize={gutterSize}
    >
      <EuiFlexItem
        grow={1}
        {...descriptionFlexItemProps}
        css={descriptionColumnStyles}
        className={classNames(
          'euiDescribedFormGroup__descriptionColumn',
          descriptionFlexItemProps?.className
        )}
      >
        <EuiTitle
          id={titleId}
          size={titleSize}
          className="euiDescribedFormGroup__title"
        >
          {title}
        </EuiTitle>

        {renderedDescription}
      </EuiFlexItem>

      <EuiFlexItem
        grow={fieldGrowth}
        {...fieldFlexItemProps}
        css={fieldColumnStyles}
        className={fieldClasses}
      >
        {children}
      </EuiFlexItem>
    </EuiFlexGroup>
  );
};
