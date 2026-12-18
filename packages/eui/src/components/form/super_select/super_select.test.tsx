/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { createRef } from 'react';
import { act, fireEvent } from '@testing-library/react';
import { render, screen, waitForEuiPopoverOpen } from '../../../test/rtl';
import { shouldRenderCustomStyles } from '../../../test/internal';
import { requiredProps } from '../../../test';

import { EuiFormRow } from '../form_row';

import { EuiSuperSelect, type EuiSuperSelectRef } from './super_select';

const options = [
  { value: '1', inputDisplay: 'Option #1' },
  { value: '2', inputDisplay: 'Option #2' },
];

describe('EuiSuperSelect', () => {
  shouldRenderCustomStyles(
    <EuiSuperSelect aria-label="Super select" options={options} />,
    {
      childProps: ['popoverProps'],
    }
  );

  const openDropdown = () => {
    fireEvent.click(screen.getByRole('button'));
    waitForEuiPopoverOpen();
  };

  it('renders', () => {
    const { baseElement } = render(
      <EuiSuperSelect {...requiredProps} options={options} />
    );
    openDropdown();

    expect(baseElement).toMatchSnapshot();
  });

  it('does not render options with nullish values', () => {
    // PropTypes complains about the null, but devs may ignore console errors
    silenceErrors();

    const { queryByTestSubject } = render(
      <EuiSuperSelect
        aria-label="Super select"
        options={[
          // @ts-expect-error - it's possible consumers won't be using TS
          { value: null, 'data-test-subj': 'not-rendered' },
          { value: '', 'data-test-subj': 'rendered' },
        ]}
      />
    );
    openDropdown();

    expect(queryByTestSubject('not-rendered')).not.toBeInTheDocument();
    expect(queryByTestSubject('rendered')).toBeInTheDocument();

    restoreErrors();
  });

  it('applies the correct label IDs when wrapped in an EuiFormRow', () => {
    const { getByTestSubject } = render(
      <EuiFormRow label="Label" helpText="Description" id="test">
        <EuiSuperSelect options={options} data-test-subj="controlButton" />
      </EuiFormRow>
    );
    const control = getByTestSubject('controlButton');

    expect(control).toHaveAttribute('id', 'test-button');
    expect(control).toHaveAttribute(
      'aria-labelledby',
      'test-button test-label'
    );
    expect(control).toHaveAttribute('aria-describedby', 'test-help-0');
  });

  it('combines an `aria-label` with the selected value instead of overriding it', () => {
    const { getByTestSubject, getByText } = render(
      <EuiSuperSelect
        options={options}
        valueOfSelected="2"
        aria-label="Label"
        data-test-subj="controlButton"
      />
    );
    const control = getByTestSubject('controlButton');

    expect(control).not.toHaveAttribute('aria-label');
    expect(control).toHaveAccessibleName('Option #2 Label');
    expect(getByText('Label')).toBeInTheDocument();
  });

  it('combines an `aria-labelledby` with the selected value instead of overriding it', () => {
    const { getByTestSubject } = render(
      <>
        <span id="external-label">Label</span>
        <EuiSuperSelect
          options={options}
          valueOfSelected="2"
          aria-labelledby="external-label"
          data-test-subj="controlButton"
        />
      </>
    );
    const control = getByTestSubject('controlButton');

    expect(control).toHaveAttribute(
      'aria-labelledby',
      `${control.id} external-label`
    );
    expect(control).toHaveAccessibleName('Option #2 Label');
  });

  it('does not set `aria-labelledby` when no external label is passed', () => {
    const { getByTestSubject } = render(
      // eslint-disable-next-line @elastic/eui/no-unnamed-interactive-element -- The selected value provides the fallback accessible name in this test.
      <EuiSuperSelect
        options={options}
        valueOfSelected="2"
        data-test-subj="controlButton"
      />
    );
    const control = getByTestSubject('controlButton');

    expect(control).not.toHaveAttribute('aria-labelledby');
    expect(control).toHaveAccessibleName('Option #2');
  });

  describe('props', () => {
    test('fullWidth', () => {
      const { container } = render(
        <EuiSuperSelect aria-label="Super select" options={options} fullWidth />
      );

      expect(container.firstChild).toMatchSnapshot();
    });

    test('compressed', () => {
      const { container } = render(
        <EuiSuperSelect
          aria-label="Super select"
          options={options}
          compressed
        />
      );

      expect(container.firstChild).toMatchSnapshot();
    });

    test('prepend and append', () => {
      const { container } = render(
        <EuiSuperSelect
          aria-label="Super select"
          options={options}
          prepend="prepend"
          append="append"
        />
      );

      expect(container.firstChild).toMatchSnapshot();
    });

    test('valueOfSelected', () => {
      const { getByRole } = render(
        <EuiSuperSelect
          aria-label="Super select"
          options={options}
          valueOfSelected="2"
        />
      );

      expect(getByRole('button')).toHaveTextContent('Option #2');
    });

    test('options.dropdownDisplay', () => {
      const { queryByText } = render(
        <EuiSuperSelect
          aria-label="Super select"
          options={[
            {
              value: '1',
              inputDisplay: 'Input display test',
              dropdownDisplay: 'Dropdown display test',
            },
          ]}
          valueOfSelected="1"
        />
      );
      expect(queryByText('Input display test')).toBeInTheDocument();
      expect(queryByText('Dropdown display test')).not.toBeInTheDocument();

      openDropdown();
      expect(queryByText('Dropdown display test')).toBeInTheDocument();
    });

    test('options.rest', () => {
      const { getByTestSubject } = render(
        <EuiSuperSelect
          aria-label="Super select"
          options={[
            {
              value: '2',
              inputDisplay: 'Option #2',
              'data-test-subj': 'option2',
              disabled: true,
            },
          ]}
        />
      );
      openDropdown();

      expect(getByTestSubject('option2')).toBeDisabled();
    });

    it('does not open the listbox if no options are provided', () => {
      const { queryByRole, getByRole } = render(
        <EuiSuperSelect aria-label="Super select" options={[]} />
      );

      fireEvent.click(getByRole('button'));
      expect(queryByRole('listbox')).not.toBeInTheDocument();
    });

    test('popoverProps', () => {
      render(
        <EuiSuperSelect
          aria-label="Super select"
          options={options}
          popoverProps={{
            className: 'goes-on-outermost-wrapper',
            panelClassName: 'goes-on-popover-panel',
            repositionOnScroll: true,
          }}
        />
      );
      openDropdown();

      expect(
        document.querySelector('.goes-on-outermost-wrapper')
      ).toBeInTheDocument();
      expect(
        document.querySelector('.goes-on-popover-panel')
      ).toBeInTheDocument();
    });

    test('onChange', () => {
      const onChange = jest.fn();

      const { getByTestSubject } = render(
        <EuiSuperSelect
          aria-label="Super select"
          options={[{ value: 'value1', 'data-test-subj': 'option1' }]}
          onChange={onChange}
        />
      );
      openDropdown();

      fireEvent.click(getByTestSubject('option1'));
      expect(onChange).toHaveBeenCalledWith('value1');
    });
  });

  describe('ref', () => {
    afterEach(() => {
      jest.useRealTimers();
    });

    it('exposes openPopover and closePopover', () => {
      jest.useFakeTimers();

      const ref = createRef<EuiSuperSelectRef>();
      const { queryByRole } = render(
        <EuiSuperSelect aria-label="Super select" ref={ref} options={options} />
      );

      expect(queryByRole('listbox')).not.toBeInTheDocument();

      act(() => {
        ref.current?.openPopover();
        jest.runOnlyPendingTimers();
      });

      expect(queryByRole('listbox')).toBeInTheDocument();

      act(() => {
        ref.current?.closePopover();
        jest.runAllTimers();
      });

      expect(document.querySelector('[data-popover-open]')).toBeFalsy();
    });
  });

  // No assertions or rendering on these tests - they're here to check that ts/lint passes or fails
  describe('typing', () => {
    // Silence expected propTypes errors
    beforeAll(() => silenceErrors());
    afterAll(() => restoreErrors());

    it('defaults to string values', () => {
      <EuiSuperSelect
        aria-label="Super select"
        options={[{ value: 'string' }]}
        valueOfSelected="string"
      />;
    });

    it('allows customizing the value type via TS generic', () => {
      <EuiSuperSelect<number>
        aria-label="Super select"
        options={[{ value: 2 }]}
        valueOfSelected={2}
      />;
      <EuiSuperSelect<number>
        aria-label="Super select"
        // @ts-expect-error should error since it expects a number
        options={[{ value: 'should error' }]}
        // @ts-expect-error should error since it expects a number
        valueOfSelected="2"
      />;

      <EuiSuperSelect<boolean>
        aria-label="Super select"
        options={[{ value: true }]}
        valueOfSelected={true}
      />;
      <EuiSuperSelect<number>
        aria-label="Super select"
        // @ts-expect-error should error since it expects a number
        options={[{ value: 'should error' }]}
        // @ts-expect-error should error since it expects a number
        valueOfSelected="true"
      />;

      <EuiSuperSelect<string | boolean | number>
        aria-label="Super select"
        options={[{ value: '' }, { value: false }, { value: 0 }]}
        valueOfSelected={false}
      />;
    });

    it('errors on nullish values', () => {
      // @ts-expect-error - 'null is not assignable to never'
      <EuiSuperSelect aria-label="Super select" options={[{ value: null }]} />;
      // @ts-expect-error - 'value is missing'
      <EuiSuperSelect<boolean> aria-label="Super select" options={[{}]} />;
      <EuiSuperSelect<string | undefined>
        aria-label="Super select"
        // @ts-expect-error - should not allow the generic to be nullable
        options={[{ value: undefined }]}
      />;
      <EuiSuperSelect
        aria-label="Super select"
        options={[]}
        // @ts-expect-error - 'null is not assignable to undefined'
        valueOfSelected={null}
      />;
    });
  });
});

const originalConsoleError = console.error;
const silenceErrors = () => {
  console.error = () => {};
};
const restoreErrors = () => {
  console.error = originalConsoleError;
};
