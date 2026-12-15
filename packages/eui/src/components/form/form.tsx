/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, {
  ReactNode,
  HTMLAttributes,
  FormHTMLAttributes,
  useCallback,
  useMemo,
  forwardRef,
  JSX,
} from 'react';
import classNames from 'classnames';

import { CommonProps, ExclusiveUnion } from '../common';
import { EuiCallOut } from '../call_out';
import { EuiI18n } from '../i18n';
import { EuiSpacer } from '../spacer';

import { FormContext, FormContextValue } from './eui_form_context';

export type EuiFormProps = CommonProps &
  ExclusiveUnion<
    { component: 'form' } & FormHTMLAttributes<HTMLFormElement>,
    { component?: 'div' } & HTMLAttributes<HTMLDivElement>
  > & {
    /**
     * Shows the error callout above the form content, unless `invalidCallout` is `none`. It does not style the form controls, set `isInvalid` on each of them.
     */
    isInvalid?: boolean;
    /**
     * Renders a `<form>` or a `<div>`. Use `form` to get native form behavior such as `onSubmit`.
     */
    component?: 'form' | 'div';
    /**
     * Error messages listed in the callout, one list item per array entry. Only shown when `isInvalid` is `true`.
     */
    error?: ReactNode | ReactNode[];
    /**
     * Shows the error callout `above` the form content, or hides it with `none`. The callout takes focus when it appears.
     */
    invalidCallout?: 'above' | 'none';
    /**
     * When set to `true`, all the rows/controls in this form will
     * default to taking up 100% of the width of their container. You
     * can specify `fullWidth={false}` on individual rows/controls to
     * disable this behavior for specific components.
     * @default false
     */
    fullWidth?: boolean;
  };

/**
 * A wrapper for form controls that sets shared defaults like `fullWidth` and shows a callout with the form errors.
 *
 * @example
 * ```tsx
 * <EuiForm>
 *   <EuiFormRow>
 *     <EuiFieldText aria-label="EuiForm demo" />
 *   </EuiFormRow>
 * </EuiForm>
 * ```
 * @see {@link https://eui.elastic.co/docs/components/form/|EuiForm documentation}
 * @see {@link https://eui.elastic.co/docs/components/form.md|EuiForm documentation as Markdown, for agents}
 */
export const EuiForm = forwardRef<HTMLElement, EuiFormProps>(
  (
    {
      children,
      className,
      isInvalid,
      error,
      component = 'div',
      invalidCallout = 'above',
      fullWidth,
      ...rest
    },
    ref
  ) => {
    const formContext = useMemo(
      (): FormContextValue => ({
        defaultFullWidth: fullWidth ?? false,
      }),
      [fullWidth]
    );

    const handleFocus = useCallback((node: HTMLDivElement) => {
      node?.focus();
    }, []);

    const classes = classNames('euiForm', className);

    let optionalErrors: JSX.Element | null = null;

    if (error) {
      const errorTexts = Array.isArray(error) ? error : [error];
      optionalErrors = (
        <ul>
          {errorTexts.map((error, index) => (
            <li className="euiForm__error" key={index}>
              {error}
            </li>
          ))}
        </ul>
      );
    }

    let optionalErrorAlert;

    if (isInvalid && invalidCallout === 'above') {
      optionalErrorAlert = (
        <EuiI18n
          token="euiForm.addressFormErrors"
          default="Please address the highlighted errors."
        >
          {(addressFormErrors: string) => (
            <>
              <EuiCallOut
                tabIndex={-1}
                ref={handleFocus}
                className="euiForm__errors"
                title={addressFormErrors}
                color="danger"
                role="alert"
                aria-live="assertive"
              >
                {optionalErrors}
              </EuiCallOut>
              <EuiSpacer size="m" />
            </>
          )}
        </EuiI18n>
      );
    }

    const Element = component;

    return (
      <Element
        // @ts-expect-error Element is a <div> or <form>, but TypeScript wants to support both
        ref={ref}
        className={classes}
        {...(rest as HTMLAttributes<HTMLElement>)}
      >
        <FormContext.Provider value={formContext}>
          {optionalErrorAlert}
          {children}
        </FormContext.Provider>
      </Element>
    );
  }
);
EuiForm.displayName = 'EuiForm';
