/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, {
  forwardRef,
  useCallback,
  useRef,
  useState,
  type ChangeEvent,
  type FocusEvent,
  type ForwardedRef,
  type KeyboardEvent,
  type MouseEvent,
} from 'react';
import classNames from 'classnames';

import {
  keys,
  useCombinedRefs,
  useEuiMemoizedStyles,
  useEuiTheme,
  useGeneratedHtmlId,
  useLatest,
} from '../../../services';
import { isWithinRange } from '../../../services/number';
import { logicalStyles } from '../../../global_styling';
import { EuiInputPopover } from '../../popover';
import { EuiFormControlLayoutDelimited } from '../form_control_layout';
import { useFormContext } from '../eui_form_context';

import { EuiRangeDraggable } from './range_draggable';
import { EuiRangeHighlight } from './range_highlight';
import { EuiRangeInput } from './range_input';
import { EuiRangeLabel } from './range_label';
import { getLevelColor, euiRangeLevelColor } from './range_levels_colors';
import { EuiRangeSlider } from './range_slider';
import { EuiRangeThumb } from './range_thumb';
import { EuiRangeTrack } from './range_track';
import { EuiRangeWrapper } from './range_wrapper';
import { calculateThumbPosition } from './utils';
import type { EuiDualRangeProps, _SingleRangeValue } from './types';

import { euiRangeStyles } from './range.styles';
import { euiDualRangeStyles } from './dual_range.styles';
import { EuiI18n } from '../../i18n';

type ValueMember = _SingleRangeValue['value'];

type ChangeSourceEvent =
  | ChangeEvent<HTMLInputElement>
  | MouseEvent<HTMLButtonElement>
  | KeyboardEvent<HTMLInputElement>
  | KeyboardEvent<HTMLDivElement>;

const EuiDualRangeInner = (
  {
    min = 0,
    max = 100,
    step = 1,
    compressed = false,
    isLoading = false,
    showLabels = false,
    showInput = false,
    showRange = true,
    showTicks = false,
    levels = [],
    className,
    css: customCss,
    disabled,
    fullWidth: _fullWidth,
    readOnly,
    id: propsId,
    name,
    tickInterval,
    ticks,
    onBlur,
    onChange,
    onFocus,
    value,
    isInvalid,
    append,
    prepend,
    minInputProps,
    maxInputProps,
    inputPopoverProps,
    isDraggable,
    ...rest
  }: EuiDualRangeProps,
  ref: ForwardedRef<HTMLDivElement>
) => {
  const theme = useEuiTheme();
  const rangeStyles = useEuiMemoizedStyles(euiRangeStyles);
  const { defaultFullWidth } = useFormContext();
  const generatedId = useGeneratedHtmlId();
  const onBlurRef = useLatest(onBlur);

  const [isPopoverOpen, setIsPopoverOpen] = useState(false);
  const [rangeWidth, setRangeWidth] = useState(0);
  const preventPopoverClose = useRef(false);
  const dragPosition = useRef({ left: 0, accumulated: 0 });

  const id = propsId || generatedId;
  const fullWidth = _fullWidth ?? defaultFullWidth;
  const isInPopover = showInput === 'inputWithPopover';

  const lowerValue = value ? value[0] : min;
  const upperValue = value ? value[1] : max;
  const lowerValueIsValid = isWithinRange(min, upperValue, lowerValue);
  const upperValueIsValid = isWithinRange(lowerValue, max, upperValue);
  const isValid = lowerValueIsValid && upperValueIsValid;

  const _handleOnChange = (
    lower: ValueMember,
    upper: ValueMember,
    e?: ChangeSourceEvent
  ) => {
    const isValid =
      isWithinRange(min, upper, lower) && isWithinRange(lower, max, upper);
    onChange([lower, upper], isValid, e);
  };

  const _determineInvalidThumbMovement = (
    newVal: ValueMember,
    lower: ValueMember,
    upper: ValueMember,
    e: ChangeSourceEvent
  ) => {
    // If the values are invalid, find whether the new value is in the upper
    // or lower half and move the appropriate handle to the new value,
    // while the other handle gets moved to the opposite bound (if invalid)
    const lowerHalf = Math.abs(max - min) / 2 + min;
    const newValIsLow = isWithinRange(min, lowerHalf, newVal);
    if (newValIsLow) {
      lower = newVal;
      upper = !upperValueIsValid ? max : upper;
    } else {
      lower = !lowerValueIsValid ? min : lower;
      upper = newVal;
    }
    _handleOnChange(lower, upper, e);
  };

  const _determineValidThumbMovement = (
    newVal: ValueMember,
    lower: ValueMember,
    upper: ValueMember,
    e: ChangeEvent<HTMLInputElement> | MouseEvent<HTMLButtonElement>
  ) => {
    // Lower thumb targeted or right-moving swap has occurred
    if (
      Math.abs((lower as number) - (newVal as number)) <
      Math.abs((upper as number) - (newVal as number))
    ) {
      lower = newVal;
    }
    // Upper thumb targeted or left-moving swap has occurred
    else {
      upper = newVal;
    }
    _handleOnChange(lower, upper, e);
  };

  const handleSliderChange = (
    e: ChangeEvent<HTMLInputElement> | MouseEvent<HTMLButtonElement>
  ) => {
    const newVal = Number(e.currentTarget.value);
    // Determine thumb movement based on slider interaction
    if (!isValid) {
      // Non-standard positioning follows
      _determineInvalidThumbMovement(newVal, lowerValue, upperValue, e);
    } else {
      // Standard positioning based on click event proximity to thumb locations
      _determineValidThumbMovement(newVal, lowerValue, upperValue, e);
    }
  };

  const _resetToRangeEnds = (e: KeyboardEvent<HTMLInputElement>) => {
    // Arbitrary decision to pass `min` instead of `max`. Result is the same.
    _determineInvalidThumbMovement(min, lowerValue, upperValue, e);
  };

  const _isDirectionalKeyPress = (event: KeyboardEvent<HTMLInputElement>) => {
    return (
      [
        keys.ARROW_UP,
        keys.ARROW_RIGHT,
        keys.ARROW_DOWN,
        keys.ARROW_LEFT,
      ].indexOf(event.key) > -1
    );
  };

  const handleInputKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    // Relevant only when initial values are both `''` and `showInput` is set
    if (_isDirectionalKeyPress(e) && !isValid) {
      e.preventDefault();
      _resetToRangeEnds(e);
    }
  };

  const handleLowerInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    _handleOnChange(e.target.value, upperValue, e);
  };

  const handleUpperInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    _handleOnChange(lowerValue, e.target.value, e);
  };

  const _handleKeyDown = (
    value: ValueMember,
    event: KeyboardEvent<HTMLInputElement> | KeyboardEvent<HTMLDivElement>
  ) => {
    let newVal = Number(value);
    let stepRemainder = 0;
    const stepSize = step || 1;
    switch (event.key) {
      case keys.ARROW_UP:
      case keys.ARROW_RIGHT:
        event.preventDefault();
        newVal += stepSize;
        stepRemainder = (newVal - min) % stepSize;
        if (stepSize !== 1 && stepRemainder > 0) {
          newVal = newVal - stepRemainder;
        }
        break;
      case keys.ARROW_DOWN:
      case keys.ARROW_LEFT:
        event.preventDefault();
        newVal -= stepSize;
        stepRemainder = (newVal - min) % stepSize;
        if (stepSize !== 1 && stepRemainder > 0) {
          newVal = newVal + (stepSize - stepRemainder);
        }
        break;
    }
    return newVal;
  };

  const handleLowerKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    let lower = lowerValue;
    switch (event.key) {
      case keys.TAB:
        return;
      default:
        if (!lowerValueIsValid) {
          // Relevant only when initial value is `''` and `showInput` is not set
          event.preventDefault();
          _resetToRangeEnds(event);
          return;
        }
        lower = _handleKeyDown(lower, event);
    }
    if (lower >= Number(upperValue) || lower < min) return;
    _handleOnChange(lower, upperValue, event);
  };

  const handleUpperKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    let upper = upperValue;
    switch (event.key) {
      case keys.TAB:
        return;
      default:
        if (!upperValueIsValid) {
          // Relevant only when initial value is `''` and `showInput` is not set
          event.preventDefault();
          _resetToRangeEnds(event);
          return;
        }
        upper = _handleKeyDown(upper, event);
    }
    if (upper <= Number(lowerValue) || upper > max) return;
    _handleOnChange(lowerValue, upper, event);
  };

  const handleDraggableKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    let lower = lowerValue;
    let upper = upperValue;
    switch (event.key) {
      case keys.TAB:
        return;
      default:
        lower = _handleKeyDown(lower, event);
        upper = _handleKeyDown(upper, event);
    }
    if (lower >= Number(upperValue) || lower < min) return;
    if (upper <= Number(lowerValue) || upper > max) return;
    _handleOnChange(lower, upper, event);
  };

  const calculateThumbPositionStyle = (value: number, width?: number) => {
    const trackWidth = isInPopover && !!width ? width : rangeWidth;

    const position = calculateThumbPosition(value, min, max, trackWidth);
    return { left: `${position}%` };
  };

  const onThumbFocus = (e: FocusEvent<HTMLDivElement>) => {
    onFocus?.(e);
  };

  const onThumbBlur = (e: FocusEvent<HTMLDivElement>) => {
    onBlur?.(e);
  };

  const onInputFocus = (e: FocusEvent<HTMLInputElement>) => {
    onFocus?.(e);
    preventPopoverClose.current = true;
    setIsPopoverOpen(true);
  };

  const onInputBlur = (e: FocusEvent<HTMLInputElement>) =>
    setTimeout(() => {
      // Safari does not recognize any focus-related eventing for input[type=range]
      // making it impossible to capture its state using active/focus/relatedTarget
      // Instead, a prevention flag is set on mousedown, with a waiting period here.
      // Mousedown is viable because in the popover case, it is inaccessible via keyboard (intentionally)
      if (preventPopoverClose.current) {
        preventPopoverClose.current = false;
        return;
      }
      onBlurRef.current?.(e);
      closePopover();
    }, 200);

  const closePopover = () => {
    preventPopoverClose.current = false;
    setIsPopoverOpen(false);
  };

  const handleRangeResize = ({ width }: { width: number }) => {
    setRangeWidth(width);
  };

  const getNearestStep = (value: number) => {
    const steps = (max - min) / step;
    const approx = Math.round(((value - min) * steps) / (max - min)) / steps;
    const bound = Math.min(Math.max(approx, 0), 1);
    const nearest = bound * (max - min) + min;
    return (Number(nearest.toPrecision(10)) * 100) / 100;
  };

  const handleDrag = (x: number, isFirstInteraction?: boolean) => {
    const drag = dragPosition.current;
    if (isFirstInteraction) {
      drag.left = x;
      drag.accumulated = 0;
    }
    const lower = Number(lowerValue);
    const upper = Number(upperValue);
    const delta = drag.left - x;
    drag.left = x;
    drag.accumulated = drag.accumulated + delta;
    const percentageOfArea = drag.accumulated / rangeWidth;
    const percentageOfRange = percentageOfArea * (max - min);
    const newLower = getNearestStep(lower - percentageOfRange);
    const newUpper = getNearestStep(upper - percentageOfRange);

    const noMovement = newLower === lower;
    const isMin = min === lower && min === newLower;
    const isMax = max === upper && max === newUpper;
    const isOutOfRange = newLower < min || newUpper > max;

    if (noMovement || isMin || isMax || isOutOfRange) return;
    _handleOnChange(newLower, newUpper);
    drag.accumulated = 0;
  };

  // `useMouseMove` keeps the handler it got on mousedown for the whole drag.
  // Call the latest `handleDrag` so each move sees the current props and width.
  const latestHandleDrag = useLatest(handleDrag);
  const onDrag = useCallback(
    (x: number, isFirstInteraction?: boolean) =>
      latestHandleDrag.current?.(x, isFirstInteraction),
    [latestHandleDrag]
  );

  const showInputOnly = isInPopover;
  const popoverRef = useCombinedRefs([ref, inputPopoverProps?.inputRef]);
  const canShowDropdown = showInputOnly && !readOnly && !disabled;

  const minInput = !!showInput ? (
    <EuiRangeInput
      // Overridable props
      aria-describedby={rest['aria-describedby']}
      aria-label={rest['aria-label']}
      disabled={disabled}
      isInvalid={isInvalid}
      name={`${name}-minValue`}
      value={lowerValue}
      readOnly={readOnly}
      {...minInputProps}
      // Non-overridable props
      side="min"
      min={min}
      max={upperValue === '' ? max : Number(upperValue)}
      step={step}
      compressed={compressed}
      autoSize={!showInputOnly}
      fullWidth={!!showInputOnly && fullWidth}
      controlOnly={showInputOnly}
      onChange={(event) => {
        handleLowerInputChange(event);
        minInputProps?.onChange?.(event);
      }}
      onKeyDown={(event) => {
        handleInputKeyDown(event);
        minInputProps?.onKeyDown?.(event);
      }}
      onFocus={(event) => {
        if (canShowDropdown) {
          onInputFocus(event);
        } else {
          onFocus?.(event);
        }

        minInputProps?.onFocus?.(event);
      }}
      onBlur={(event) => {
        if (canShowDropdown) {
          onInputBlur(event);
        } else {
          onBlur?.(event);
        }

        minInputProps?.onBlur?.(event);
      }}
      onMouseDown={(event) => {
        if (showInputOnly) {
          preventPopoverClose.current = true;
        }

        minInputProps?.onMouseDown?.(event);
      }}
    />
  ) : undefined;

  const maxInput = !!showInput ? (
    <EuiRangeInput
      // Overridable props
      aria-describedby={rest['aria-describedby']}
      aria-label={rest['aria-label']}
      disabled={disabled}
      isInvalid={isInvalid}
      name={`${name}-maxValue`}
      value={upperValue}
      readOnly={readOnly}
      {...maxInputProps}
      // Non-overridable props
      side="max"
      min={lowerValue === '' ? min : Number(lowerValue)}
      max={max}
      step={step}
      compressed={compressed}
      autoSize={!showInputOnly}
      fullWidth={!!showInputOnly && fullWidth}
      controlOnly={showInputOnly}
      onChange={(event) => {
        handleUpperInputChange(event);
        maxInputProps?.onChange?.(event);
      }}
      onKeyDown={(event) => {
        handleInputKeyDown(event);
        maxInputProps?.onKeyDown?.(event);
      }}
      onFocus={(event) => {
        if (canShowDropdown) {
          onInputFocus(event);
        } else {
          onFocus?.(event);
        }

        maxInputProps?.onFocus?.(event);
      }}
      onBlur={(event) => {
        if (canShowDropdown) {
          onInputBlur(event);
        } else {
          onBlur?.(event);
        }

        maxInputProps?.onBlur?.(event);
      }}
      onMouseDown={(event) => {
        if (showInputOnly) {
          preventPopoverClose.current = true;
        }

        maxInputProps?.onMouseDown?.(event);
      }}
    />
  ) : undefined;

  const classes = classNames('euiDualRange', className);
  const dualRangeStyles = euiDualRangeStyles();
  const cssStyles = [dualRangeStyles.euiDualRange, customCss];

  const leftThumbPosition = rangeWidth
    ? calculateThumbPositionStyle(Number(lowerValue) || min, rangeWidth)
    : { left: '0' };
  const rightThumbPosition = rangeWidth
    ? calculateThumbPositionStyle(Number(upperValue) || max, rangeWidth)
    : { left: '0' };
  const leftThumbColor = levels && getLevelColor(levels, Number(lowerValue));
  const rightThumbColor = levels && getLevelColor(levels, Number(upperValue));
  const leftThumbStyles = leftThumbColor
    ? {
        ...leftThumbPosition,
        '--euiRangeThumbColor': euiRangeLevelColor(leftThumbColor, theme),
      }
    : leftThumbPosition;
  const rightThumbStyles = rightThumbColor
    ? {
        ...rightThumbPosition,
        '--euiRangeThumbColor': euiRangeLevelColor(rightThumbColor, theme),
      }
    : rightThumbPosition;

  const dualSliderScreenReaderInstructions = (
    <EuiI18n
      token="euiDualRange.sliderScreenReaderInstructions"
      default="You are in a custom range slider. Use the Up and Down arrow keys to change the minimum value. Press Tab to interact with the maximum value."
    />
  );

  const theRange = (
    <EuiRangeWrapper
      ref={showInputOnly ? undefined : ref}
      css={cssStyles}
      className={classes}
      fullWidth={fullWidth}
      compressed={compressed}
    >
      {showInput && !showInputOnly && (
        <>
          {minInput}
          <div
            className={
              showTicks || ticks
                ? 'euiRange__slimHorizontalSpacer'
                : 'euiRange__horizontalSpacer'
            }
            css={
              showTicks || ticks
                ? rangeStyles.euiRange__slimHorizontalSpacer
                : rangeStyles.euiRange__horizontalSpacer
            }
          />
        </>
      )}
      {showLabels && (
        <EuiRangeLabel side="min" disabled={disabled}>
          {min}
        </EuiRangeLabel>
      )}
      <EuiRangeTrack
        trackWidth={rangeWidth}
        compressed={compressed}
        disabled={disabled}
        max={max}
        min={min}
        step={step}
        showTicks={showTicks}
        tickInterval={tickInterval}
        ticks={ticks}
        levels={levels}
        onChange={handleSliderChange}
        value={value}
        aria-hidden={showInput === true}
        showRange={showRange}
      >
        <EuiRangeSlider
          className="euiDualRange__slider"
          css={dualRangeStyles.euiDualRange__slider}
          id={id}
          name={name}
          min={min}
          max={max}
          step={step}
          disabled={disabled}
          onChange={handleSliderChange}
          showTicks={showTicks}
          aria-hidden={true}
          tabIndex={-1}
          showRange={showRange}
          onFocus={onFocus}
          onBlur={onBlur}
          {...rest}
          onResize={handleRangeResize}
        />

        {isDraggable && isValid && (
          <EuiRangeDraggable
            min={min}
            max={max}
            value={[lowerValue, upperValue]}
            disabled={disabled}
            lowerPosition={leftThumbPosition.left}
            upperPosition={rightThumbPosition.left}
            showTicks={showTicks}
            onChange={onDrag}
            onFocus={onThumbFocus}
            onBlur={onThumbBlur}
            onKeyDown={handleDraggableKeyDown}
            aria-describedby={
              showInputOnly ? undefined : rest['aria-describedby']
            }
            aria-label={showInputOnly ? undefined : rest['aria-label']}
          />
        )}

        <EuiRangeThumb
          min={min}
          max={Number(upperValue)}
          value={lowerValue}
          disabled={disabled}
          showTicks={showTicks}
          showInput={!!showInput}
          onKeyDown={handleLowerKeyDown}
          onFocus={onThumbFocus}
          onBlur={onThumbBlur}
          style={logicalStyles(leftThumbStyles)}
          aria-describedby={
            showInputOnly ? undefined : rest['aria-describedby']
          }
          aria-label={showInputOnly ? undefined : rest['aria-label']}
        />

        <EuiRangeThumb
          min={Number(lowerValue)}
          max={max}
          value={upperValue}
          disabled={disabled}
          showTicks={showTicks}
          showInput={!!showInput}
          onKeyDown={handleUpperKeyDown}
          onFocus={onThumbFocus}
          onBlur={onThumbBlur}
          style={logicalStyles(rightThumbStyles)}
          aria-describedby={
            showInputOnly ? undefined : rest['aria-describedby']
          }
          aria-label={showInputOnly ? undefined : rest['aria-label']}
        />

        {showRange && isValid && (
          <EuiRangeHighlight
            showTicks={showTicks}
            min={Number(min)}
            max={Number(max)}
            lowerValue={Number(lowerValue)}
            upperValue={Number(upperValue)}
            levels={levels}
            trackWidth={rangeWidth}
          />
        )}
      </EuiRangeTrack>
      {showLabels && <EuiRangeLabel disabled={disabled}>{max}</EuiRangeLabel>}
      {showInput && !showInputOnly && (
        <>
          <div
            className={
              showTicks || ticks
                ? 'euiRange__slimHorizontalSpacer'
                : 'euiRange__horizontalSpacer'
            }
            css={
              showTicks || ticks
                ? rangeStyles.euiRange__slimHorizontalSpacer
                : rangeStyles.euiRange__horizontalSpacer
            }
          />
          {maxInput}
        </>
      )}
    </EuiRangeWrapper>
  );

  const thePopover = showInputOnly ? (
    <EuiInputPopover
      {...inputPopoverProps}
      className={classNames(
        'euiDualRange__popover',
        inputPopoverProps?.className
      )}
      inputRef={popoverRef}
      input={
        <EuiFormControlLayoutDelimited
          startControl={minInput!}
          endControl={maxInput!}
          isDisabled={disabled}
          fullWidth={fullWidth}
          compressed={compressed}
          readOnly={readOnly}
          append={append}
          prepend={prepend}
          isLoading={isLoading}
          isInvalid={isInvalid}
        />
      }
      fullWidth={fullWidth}
      isOpen={isPopoverOpen}
      closePopover={closePopover}
      disableFocusTrap={true}
      popoverScreenReaderText={dualSliderScreenReaderInstructions}
    >
      {theRange}
    </EuiInputPopover>
  ) : undefined;

  return thePopover || theRange;
};

export const EuiDualRange = forwardRef<HTMLDivElement, EuiDualRangeProps>(
  EuiDualRangeInner
);

EuiDualRange.displayName = 'EuiDualRange';
