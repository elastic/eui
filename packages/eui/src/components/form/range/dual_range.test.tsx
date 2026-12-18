/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { createRef, useState } from 'react';
import { act, fireEvent } from '@testing-library/react';
import { requiredProps } from '../../../test';
import { shouldRenderCustomStyles } from '../../../test/internal';
import { render, screen } from '../../../test/rtl';

import { EuiForm } from '../form';
import type { EuiDualRangeProps } from './types';
import { EuiDualRange } from './dual_range';

// jsdom has no layout, so the slider never reports a width. Tests that need
// one (drag math) set `mockRangeWidth`; at 0 the slider behaves as before.
let mockRangeWidth = 0;
jest.mock('../../observer/resize_observer', () => {
  const actual = jest.requireActual('../../observer/resize_observer');
  const { useEffect } = jest.requireActual('react');
  return {
    ...actual,
    EuiResizeObserver: ({
      onResize,
      children,
    }: {
      onResize: (size: { width: number; height: number }) => void;
      children: (ref: () => void) => React.ReactElement;
    }) => {
      useEffect(() => {
        if (mockRangeWidth) onResize({ width: mockRangeWidth, height: 16 });
      }, [onResize]);
      return children(() => {});
    },
  };
});

const props = {
  min: 0,
  max: 100,
  value: ['1', '8'] as EuiDualRangeProps['value'],
  onChange: () => {},
};

describe('EuiDualRange', () => {
  shouldRenderCustomStyles(<EuiDualRange {...props} {...requiredProps} />, {
    skip: { style: true },
  });
  // style is in ...rest and is spread to a different location than className/css
  shouldRenderCustomStyles(<EuiDualRange {...props} {...requiredProps} />, {
    targetSelector: '.euiRangeSlider',
    skip: { className: true, css: true },
  });
  shouldRenderCustomStyles(
    <EuiDualRange
      {...props}
      showInput="inputWithPopover"
      minInputProps={{ 'data-test-subj': 'triggerPopover' }}
    />,
    {
      skip: { parentTest: true },
      childProps: ['minInputProps', 'maxInputProps', 'inputPopoverProps'],
      renderCallback: ({ getByTestSubject }) => {
        fireEvent.focus(getByTestSubject('triggerPopover'));
      },
    }
  );

  it('renders', () => {
    const { container } = render(
      <EuiDualRange name="name" id="id" {...props} {...requiredProps} />
    );

    expect(container.firstChild).toMatchSnapshot();
  });

  describe('ref', () => {
    it('is forwarded to the range wrapper', () => {
      const ref = createRef<HTMLDivElement>();
      const { container } = render(<EuiDualRange {...props} ref={ref} />);

      expect(ref.current).toBe(container.firstChild);
      expect(ref.current).toHaveClass('euiDualRange');
    });

    it('is forwarded to the popover wrapper with `inputWithPopover`', () => {
      const ref = createRef<HTMLDivElement>();
      const inputRef = createRef<HTMLDivElement>();
      const { container } = render(
        <EuiDualRange
          {...props}
          showInput="inputWithPopover"
          inputPopoverProps={{ inputRef }}
          ref={ref}
        />
      );

      expect(ref.current).toBe(container.firstChild);
      expect(ref.current).toHaveClass('euiDualRange__popover');
      expect(inputRef.current).toBe(ref.current);
    });
  });

  describe('props', () => {
    describe('disabled', () => {
      it('renders slider role elements as interactive when disabled=false', () => {
        render(<EuiDualRange {...props} disabled={false} />);

        screen.getAllByRole('slider', { hidden: true }).forEach((element) => {
          if (element.tagName.toLowerCase() === 'input') {
            expect(element).not.toBeDisabled();
          } else {
            expect(element).toHaveAttribute('aria-disabled', 'false');
          }
        });
      });

      it('renders slider role elements as disabled when disabled=true', () => {
        render(<EuiDualRange {...props} disabled />);

        screen.getAllByRole('slider', { hidden: true }).forEach((element) => {
          if (element.tagName.toLowerCase() === 'input') {
            expect(element).toBeDisabled();
          } else {
            expect(element).toHaveAttribute('aria-disabled', 'true');
          }
        });
      });
    });

    describe('fullWidth', () => {
      it('renders using full-width layout when fullWidth=true', () => {
        const { container } = render(<EuiDualRange {...props} fullWidth />);

        expect(container.firstChild).toHaveStyleRule('max-inline-size', '100%');
      });

      it('inherits fullWidth from EuiForm', () => {
        const { container } = render(
          <EuiForm fullWidth>
            <EuiDualRange {...props} />
          </EuiForm>
        );

        expect(container.firstChild!.firstChild).toHaveStyleRule(
          'max-inline-size',
          '100%'
        );
      });
    });

    describe('compressed', () => {
      it('renders using compressed layout when compressed=true', () => {
        const { container } = render(<EuiDualRange {...props} compressed />);

        // TODO: Rule value should be extracted from the default theme
        expect(container.firstChild).toHaveStyleRule('block-size', '32px');
      });
    });

    describe('showLabels', () => {
      it('renders labels when showLabels=true', () => {
        const { container } = render(<EuiDualRange {...props} showLabels />);

        expect(container.firstChild).toMatchSnapshot();
      });
    });

    describe('showTicks', () => {
      it('renders ticks configured by tickInterval prop when showTicks=true', () => {
        render(<EuiDualRange {...props} showTicks tickInterval={20} />);

        const expectedTicks = ['0', '20', '40', '60', '80', '100'];
        const ticks = screen.getAllByRole('button');
        expect(ticks).toHaveLength(expectedTicks.length);
        ticks.forEach((element) => {
          expect(expectedTicks).toContain((element as HTMLButtonElement).value);
        });
      });

      it('renders ticks based the "ticks"s prop when showTicks=true', () => {
        const ticks = [
          { label: '20kb', value: 20 },
          { label: '100kb', value: 100 },
        ];

        const tickValues = ticks.map((tick) => tick.value.toString());

        render(
          <EuiDualRange {...props} value={[20, 100]} showTicks ticks={ticks} />
        );

        const tickElements = screen.getAllByRole('button');
        expect(tickElements).toHaveLength(ticks.length);
        tickElements.forEach((element) => {
          expect(tickValues).toContain((element as HTMLButtonElement).value);
        });
      });
    });

    describe('showRange', () => {
      it('renders range when showRange=true', () => {
        const { container } = render(<EuiDualRange {...props} showRange />);

        expect(container.firstChild).toMatchSnapshot();
      });

      it('hides range when showRange=false', () => {
        const { container } = render(
          <EuiDualRange {...props} showRange={false} />
        );

        expect(container.firstChild).toMatchSnapshot();
      });
    });

    describe('showInput', () => {
      it('renders inputs when showInput=true', () => {
        render(
          <EuiDualRange
            {...props}
            {...requiredProps}
            name="name"
            id="id"
            showInput
            minInputProps={{ 'aria-label': 'Min value' }}
            maxInputProps={{ 'aria-label': 'Max value' }}
          />
        );

        expect(
          screen.getByRole('spinbutton', { name: 'Min value' })
        ).toHaveValue(1);
        expect(
          screen.getByRole('spinbutton', { name: 'Max value' })
        ).toHaveValue(8);
      });

      it('renders inputs with popover slider when showInput="inputWithPopover"', () => {
        // Mock requestAnimationFrame to run immediately
        jest
          .spyOn(window, 'requestAnimationFrame')
          .mockImplementation((cb: Function) => cb());

        render(
          <EuiDualRange
            {...props}
            name="name"
            id="id"
            showInput="inputWithPopover"
            minInputProps={{ 'aria-label': 'Min value' }}
            inputPopoverProps={{ panelProps: { 'data-test-subj': 'test' } }}
          />
        );

        expect(screen.getAllByRole('spinbutton')).toHaveLength(2);

        fireEvent.focus(screen.getByRole('spinbutton', { name: 'Min value' }));

        expect(screen.getByRole('dialog')).toBeDefined();
        expect(screen.getAllByRole('slider')).toHaveLength(2);
        expect(screen.getByTestSubject('test')).toBeInTheDocument();

        jest.restoreAllMocks();
      });

      it('correctly defaults to min/max props if the lower or upper value is an empty string', () => {
        const props = {
          showInput: true,
          min: -50,
          max: 50,
          minInputProps: { 'aria-label': 'Min value' },
          maxInputProps: { 'aria-label': 'Max value' },
          onChange: () => {},
        };

        const { getByLabelText, rerender } = render(
          <EuiDualRange {...props} value={['20', '']} />
        );
        expect(getByLabelText('Min value')).toHaveAttribute('min', '-50');
        expect(getByLabelText('Min value')).toHaveAttribute('max', '50');

        rerender(<EuiDualRange {...props} value={['', '30']} />);
        expect(getByLabelText('Max value')).toHaveAttribute('min', '-50');
        expect(getByLabelText('Max value')).toHaveAttribute('max', '50');

        rerender(<EuiDualRange {...props} value={['', '']} />);
        expect(getByLabelText('Min value')).not.toBeInvalid();
        expect(getByLabelText('Max value')).not.toBeInvalid();
      });
    });

    describe('loading', () => {
      it('renders loading state when showInput="inputWithPopover" and loading=true', () => {
        render(
          <EuiDualRange
            {...props}
            name="name"
            id="id"
            showInput="inputWithPopover"
            isLoading
          />
        );

        expect(screen.getByRole('progressbar')).toBeVisible();
      });
    });

    describe('levels', () => {
      it('renders levels when levels prop is set', () => {
        const { container } = render(
          <EuiDualRange
            {...props}
            levels={[
              {
                min: 0,
                max: 20,
                color: 'danger',
              },
              {
                min: 20,
                max: 100,
                color: 'success',
              },
            ]}
          />
        );

        expect(container.firstChild).toMatchSnapshot();
      });
    });

    describe('isDraggable', () => {
      it('renders draggable track when isDraggable=true', () => {
        const { container } = render(<EuiDualRange {...props} isDraggable />);

        expect(container.firstChild).toMatchSnapshot();
      });
    });

    describe('value', () => {
      it('accepts numbers', () => {
        const { container } = render(
          <EuiDualRange {...props} value={[1, 8]} />
        );

        expect(container.firstChild).toMatchSnapshot();
      });

      it('accepts empty strings', () => {
        const { container } = render(
          <EuiDualRange {...props} value={['', '']} />
        );

        expect(container.firstChild).toMatchSnapshot();
      });
    });

    describe('minInputProps', () => {
      it('applies passed props to min input', () => {
        const { container } = render(
          <EuiDualRange
            {...props}
            showInput
            minInputProps={{ 'aria-label': 'Min value' }}
          />
        );

        expect(container.firstChild).toMatchSnapshot();
      });

      it('allows overriding default props', () => {
        const { container } = render(
          <EuiDualRange {...props} showInput minInputProps={{ value: '123' }} />
        );

        expect(container.firstChild).toMatchSnapshot();
      });
    });

    describe('maxInputProps', () => {
      it('applies passed props to max input', () => {
        const { container } = render(
          <EuiDualRange
            {...props}
            showInput
            maxInputProps={{ 'aria-label': 'Max value' }}
          />
        );

        expect(container.firstChild).toMatchSnapshot();
      });

      it('allows overriding default props', () => {
        const { container } = render(
          <EuiDualRange {...props} showInput maxInputProps={{ value: '123' }} />
        );

        expect(container.firstChild).toMatchSnapshot();
      });
    });
  });

  describe('behavior', () => {
    // Keeps `value` in state so each interaction sees the previous one's result,
    // as in a real controlled usage.
    const ControlledDualRange = ({
      initialValue,
      onChange,
      ...rest
    }: Omit<EuiDualRangeProps, 'value' | 'onChange'> & {
      initialValue: EuiDualRangeProps['value'];
      onChange?: EuiDualRangeProps['onChange'];
    }) => {
      const [value, setValue] = useState(initialValue);
      return (
        <EuiDualRange
          {...rest}
          value={value}
          onChange={(newValue, isValid, event) => {
            setValue(newValue);
            onChange?.(newValue, isValid, event);
          }}
        />
      );
    };

    const getThumbs = () => {
      const [lower, upper] = screen
        .getAllByRole('slider')
        .filter((element) => element.className.includes('euiRangeThumb'));
      return { lower, upper };
    };

    describe('keyboard', () => {
      it('moves the lower and upper thumbs by one step', () => {
        const onChange = jest.fn();
        render(
          <ControlledDualRange
            min={0}
            max={100}
            initialValue={[10, 20]}
            onChange={onChange}
          />
        );
        const { lower, upper } = getThumbs();

        fireEvent.keyDown(lower, { key: 'ArrowRight' });
        expect(onChange).toHaveBeenLastCalledWith(
          [11, 20],
          true,
          expect.anything()
        );

        fireEvent.keyDown(lower, { key: 'ArrowDown' });
        expect(onChange).toHaveBeenLastCalledWith(
          [10, 20],
          true,
          expect.anything()
        );

        fireEvent.keyDown(upper, { key: 'ArrowUp' });
        expect(onChange).toHaveBeenLastCalledWith(
          [10, 21],
          true,
          expect.anything()
        );

        fireEvent.keyDown(upper, { key: 'ArrowLeft' });
        expect(onChange).toHaveBeenLastCalledWith(
          [10, 20],
          true,
          expect.anything()
        );
      });

      it('moves by `step`', () => {
        const onChange = jest.fn();
        render(
          <ControlledDualRange
            min={0}
            max={100}
            step={5}
            initialValue={[10, 20]}
            onChange={onChange}
          />
        );

        fireEvent.keyDown(getThumbs().lower, { key: 'ArrowRight' });
        expect(onChange).toHaveBeenLastCalledWith(
          [15, 20],
          true,
          expect.anything()
        );
      });

      it('does not move a thumb past `min`, `max` or the other thumb', () => {
        const onChange = jest.fn();
        render(
          <ControlledDualRange
            min={0}
            max={1}
            initialValue={[0, 1]}
            onChange={onChange}
          />
        );
        const { lower, upper } = getThumbs();

        fireEvent.keyDown(lower, { key: 'ArrowLeft' });
        fireEvent.keyDown(lower, { key: 'ArrowRight' });
        fireEvent.keyDown(upper, { key: 'ArrowLeft' });
        fireEvent.keyDown(upper, { key: 'ArrowRight' });

        expect(onChange).not.toHaveBeenCalled();
      });

      it('moves both values with the draggable bar', () => {
        const onChange = jest.fn();
        render(
          <ControlledDualRange
            min={0}
            max={100}
            isDraggable
            initialValue={[10, 20]}
            onChange={onChange}
          />
        );
        const draggable = screen
          .getAllByRole('slider')
          .find((element) => element.className.includes('euiRangeDraggable'))!;

        fireEvent.keyDown(draggable, { key: 'ArrowRight' });
        expect(onChange).toHaveBeenLastCalledWith(
          [11, 21],
          true,
          expect.anything()
        );

        fireEvent.keyDown(draggable, { key: 'ArrowLeft' });
        fireEvent.keyDown(draggable, { key: 'ArrowLeft' });
        expect(onChange).toHaveBeenLastCalledWith(
          [9, 19],
          true,
          expect.anything()
        );
      });

      it('resets empty values to the range ends on an arrow key', () => {
        const onChange = jest.fn();
        render(
          <EuiDualRange
            min={0}
            max={100}
            value={['', '']}
            onChange={onChange}
          />
        );

        fireEvent.keyDown(getThumbs().lower, { key: 'ArrowRight' });

        expect(onChange).toHaveBeenCalledWith(
          [0, 100],
          true,
          expect.anything()
        );
      });
    });

    describe('dragging', () => {
      beforeEach(() => {
        jest.useFakeTimers();
        // 100px for a 0–100 range, so 1px moves the range by 1
        mockRangeWidth = 100;
      });

      afterEach(() => {
        mockRangeWidth = 0;
        jest.useRealTimers();
      });

      it('moves the range on every mouse move of a drag', () => {
        const onChange = jest.fn();
        render(
          <ControlledDualRange
            min={0}
            max={100}
            isDraggable
            initialValue={[10, 20]}
            onChange={onChange}
          />
        );
        const draggable = screen
          .getAllByRole('slider')
          .find((element) => element.className.includes('euiRangeDraggable'))!;

        // jsdom derives `pageX` from `clientX`
        fireEvent.mouseDown(draggable.firstElementChild!, { clientX: 50 });
        // Mouse moves are throttled to one per 50ms
        const moveMouseTo = (clientX: number) => {
          act(() => jest.advanceTimersByTime(60));
          fireEvent.mouseMove(document, { clientX });
        };
        moveMouseTo(55);
        moveMouseTo(60);
        moveMouseTo(70);
        fireEvent.mouseUp(document);

        expect(onChange.mock.calls.map(([value]) => value)).toEqual([
          [15, 25],
          [20, 30],
          [30, 40],
        ]);
        const { lower, upper } = getThumbs();
        expect(lower).toHaveAttribute('aria-valuenow', '30');
        expect(upper).toHaveAttribute('aria-valuenow', '40');
      });
    });

    describe('input popover', () => {
      beforeEach(() => {
        jest.useFakeTimers();
        jest
          .spyOn(window, 'requestAnimationFrame')
          .mockImplementation((cb: FrameRequestCallback) => {
            cb(0);
            return 0;
          });
      });

      afterEach(() => {
        jest.restoreAllMocks();
        jest.useRealTimers();
      });

      const renderWithPopover = (onBlur = jest.fn()) =>
        render(
          <EuiDualRange
            {...props}
            showInput="inputWithPopover"
            minInputProps={{ 'aria-label': 'Min value' }}
            maxInputProps={{ 'aria-label': 'Max value' }}
            onBlur={onBlur}
          />
        );

      it('opens on input focus and closes on Escape', () => {
        renderWithPopover();
        const minInput = screen.getByRole('spinbutton', { name: 'Min value' });

        act(() => minInput.focus());
        expect(screen.getByRole('dialog')).toBeInTheDocument();

        fireEvent.keyDown(minInput, { key: 'Escape' });
        act(() => jest.runAllTimers());
        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
      });

      it('stays open when the input loses focus right after gaining it', () => {
        // Focus moving from the input into the popover (e.g. to the slider)
        // must not close it. Safari sends no focus events for range inputs,
        // so the component waits 200ms before deciding.
        const onBlur = jest.fn();
        renderWithPopover(onBlur);
        const minInput = screen.getByRole('spinbutton', { name: 'Min value' });

        act(() => minInput.focus());
        act(() => minInput.blur());
        act(() => jest.advanceTimersByTime(200));

        expect(onBlur).not.toHaveBeenCalled();
        expect(screen.getByRole('dialog')).toBeInTheDocument();
      });
    });
  });
});
