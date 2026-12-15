/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import type { ReactNode, CSSProperties, InputHTMLAttributes } from 'react';
import type { CommonProps } from '../../common';
import type { EuiInputPopoverProps } from '../../popover/input_popover';
import type { EuiFormControlLayoutProps } from '../form_control_layout';
import type { EuiRangeLevelColor } from './range_levels_colors';
import type { EuiRangeInputProps } from './range_input';

/**
 * Internal type atoms split up both for easier categorization
 * and for easier reusing/picking
 */

export interface _SharedRangeValuesProps {
  /**
   * Highest value the range allows. Values above it are reported as invalid by `onChange`.
   */
  max: number;
  /**
   * Lowest value the range allows. Values below it are reported as invalid by `onChange`.
   */
  min: number;
  /**
   * The number to increment or decrement between each interval
   * @default 1
   */
  step?: number;
}

export interface _SingleRangeValue extends _SharedRangeValuesProps {
  /**
   * Current value of the range. Controlled: update it from `onChange`.
   */
  value: string | number;
  /**
   * Called when the user moves the slider, clicks a tick or edits the input. Receives the event and whether the new value is within `min` and `max`.
   */
  onChange?: (event: _SingleRangeChangeEvent, isValid: boolean) => void;
}
export interface _DualRangeValue extends _SharedRangeValuesProps {
  /**
   * The `[lower, upper]` values of the two thumbs. Controlled: update it from `onChange`.
   */
  value: [_SingleRangeValue['value'], _SingleRangeValue['value']];
  /**
   * Called with the new `[lower, upper]` values, whether both are valid (within `min` and `max`, lower not above upper), and the triggering event. The event is omitted when dragging the highlighted range.
   */
  onChange: (
    values: [_SingleRangeValue['value'], _SingleRangeValue['value']],
    isValid: boolean,
    event?: _DualRangeChangeEvent
  ) => void;
}
export interface _SharedRangesValues extends _SharedRangeValuesProps {
  value?: _SingleRangeValue['value'] | _DualRangeValue['value'];
}

export type _SingleRangeChangeEvent =
  | React.ChangeEvent<HTMLInputElement>
  | React.KeyboardEvent<HTMLInputElement>
  | React.MouseEvent<HTMLButtonElement>;
export type _DualRangeChangeEvent =
  | _SingleRangeChangeEvent
  | React.KeyboardEvent<HTMLDivElement>;

export interface _SharedRangeDataStructures {
  /**
   * Custom ticks to render instead of the `step`/`tickInterval` sequence. Only shown with `showTicks`. Each `value` must be within `min` and `max` and match `step`.
   */
  ticks?: EuiRangeTick[];
  /**
   * Interval between the tick marks. Only applies with `showTicks` and when `ticks` is not set. Falls back to `step`.
   */
  tickInterval?: number;
  /**
   * Colors the track, highlight and thumb for the given `min` to `max` intervals. An array of {@link EuiRangeLevel} objects.
   */
  levels?: EuiRangeLevel[];
}

export interface _SharedRangeVisualConfiguration {
  /**
   * `true` shows a number input beside the slider. `"inputWithPopover"` shows only the inputs and opens the slider in a popover on focus.
   */
  showInput?: boolean | 'inputWithPopover';
  /**
   * Shows the `min` and `max` values as labels at both ends of the track.
   */
  showLabels?: boolean;
  /**
   * Highlights the track from `min` to the value, or between the two values of a dual range.
   */
  showRange?: boolean;
  /**
   * Shows clickable tick marks and labels at every `tickInterval` (or `step`), or at the given `ticks`.
   */
  showTicks?: boolean;
}

export interface _SharedRangeInputProps {
  /**
   * Sets the `id` of the slider, or of the input when `showInput` is set. Generated when not passed.
   */
  id?: string;
  /**
   * Sets the `name` attribute of the slider and of the input rendered by `showInput`.
   */
  name?: string;

  /**
   * Only impacts ticks rendered by `showTicks` or inputs rendered by `showInput`.
   */
  compressed?: boolean;
  /**
   * Only impacts inputs rendered by the `showInput` prop.
   * The range slider itself remains interactable unless `disabled` is applied.
   */
  readOnly?: boolean;
  /**
   * Disables both the range track and any input(s)
   */
  disabled?: boolean;
  /**
   * Expand to fill 100% of the parent.
   * Defaults to `fullWidth` prop of `<EuiForm>`.
   * @default false
   */
  fullWidth?: boolean;
  /**
   * Only impacts inputs rendered by the `showInput` prop
   */
  isInvalid?: boolean;
  /**
   * Shows a loading indicator in the inputs. Only applies when `showInput` is `"inputWithPopover"`.
   */
  isLoading?: boolean;
  /**
   * Props for the underlying [EuiInputPopover](https://eui.elastic.co/docs/components/containers/popover/), except those the range controls. Only applies when `showInput` is `"inputWithPopover"`.
   */
  inputPopoverProps?: Omit<
    EuiInputPopoverProps,
    | 'input'
    | 'isOpen'
    | 'closePopover'
    | 'disableFocusTrap'
    | 'ownFocus'
    | 'popoverScreenReaderText'
    | 'fullWidth'
  >;
}

export type _SharedRangeInputSide = {
  /**
   * @default 'max'
   */
  side?: 'min' | 'max';
};

/**
 * Externally exported props types
 */

export interface EuiRangeProps
  extends CommonProps,
    Omit<
      InputHTMLAttributes<HTMLInputElement>,
      'value' | 'min' | 'max' | 'step' | 'onChange'
    >,
    _SingleRangeValue,
    _SharedRangeDataStructures,
    _SharedRangeVisualConfiguration,
    _SharedRangeInputProps {
  /**
   * Shows a tooltip styled value
   */
  showValue?: boolean;
  /**
   * Appends to the tooltip
   */
  valueAppend?: ReactNode;
  /**
   * Prepends to the tooltip
   */
  valuePrepend?: ReactNode;

  /**
   * Only impacts the input rendered by the `showInput` prop.
   * `string` | `ReactElement` or an array of these
   */
  prepend?: EuiFormControlLayoutProps['prepend'];
  /**
   * Only impacts the input rendered by the `showInput` prop.
   * `string` | `ReactElement` or an array of these
   */
  append?: EuiFormControlLayoutProps['append'];
}

export interface EuiDualRangeProps
  extends CommonProps,
    Omit<
      InputHTMLAttributes<HTMLInputElement>,
      'value' | 'min' | 'max' | 'step' | 'onChange'
    >,
    _DualRangeValue,
    _SharedRangeDataStructures,
    _SharedRangeVisualConfiguration,
    _SharedRangeInputProps {
  /**
   * Lets the user drag the highlighted area between the thumbs to move both values together. Only available while the values are valid.
   */
  isDraggable?: boolean;

  /**
   * Called when a thumb, the draggable area or an input loses focus.
   */
  onBlur?: (
    event: React.FocusEvent<HTMLInputElement> | React.FocusEvent<HTMLDivElement>
  ) => void;
  /**
   * Called when a thumb, the draggable area or an input gains focus.
   */
  onFocus?: (
    event: React.FocusEvent<HTMLInputElement> | React.FocusEvent<HTMLDivElement>
  ) => void;

  /**
   * Content shown before the inputs: a `string`, a `ReactElement` or an array of these. Only applies when `showInput` is `"inputWithPopover"`.
   */
  prepend?: EuiFormControlLayoutProps['prepend'];
  /**
   * Content shown after the inputs: a `string`, a `ReactElement` or an array of these. Only applies when `showInput` is `"inputWithPopover"`.
   */
  append?: EuiFormControlLayoutProps['append'];

  /**
   * Props for the lower input shown by `showInput`, for example aria attributes. Event handlers run after the built-in ones. Cannot override `min`, `max`, `step` or `compressed`.
   */
  minInputProps?: Partial<
    Omit<
      EuiRangeInputProps,
      | 'max'
      | 'min'
      | 'step'
      | 'compressed'
      | 'autoSize'
      | 'fullWidth'
      | 'controlOnly'
    >
  >;
  /**
   * Props for the upper input shown by `showInput`. Same rules as `minInputProps`.
   */
  maxInputProps?: EuiDualRangeProps['minInputProps'];
}

export interface EuiRangeTick {
  value: number;
  label: ReactNode;
  accessibleLabel?: string;
}

export interface EuiRangeLevel
  extends CommonProps,
    Pick<_SharedRangeValuesProps, 'min' | 'max'> {
  /**
   * Accepts one of `["primary", "success", "warning", "danger"]` or a valid CSS color value.
   */
  color: EuiRangeLevelColor | CSSProperties['color'];
}
