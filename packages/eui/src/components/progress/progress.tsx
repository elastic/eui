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
  ProgressHTMLAttributes,
  ReactNode,
  CSSProperties,
  useState,
  useRef,
  useEffect,
  MutableRefObject,
} from 'react';
import classNames from 'classnames';
import { EuiI18n } from '../i18n';
import { CommonProps, ExclusiveUnion } from '../common';
import { isNil } from '../../services/predicate';

import {
  useEuiTheme,
  useEuiMemoizedStyles,
  makeHighContrastColor,
} from '../../services';
import { EuiScreenReaderOnly } from '../accessibility';
import {
  euiProgressNativeStyles,
  euiProgressIndeterminateStyles,
  euiProgressDataStyles,
  euiProgressLabelStyles,
  euiProgressValueTextStyles,
} from './progress.styles';

export const SIZES = ['xs', 's', 'm', 'l'] as const;
export type EuiProgressSize = (typeof SIZES)[number];

export const COLORS = [
  'primary',
  'success',
  'warning',
  'danger',
  'subdued',
  'accent',
  'accentSecondary',
  'vis0',
  'vis1',
  'vis2',
  'vis3',
  'vis4',
  'vis5',
  'vis6',
  'vis7',
  'vis8',
  'vis9',
] as const;
export type EuiProgressColor = (typeof COLORS)[number];

export const POSITIONS = ['fixed', 'absolute', 'static'] as const;
export type EuiProgressPosition = (typeof POSITIONS)[number];

export type EuiProgressProps = CommonProps & {
  /**
   * Sets the thickness of the bar.
   */
  size?: EuiProgressSize;
  /**
   * One of EUI's color palette, vis colors or a valid CSS color value https://developer.mozilla.org/en-US/docs/Web/CSS/color_value
   */
  color?: EuiProgressColor | CSSProperties['color'];
  /**
   * `static` renders the bar in the normal flow. `absolute` pins it to the top of the nearest positioned parent, and `fixed` to the top of the viewport.
   */
  position?: EuiProgressPosition;
};

type Indeterminate = EuiProgressProps & HTMLAttributes<HTMLDivElement>;

type Determinate = EuiProgressProps &
  Omit<ProgressHTMLAttributes<HTMLProgressElement>, 'max'> & {
    /**
     * Maximum value. Setting it creates determinate progress that fills by the `value` to `max` ratio. Without it, the progress is indeterminate.
     */
    max?: number;
    /**
     * Text shown next to the label. `true` shows `value` followed by `%`, and a node shows custom text. Only applies to determinate progress.
     * @default false
     */
    valueText?: boolean | ReactNode;
    /**
     * Text shown above the bar, also used as the accessible name of the progress. Only applies to determinate progress.
     */
    label?: ReactNode;
    /**
     * Extra props passed to the element wrapping `label`.
     */
    labelProps?: CommonProps & HTMLAttributes<HTMLSpanElement>;
  };

/**
 * Thin bar showing the progress of a task, either determinate (with `max`) or indeterminate.
 *
 * @example
 * ```tsx
 * <EuiProgress label="Upload" max={100} value={70} valueText />
 * ```
 * @see {@link https://eui.elastic.co/docs/components/progress/|EuiProgress documentation}
 * @see {@link https://eui.elastic.co/docs/components/progress.md|EuiProgress documentation as Markdown, for agents}
 */
export const EuiProgress: FunctionComponent<
  ExclusiveUnion<Determinate, Indeterminate>
> = ({
  className,
  color = 'success',
  size = 'm',
  position = 'static',
  max,
  valueText = false,
  label,
  value,
  labelProps,
  ...rest
}) => {
  const valueTextRef: MutableRefObject<HTMLSpanElement | null> = useRef(null);
  const labelRef: MutableRefObject<HTMLSpanElement | null> = useRef(null);
  const [innerValueText, setInnerValueText] = useState<string | undefined>();
  const [labelText, setLabelText] = useState<string | undefined>();

  const determinate = !isNil(max);
  const isNamedColor = COLORS.includes(color as EuiProgressColor);

  const euiTheme = useEuiTheme();
  const customColorStyles = !isNamedColor ? { color } : {};
  const customTextColorStyles = !isNamedColor
    ? { color: makeHighContrastColor(color)(euiTheme.euiTheme) }
    : {};

  const styles = useEuiMemoizedStyles(
    determinate ? euiProgressNativeStyles : euiProgressIndeterminateStyles
  );
  const cssStyles = [
    styles.euiProgress,
    determinate && styles.native,
    !determinate && styles.indeterminate,
    styles[size],
    styles[position],
    isNamedColor ? styles[color as EuiProgressColor] : styles.customColor,
  ];

  const dataStyles = useEuiMemoizedStyles(euiProgressDataStyles);
  const dataCssStyles = [
    dataStyles.euiProgress__data,
    size === 'l' && dataStyles[size],
  ];
  const labelCssStyles = [
    euiProgressLabelStyles.euiProgress__label,
    labelProps?.css,
  ];
  const valueTextStyles = useEuiMemoizedStyles(euiProgressValueTextStyles);
  const valueTextCssStyles = [
    valueTextStyles.euiProgress__valueText,
    isNamedColor
      ? valueTextStyles[color as EuiProgressColor]
      : styles.customColor,
  ];

  const classes = classNames('euiProgress', className);
  const labelClasses = classNames('euiProgress__label', labelProps?.className);

  let valueRender: ReactNode;
  if (valueText === true) {
    // valueText is true
    valueRender = (
      <EuiI18n
        token="euiProgress.valueText"
        default="{value}%"
        values={{
          value,
        }}
      />
    );
  } else if (valueText) {
    // valueText exists
    valueRender = valueText;
  }

  useEffect(() => {
    setInnerValueText(valueTextRef.current?.textContent ?? '');
    setLabelText(labelRef.current?.textContent ?? '');
  }, [label, valueRender, value]);

  // Because of a Firefox animation issue, indeterminate progress needs to not use <progress />.
  // See https://css-tricks.com/html5-progress-element/

  if (determinate) {
    return (
      <>
        {label || valueText ? (
          <div css={dataCssStyles} className="euiProgress__data">
            {label && (
              <div
                ref={(node) => {
                  labelRef.current = node;
                }}
                {...labelProps}
                className={labelClasses}
                css={labelCssStyles}
                aria-hidden="true"
              >
                {label}
              </div>
            )}
            {valueRender && (
              <div
                ref={(node) => {
                  valueTextRef.current = node;
                }}
                style={customTextColorStyles}
                css={valueTextCssStyles}
                className="euiProgress__valueText"
                aria-hidden="true"
              >
                {valueRender}
              </div>
            )}
          </div>
        ) : undefined}
        <EuiScreenReaderOnly>
          <div aria-live="polite" aria-atomic="true">
            <span>
              {label && <>{labelText} </>}
              {valueRender || value}
            </span>
          </div>
        </EuiScreenReaderOnly>
        <progress
          css={cssStyles}
          className={classes}
          style={customColorStyles}
          max={max}
          value={value}
          aria-valuetext={innerValueText || undefined}
          aria-label={labelText || undefined}
          {...(rest as ProgressHTMLAttributes<HTMLProgressElement>)}
        />
      </>
    );
  } else {
    return (
      <div
        css={cssStyles}
        style={customColorStyles}
        className={classes}
        {...(rest as HTMLAttributes<HTMLDivElement>)}
      />
    );
  }
};
