/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React from 'react';
import { act, createEvent, fireEvent, waitFor } from '@testing-library/react';
import { render, showEuiComboBoxOptions } from '../../test/rtl';
import {
  shouldRenderCustomStyles,
  testOnReactVersion,
} from '../../test/internal';
import { requiredProps } from '../../test';

import { keys } from '../../services';
import { EuiPopover } from '../popover';
import { EuiComboBox } from './combo_box';
import type { EuiComboBoxOptionOption } from './types';

interface Options {
  'data-test-subj'?: string;
  label: string;
  toolTipContent?: string;
  toolTipProps?: {};
}
const options: Options[] = [
  {
    'data-test-subj': 'titanOption',
    label: 'Titan',
  },
  { label: 'Enceladus' },
  { label: 'Mimas' },
  { label: 'Dione' },
  { label: 'Iapetus' },
  { label: 'Phoebe' },
  { label: 'Rhea' },
  {
    label:
      "Pandora is one of Saturn's moons, named for a Titaness of Greek mythology",
  },
  { label: 'Tethys' },
  { label: 'Hyperion' },
];

describe('EuiComboBox', () => {
  shouldRenderCustomStyles(<EuiComboBox aria-label="Combo box" />);

  shouldRenderCustomStyles(
    <EuiComboBox
      aria-label="Combo box"
      options={[{ label: 'test', truncationProps: { truncation: 'middle' } }]}
    />,
    {
      skip: { parentTest: true },
      childProps: ['truncationProps', 'options[0]'],
      renderCallback: showEuiComboBoxOptions,
    }
  );

  it('renders', () => {
    const { container } = render(<EuiComboBox {...requiredProps} />);

    expect(container.firstChild).toMatchSnapshot();
  });

  it('supports thousands of options in an options group', () => {
    // tests for a regression: RangeError: Maximum call stack size exceeded
    // https://mathiasbynens.be/demo/javascript-argument-count
    const options: EuiComboBoxOptionOption[] = [{ label: 'test', options: [] }];
    for (let i = 0; i < 250000; i++) {
      options[0].options?.push({ label: `option ${i}` });
    }

    render(<EuiComboBox {...requiredProps} options={options} />);
  });

  // React 16 for some reason doesn't snapshot the screen reader text
  testOnReactVersion(['17', '18'])(
    'renders the options list dropdown',
    async () => {
      const { baseElement } = render(
        <EuiComboBox
          aria-label="Combo box"
          options={options}
          data-test-subj="alsoGetsAppliedToOptionsList"
        />
      );
      await showEuiComboBoxOptions();

      expect(baseElement).toMatchSnapshot();
    }
  );

  it('renders selectedOptions as pills', () => {
    const { getAllByTestSubject } = render(
      <EuiComboBox
        aria-label="Combo box"
        options={options}
        selectedOptions={[options[2], options[4]]}
      />
    );
    const selections = getAllByTestSubject('euiComboBoxPill');

    expect(selections).toHaveLength(2);
    expect(selections[0]).toHaveTextContent(options[2].label);
    expect(selections[1]).toHaveTextContent(options[4].label);
  });

  describe('props', () => {
    describe('option.prepend & option.append', () => {
      const options = [
        { label: '1', prepend: <span data-test-subj="prepend">Pre</span> },
        { label: '2', append: <span data-test-subj="append">Post</span> },
      ];

      it('renders in pills', () => {
        const { getByTestSubject } = render(
          <EuiComboBox
            aria-label="Combo box"
            options={options}
            selectedOptions={options}
          />
        );

        expect(getByTestSubject('prepend')).toBeInTheDocument();
        expect(getByTestSubject('append')).toBeInTheDocument();
      });

      test('renders in the options dropdown', async () => {
        const { getByTestSubject } = render(
          <EuiComboBox aria-label="Combo box" options={options} />
        );
        await showEuiComboBoxOptions();

        expect(getByTestSubject('prepend')).toBeInTheDocument();
        expect(getByTestSubject('append')).toBeInTheDocument();
      });

      test('renders in single selection', () => {
        const { getByTestSubject, queryByTestSubject } = render(
          <EuiComboBox
            aria-label="Combo box"
            options={options}
            selectedOptions={[options[0]]}
            singleSelection={{ asPlainText: true }}
          />
        );

        expect(getByTestSubject('prepend')).toBeInTheDocument();
        expect(queryByTestSubject('append')).not.toBeInTheDocument();
      });
    });

    describe('prepend & append', () => {
      it('renders with multiple selections', () => {
        const { getByText } = render(
          <EuiComboBox
            aria-label="Multiple selection with prepend and append"
            options={options}
            selectedOptions={[options[0]]}
            prepend="Prepend"
            append="Append"
          />
        );
        expect(getByText('Prepend')).toBeInTheDocument();
        expect(getByText('Append')).toBeInTheDocument();
      });

      it.each(['wrap', 'collapse'] as const)(
        'renders with selectionDisplay="%s"',
        (selectionDisplay) => {
          const { getByText } = render(
            <EuiComboBox
              aria-label="Multiple selection with prepend and append"
              options={options}
              selectedOptions={[options[0]]}
              selectionDisplay={selectionDisplay}
              prepend="Prepend"
              append="Append"
            />
          );
          expect(getByText('Prepend')).toBeInTheDocument();
          expect(getByText('Append')).toBeInTheDocument();
        }
      );

      it('keeps combo box navigation attributes and keys on the input', () => {
        const { getByTestSubject } = render(
          <EuiComboBox
            aria-label="Combobox with append button"
            options={options}
            selectionDisplay="wrap"
            append={
              <button type="button" data-test-subj="appendButton">
                Append
              </button>
            }
          />
        );
        const appendButton = getByTestSubject('appendButton');
        const input = getByTestSubject('comboBoxSearchInput');

        fireEvent.keyDown(appendButton, { key: keys.ARROW_DOWN });

        expect(appendButton).not.toHaveAttribute('aria-expanded');
        expect(appendButton).not.toHaveAttribute('aria-controls');
        expect(input).toHaveAttribute('aria-expanded', 'false');
        expect(input).toHaveAttribute('aria-controls', '');
      });
    });

    describe('keys pressed in portals', () => {
      it('leaves keys pressed in a popover rendered by the append alone', async () => {
        const onKeyDown = jest.fn();
        const { getByTestSubject, findByTestSubject } = render(
          <EuiComboBox
            aria-label="Combobox with an append popover"
            options={options}
            onKeyDown={onKeyDown}
            append={
              <EuiPopover
                button={<button type="button">Open</button>}
                isOpen
                closePopover={() => {}}
              >
                <textarea data-test-subj="portalTextarea" />
              </EuiPopover>
            }
          />
        );
        const textarea = await findByTestSubject('portalTextarea');
        // The popover is rendered in a portal, not inside the combo box
        expect(getByTestSubject('comboBoxInput').contains(textarea)).toBe(
          false
        );

        const event = createEvent.keyDown(textarea, { key: keys.ARROW_DOWN });
        fireEvent(textarea, event);

        expect(event.defaultPrevented).toBe(false);
        expect(getByTestSubject('comboBoxSearchInput')).toHaveAttribute(
          'aria-expanded',
          'false'
        );
        expect(onKeyDown).toHaveBeenCalledTimes(1);
      });
    });

    describe('keyboard handling of inner controls', () => {
      it('opens the list on Arrow Down from the clear and pill remove buttons', () => {
        const { getByTestSubject, container } = render(
          <EuiComboBox
            aria-label="Combobox"
            options={options}
            selectedOptions={[options[0]]}
          />
        );
        const input = getByTestSubject('comboBoxSearchInput');
        expect(input).toHaveAttribute('aria-expanded', 'false');

        fireEvent.keyDown(getByTestSubject('comboBoxClearButton'), {
          key: keys.ARROW_DOWN,
        });
        expect(input).toHaveAttribute('aria-expanded', 'true');

        fireEvent.keyDown(input, { key: keys.ESCAPE });
        expect(input).toHaveAttribute('aria-expanded', 'false');

        fireEvent.keyDown(container.querySelector('.euiBadge button')!, {
          key: keys.ARROW_DOWN,
        });
        expect(input).toHaveAttribute('aria-expanded', 'true');
      });
    });

    describe('selectionDisplay="collapse"', () => {
      const clientWidth = Object.getOwnPropertyDescriptor(
        Element.prototype,
        'clientWidth'
      )!;
      const offsetWidth = Object.getOwnPropertyDescriptor(
        HTMLElement.prototype,
        'offsetWidth'
      )!;

      let controlWidth = 400;
      let pillWidth = 100;

      beforeAll(() => {
        // jsdom has no layout: fake a 400px wide control with 100px pills
        Object.defineProperty(Element.prototype, 'clientWidth', {
          configurable: true,
          get: () => controlWidth,
        });
        Object.defineProperty(HTMLElement.prototype, 'offsetWidth', {
          configurable: true,
          get(this: HTMLElement) {
            // Only the selections change width, not the badge used to measure
            return this.classList.contains('euiComboBoxPill') ? pillWidth : 100;
          },
        });
      });
      afterEach(() => {
        controlWidth = 400;
        pillWidth = 100;
      });
      afterAll(() => {
        Object.defineProperty(Element.prototype, 'clientWidth', clientWidth);
        Object.defineProperty(
          HTMLElement.prototype,
          'offsetWidth',
          offsetWidth
        );
      });

      it('folds selections that do not fit into a +N badge', () => {
        const { getByTestSubject, container } = render(
          <EuiComboBox
            aria-label="Combo box"
            options={options}
            selectedOptions={options.slice(0, 6)}
            selectionDisplay="collapse"
          />
        );

        const badge = getByTestSubject('comboBoxCollapsedBadge');
        expect(badge).toHaveTextContent(/^\+\d+$/);
        const hidden = container.querySelectorAll(
          '.euiComboBoxPill--collapsed'
        );
        expect(`+${hidden.length}`).toBe(badge.textContent);
        expect(badge).toHaveAttribute(
          'aria-label',
          `Show ${hidden.length} hidden selections`
        );
        expect(badge).toHaveAttribute('aria-haspopup', 'dialog');
      });

      it('renders the spacer after the input in collapse mode only', () => {
        const { container, rerender } = render(
          <EuiComboBox
            aria-label="Combo box"
            options={options}
            selectedOptions={options.slice(0, 6)}
            selectionDisplay="collapse"
          />
        );
        const spacers = () =>
          container.querySelectorAll('.euiComboBoxCollapsedSpacer');

        // with hidden selections
        expect(
          container.querySelectorAll('.euiComboBoxPill--collapsed').length
        ).toBeGreaterThan(0);
        expect(spacers()).toHaveLength(1);

        // and when everything fits
        rerender(
          <EuiComboBox
            aria-label="Combo box"
            options={options}
            selectedOptions={options.slice(0, 2)}
            selectionDisplay="collapse"
          />
        );
        expect(spacers()).toHaveLength(1);

        rerender(
          <EuiComboBox
            aria-label="Combo box"
            options={options}
            selectedOptions={options.slice(0, 2)}
          />
        );
        expect(spacers()).toHaveLength(0);
      });

      it('prevents the +N trigger from submitting a form', () => {
        const { getByTestSubject } = render(
          <form>
            <EuiComboBox
              aria-label="Combobox inside a form"
              options={options}
              selectedOptions={options.slice(0, 6)}
              selectionDisplay="collapse"
            />
          </form>
        );
        const badge = getByTestSubject('comboBoxCollapsedBadge');
        const clickEvent = createEvent.click(badge);

        fireEvent(badge, clickEvent);

        expect(clickEvent.defaultPrevented).toBe(true);
      });

      it('merges custom option classes and forwards option props to overflow pills', async () => {
        const selectedOptions = options.slice(0, 6).map((option, index) =>
          index === 5
            ? {
                ...option,
                className: 'custom-pill',
                'aria-label': 'Custom hidden selection',
                'data-test-subj': 'customHiddenSelection',
                disabled: true,
                onClick: jest.fn(),
              }
            : option
        );
        const { getByTestSubject, findByTestSubject } = render(
          <EuiComboBox
            aria-label="Combobox with custom overflow selection"
            options={options}
            selectedOptions={selectedOptions}
            selectionDisplay="collapse"
          />
        );

        fireEvent.click(getByTestSubject('comboBoxCollapsedBadge'));
        const popover = await findByTestSubject('comboBoxCollapsedPopover');
        const hiddenPill = popover.querySelector<HTMLElement>(
          '[data-test-subj="customHiddenSelection"]'
        );

        expect(hiddenPill).toHaveClass('custom-pill');
        expect(hiddenPill).toHaveAttribute(
          'aria-label',
          'Custom hidden selection'
        );
        expect(hiddenPill).toBeDisabled();
      });

      it('lists the hidden selections in a popover where they can be removed', async () => {
        const onChange = jest.fn();
        const { getByTestSubject, findByTestSubject } = render(
          <EuiComboBox
            aria-label="Combobox with removable overflow selections"
            options={options}
            selectedOptions={options.slice(0, 6)}
            selectionDisplay="collapse"
            onChange={onChange}
          />
        );

        fireEvent.click(getByTestSubject('comboBoxCollapsedBadge'));
        const popover = await findByTestSubject('comboBoxCollapsedPopover');
        expect(popover).toHaveAttribute('role', 'dialog');
        expect(popover).toHaveAttribute('aria-label', 'Hidden selections');
        const pill = popover.querySelector('.euiComboBoxPill')!;
        fireEvent.click(pill.querySelector('button')!);

        expect(onChange).toHaveBeenCalledTimes(1);
      });

      it('does not commit a search draft when focus enters the hidden selections dialog', async () => {
        const onCreateOption = jest.fn();
        const { getByTestSubject, findByTestSubject } = render(
          <EuiComboBox
            aria-label="Combobox with a search draft"
            options={options}
            selectedOptions={options.slice(0, 6)}
            selectionDisplay="collapse"
            onCreateOption={onCreateOption}
          />
        );
        const input = getByTestSubject('comboBoxSearchInput');
        fireEvent.change(input, { target: { value: 'Draft' } });
        fireEvent.click(getByTestSubject('comboBoxCollapsedBadge'));

        const popover = await findByTestSubject('comboBoxCollapsedPopover');
        fireEvent.blur(input, { relatedTarget: popover });

        expect(onCreateOption).not.toHaveBeenCalled();
      });

      it('closes the options list when opening the hidden selections', async () => {
        const { getByTestSubject, findByTestSubject } = render(
          <EuiComboBox
            aria-label="Combobox with hidden selections"
            options={options}
            selectedOptions={options.slice(0, 6)}
            selectionDisplay="collapse"
          />
        );
        const input = getByTestSubject('comboBoxSearchInput');
        fireEvent.keyDown(input, { key: keys.ARROW_DOWN });
        expect(input).toHaveAttribute('aria-expanded', 'true');

        fireEvent.click(getByTestSubject('comboBoxCollapsedBadge'));

        await findByTestSubject('comboBoxCollapsedPopover');
        expect(input).toHaveAttribute('aria-expanded', 'false');
      });

      it('does not open the options list when clicking the panel of the hidden selections', async () => {
        const { getByTestSubject, findByTestSubject } = render(
          <EuiComboBox
            aria-label="Combobox with hidden selections"
            options={options}
            selectedOptions={options.slice(0, 6)}
            selectionDisplay="collapse"
          />
        );
        const input = getByTestSubject('comboBoxSearchInput');
        fireEvent.click(getByTestSubject('comboBoxCollapsedBadge'));

        // The panel is rendered in a portal, but a click on it (e.g. on its
        // padding, outside of the list of pills) still bubbles to the combo box
        fireEvent.click(await findByTestSubject('comboBoxCollapsedPopover'));

        expect(input).toHaveAttribute('aria-expanded', 'false');
      });

      it('keeps the options list closed when closing the hidden selections', async () => {
        const { getByTestSubject, findByTestSubject, queryByTestSubject } =
          render(
            <EuiComboBox
              aria-label="Combobox with hidden selections"
              options={options}
              selectedOptions={options.slice(0, 6)}
              selectionDisplay="collapse"
            />
          );
        const badge = getByTestSubject('comboBoxCollapsedBadge');

        fireEvent.click(badge);
        await findByTestSubject('comboBoxCollapsedPopover');
        fireEvent.click(badge);

        await waitFor(() =>
          expect(queryByTestSubject('comboBoxCollapsedPopover')).toBeNull()
        );
        expect(getByTestSubject('comboBoxSearchInput')).toHaveAttribute(
          'aria-expanded',
          'false'
        );
      });

      it('leaves keys pressed on the +N trigger alone', () => {
        const onKeyDown = jest.fn();
        const { getByTestSubject } = render(
          <EuiComboBox
            aria-label="Combobox with hidden selections"
            options={options}
            selectedOptions={options.slice(0, 6)}
            selectionDisplay="collapse"
            onKeyDown={onKeyDown}
          />
        );

        const event = createEvent.keyDown(
          getByTestSubject('comboBoxCollapsedBadge'),
          { key: keys.ARROW_DOWN }
        );
        fireEvent(getByTestSubject('comboBoxCollapsedBadge'), event);

        expect(event.defaultPrevented).toBe(false);
        expect(getByTestSubject('comboBoxSearchInput')).toHaveAttribute(
          'aria-expanded',
          'false'
        );
        expect(onKeyDown).toHaveBeenCalledTimes(1);
      });

      it('does not mark a search draft as invalid while the hidden selections are shown', async () => {
        const { getByTestSubject, findByTestSubject, container } = render(
          <EuiComboBox
            aria-label="Combobox with a search draft"
            options={options}
            selectedOptions={options.slice(0, 6)}
            selectionDisplay="collapse"
          />
        );
        const input = getByTestSubject('comboBoxSearchInput');
        fireEvent.focus(input);
        fireEvent.change(input, { target: { value: 'Draft' } });
        expect(input).toHaveAttribute('aria-invalid', 'false');

        fireEvent.click(getByTestSubject('comboBoxCollapsedBadge'));
        await findByTestSubject('comboBoxCollapsedPopover');

        await waitFor(() =>
          expect(container.querySelector('.euiComboBox-isInvalid')).toBeNull()
        );
        expect(input).toHaveAttribute('aria-invalid', 'false');
      });

      it('does not duplicate the id and data-test-subj of hidden selections', async () => {
        const selectedOptions = options.slice(0, 6).map((option, index) =>
          index === 5
            ? {
                ...option,
                id: 'hidden-selection',
                'data-test-subj': 'hiddenSelection',
              }
            : option
        ) as EuiComboBoxOptionOption[];
        const { getByTestSubject, findByTestSubject } = render(
          <EuiComboBox
            aria-label="Combobox with hidden selections"
            options={options}
            selectedOptions={selectedOptions}
            selectionDisplay="collapse"
          />
        );

        fireEvent.click(getByTestSubject('comboBoxCollapsedBadge'));
        await findByTestSubject('comboBoxCollapsedPopover');

        expect(document.querySelectorAll('#hidden-selection')).toHaveLength(1);
        expect(
          document.querySelectorAll('[data-test-subj="hiddenSelection"]')
        ).toHaveLength(1);
      });

      it('returns focus to the input when removing the last hidden selection', async () => {
        const StatefulComboBox = () => {
          const [selectedOptions, setSelectedOptions] = React.useState<
            EuiComboBoxOptionOption[]
          >(options.slice(0, 6));
          return (
            <EuiComboBox
              aria-label="Combobox with removable overflow selections"
              options={options}
              selectedOptions={selectedOptions}
              selectionDisplay="collapse"
              onChange={setSelectedOptions}
            />
          );
        };
        const { getByTestSubject, findByTestSubject, queryByTestSubject } =
          render(<StatefulComboBox />);

        fireEvent.click(getByTestSubject('comboBoxCollapsedBadge'));
        await findByTestSubject('comboBoxCollapsedPopover');

        for (let i = 0; i < 6; i++) {
          const currentPopover = queryByTestSubject('comboBoxCollapsedPopover');
          const removeButton = currentPopover?.querySelector(
            '.euiComboBoxPill button'
          );
          if (!removeButton) break;
          fireEvent.click(removeButton);
        }

        await waitFor(() =>
          expect(queryByTestSubject('comboBoxCollapsedBadge')).toBeNull()
        );
        expect(getByTestSubject('comboBoxSearchInput')).toHaveFocus();
      });

      it('disables the +N trigger when disabled', () => {
        const { getByTestSubject, queryByTestSubject } = render(
          <EuiComboBox
            aria-label="Combo box"
            options={options}
            selectedOptions={options.slice(0, 6)}
            selectionDisplay="collapse"
            isDisabled
          />
        );
        const badge = getByTestSubject('comboBoxCollapsedBadge');

        expect(badge).toHaveTextContent(/^\+\d+$/);
        expect(badge).toBeDisabled();
        expect(badge).not.toHaveAttribute('aria-haspopup');
        expect(badge).not.toHaveAttribute('aria-expanded');

        fireEvent.click(badge);
        expect(queryByTestSubject('comboBoxCollapsedPopover')).toBeNull();
      });

      it('closes the +N popover for good when becoming disabled', () => {
        const props = {
          options,
          selectedOptions: options.slice(0, 6),
          selectionDisplay: 'collapse' as const,
        };
        const { getByTestSubject, queryByTestSubject, rerender } = render(
          <EuiComboBox {...props} />
        );
        const hiddenCount = () =>
          Number(
            getByTestSubject('comboBoxCollapsedBadge').textContent!.slice(1)
          );
        const hiddenBefore = hiddenCount();
        fireEvent.click(getByTestSubject('comboBoxCollapsedBadge'));
        expect(
          getByTestSubject('comboBoxCollapsedPopover')
        ).toBeInTheDocument();

        // Change the fit while disabling, so the visible count is recalculated
        controlWidth = 250;
        rerender(<EuiComboBox {...props} isDisabled />);

        expect(hiddenCount()).toBeGreaterThan(hiddenBefore);

        expect(queryByTestSubject('comboBoxCollapsedPopover')).toBeNull();
        expect(getByTestSubject('comboBoxCollapsedBadge')).not.toHaveAttribute(
          'aria-controls'
        );

        // A stale open state would show up again when enabling
        rerender(<EuiComboBox {...props} />);

        expect(queryByTestSubject('comboBoxCollapsedPopover')).toBeNull();
        expect(getByTestSubject('comboBoxCollapsedBadge')).toHaveAttribute(
          'aria-expanded',
          'false'
        );
      });

      it('measures the selections again when web fonts finish loading', () => {
        // The width of the text changes without the control being resized
        const fonts = new EventTarget();
        Object.defineProperty(document, 'fonts', {
          value: fonts,
          configurable: true,
        });

        try {
          const { container } = render(
            <EuiComboBox
              aria-label="Combo box"
              options={options}
              selectedOptions={options.slice(0, 6)}
              selectionDisplay="collapse"
            />
          );
          const hidden = () =>
            container.querySelectorAll('.euiComboBoxPill--collapsed').length;
          const hiddenBefore = hidden();
          expect(hiddenBefore).toBeGreaterThan(0);

          // the fallback font was wider: with the web font, pills are narrower
          pillWidth = 40;
          act(() => {
            fonts.dispatchEvent(new Event('loadingdone'));
          });

          expect(hidden()).toBeLessThan(hiddenBefore);
        } finally {
          delete (document as { fonts?: unknown }).fonts;
        }
      });

      it('moves focus to the input when a recount removes the focused badge', () => {
        const fonts = new EventTarget();
        Object.defineProperty(document, 'fonts', {
          value: fonts,
          configurable: true,
        });

        try {
          const { getByTestSubject, queryByTestSubject } = render(
            <EuiComboBox
              aria-label="Combo box"
              options={options}
              selectedOptions={options.slice(0, 6)}
              selectionDisplay="collapse"
            />
          );
          getByTestSubject('comboBoxCollapsedBadge').focus();
          expect(getByTestSubject('comboBoxCollapsedBadge')).toHaveFocus();

          pillWidth = 20;
          act(() => {
            fonts.dispatchEvent(new Event('loadingdone'));
          });

          expect(queryByTestSubject('comboBoxCollapsedBadge')).toBeNull();
          expect(getByTestSubject('comboBoxSearchInput')).toHaveFocus();
        } finally {
          delete (document as { fonts?: unknown }).fonts;
        }
      });

      it('does not render a badge when every selection fits', () => {
        const { queryByTestSubject } = render(
          <EuiComboBox
            aria-label="Combo box"
            options={options}
            selectedOptions={options.slice(0, 2)}
            selectionDisplay="collapse"
          />
        );
        expect(queryByTestSubject('comboBoxCollapsedBadge')).toBeNull();
      });

      it('shows every selection by default', () => {
        const { queryByTestSubject } = render(
          <EuiComboBox
            aria-label="Combo box"
            options={options}
            selectedOptions={options.slice(0, 6)}
          />
        );
        expect(queryByTestSubject('comboBoxCollapsedBadge')).toBeNull();
      });
    });

    describe('singleSelection', () => {
      it('does not show or allow selecting more than one option', async () => {
        const onChange = jest.fn();

        const { getAllByTestSubject } = render(
          <EuiComboBox
            aria-label="Combo box"
            options={options}
            onChange={onChange}
            selectedOptions={[options[2], options[0]]}
            singleSelection={true}
          />
        );
        const selections = getAllByTestSubject('euiComboBoxPill');

        expect(selections).toHaveLength(1);
        expect(selections[0]).toHaveTextContent('Mimas');
      });

      it('selects existing option when opened', async () => {
        const { getByTestSubject } = render(
          <EuiComboBox
            aria-label="Combo box"
            options={options}
            selectedOptions={[options[0]]}
            singleSelection={true}
          />
        );
        await showEuiComboBoxOptions();

        const dropdown = getByTestSubject('comboBoxOptionsList');
        const checkedOption = '[data-euiicon-type="check"]';

        // Should only have 1 checked item
        expect(dropdown.querySelectorAll(checkedOption)).toHaveLength(1);

        // The first option should be rendered and have the check
        const option = dropdown.querySelector('[data-test-subj="titanOption"]');
        expect(option).toBeTruthy();
        expect(option!.querySelector(checkedOption)).toBeTruthy();
      });

      it('renders prepend and append in form layout', () => {
        const { container } = render(
          <EuiComboBox
            aria-label="Combo box"
            options={options}
            singleSelection={true}
            prepend="String"
            append="String"
          />
        );

        expect(
          container.querySelector('.euiFormControlLayout__prepend')
        ).toBeInTheDocument();
        expect(
          container.querySelector('.euiFormControlLayout__append')
        ).toBeInTheDocument();
      });

      it('renders `asPlainText` in the search input, not as a pill', () => {
        const { queryByTestSubject, getByTestSubject } = render(
          <EuiComboBox
            aria-label="Combo box"
            options={options}
            selectedOptions={[options[2]]}
            singleSelection={{ asPlainText: true }}
          />
        );

        const searchInput = getByTestSubject('comboBoxSearchInput');
        expect(searchInput).toHaveValue('Mimas');
        expect(searchInput).toHaveStyle('inline-size: 100%');

        expect(queryByTestSubject('euiComboBoxPill')).not.toBeInTheDocument();
      });
    });

    describe('toolTipContent & tooltipProps', () => {
      it('renders a tooltip with applied props on mouseover', async () => {
        const options = [
          {
            label: 'Titan',
            'data-test-subj': 'titanOption',
            toolTipContent: 'I am a tooltip!',
            toolTipProps: {
              'data-test-subj': 'optionToolTip',
              anchorProps: {
                'data-test-subj': 'optionToolTipAnchor',
              },
            },
          },
          {
            label: 'Enceladus',
          },
          {
            label: 'Mimas',
          },
        ];

        const { getByTestSubject } = render(
          <EuiComboBox aria-label="Combo box" options={options} />
        );

        await showEuiComboBoxOptions();

        fireEvent.mouseOver(getByTestSubject('optionToolTipAnchor'));

        expect(getByTestSubject('optionToolTip')).toBeInTheDocument();
        expect(getByTestSubject('optionToolTip')).toHaveTextContent(
          'I am a tooltip!'
        );
      });

      it('renders a tooltip with applied props on keyboard navigation', async () => {
        const options = [
          {
            label: 'Titan',
            'data-test-subj': 'titanOption',
            toolTipContent: 'I am a tooltip!',
            toolTipProps: {
              'data-test-subj': 'optionToolTip',
            },
          },
          {
            label: 'Enceladus',
          },
          {
            label: 'Mimas',
          },
        ];

        const { getByTestSubject } = render(
          <EuiComboBox aria-label="Combo box" options={options} />
        );
        await showEuiComboBoxOptions();

        const input = getByTestSubject('comboBoxSearchInput');
        fireEvent.keyDown(input, { key: keys.ARROW_DOWN });

        expect(getByTestSubject('optionToolTip')).toBeInTheDocument();
        expect(getByTestSubject('optionToolTip')).toHaveTextContent(
          'I am a tooltip!'
        );
      });

      describe('placeholder', () => {
        it('renders', () => {
          const { getByTestSubject } = render(
            <EuiComboBox
              aria-label="Combo box"
              options={options}
              selectedOptions={[]}
              placeholder="Select something"
            />
          );
          const searchInput = getByTestSubject('comboBoxSearchInput');

          expect(searchInput).toHaveAttribute(
            'placeholder',
            'Select something'
          );
          expect(searchInput).toHaveStyle('inline-size: 100%');
        });

        it('does not render the placeholder if a selection has been made', () => {
          const { getByTestSubject } = render(
            <EuiComboBox
              aria-label="Combo box"
              options={options}
              selectedOptions={[options[0]]}
              placeholder="Select something"
            />
          );
          const searchInput = getByTestSubject('comboBoxSearchInput');
          expect(searchInput).not.toHaveAttribute('placeholder');
        });

        it('does not render the placeholder if a search value exists', () => {
          const { getByTestSubject } = render(
            <EuiComboBox
              aria-label="Combo box"
              options={options}
              placeholder="Select something"
            />
          );
          const searchInput = getByTestSubject('comboBoxSearchInput');
          expect(searchInput).toHaveAttribute('placeholder');

          fireEvent.change(searchInput, { target: { value: 'some search' } });
          expect(searchInput).not.toHaveAttribute('placeholder');
        });
      });

      test('isDisabled', () => {
        const { container, queryByTestSubject, queryByTitle } = render(
          <EuiComboBox
            aria-label="Combo box"
            options={options}
            selectedOptions={[options[0]]}
            isDisabled={true}
          />
        );

        expect(container.firstElementChild!.className).toContain('-isDisabled');
        expect(queryByTestSubject('comboBoxSearchInput')).toBeDisabled();

        expect(queryByTestSubject('comboBoxClearButton')).toBeFalsy();
        expect(queryByTestSubject('comboBoxToggleListButton')).toBeFalsy();
        expect(
          queryByTitle('Remove Titan from selection in this group')
        ).toBeFalsy();
      });

      test('fullWidth', () => {
        // TODO: Should likely be a visual screenshot test
        const { container } = render(
          <EuiComboBox
            aria-label="Combo box"
            options={options}
            selectedOptions={[options[2]]}
            fullWidth={true}
          />
        );

        expect(container.firstElementChild!.className).toContain('-fullWidth');
        expect(
          container.querySelector('.euiFormControlLayout')!.className
        ).toContain('-fullWidth');
      });

      test('autoFocus', () => {
        const { getByTestSubject } = render(
          <EuiComboBox
            aria-label="Combo box"
            options={options}
            selectedOptions={[options[2], options[3]]}
            autoFocus
          />
        );

        expect(document.activeElement).toBe(
          getByTestSubject('comboBoxSearchInput')
        );
      });

      test('aria-label / aria-labelledby renders on the input, not on the wrapper', () => {
        const { getByTestSubject } = render(
          <EuiComboBox
            options={options}
            // Production usages shouldn't have both attributes,
            // we're just combining them for testing expedience
            aria-label="Test label"
            aria-labelledby="test-heading-id"
          />
        );
        const input = getByTestSubject('comboBoxSearchInput');

        expect(input).toHaveAttribute('aria-label', 'Test label');
        expect(input).toHaveAttribute('aria-labelledby', 'test-heading-id');
      });

      test('inputRef', () => {
        const inputRefCallback = jest.fn();

        const { getByRole } = render(
          <EuiComboBox
            aria-label="Combo box"
            options={options}
            inputRef={inputRefCallback}
          />
        );
        expect(inputRefCallback).toHaveBeenCalledTimes(1);

        expect(getByRole('combobox')).toBe(inputRefCallback.mock.calls[0][0]);
      });

      test('onSearchChange', () => {
        const onSearchChange = jest.fn();
        const { getByTestSubject, queryAllByRole } = render(
          <EuiComboBox
            aria-label="Combo box"
            options={options}
            onSearchChange={onSearchChange}
          />
        );
        const input = getByTestSubject('comboBoxSearchInput');

        fireEvent.change(input, { target: { value: 'no results' } });
        expect(onSearchChange).toHaveBeenCalledWith('no results', false);
        expect(queryAllByRole('option')).toHaveLength(0);

        fireEvent.change(input, { target: { value: 'titan' } });
        expect(onSearchChange).toHaveBeenCalledWith('titan', true);
        expect(queryAllByRole('option')).toHaveLength(2);
      });
    });

    it('does not show multiple checkmarks with duplicate labels', async () => {
      const options = [
        { label: 'Titan', key: 'titan1' },
        { label: 'Titan', key: 'titan2' },
        { label: 'Tethys' },
      ];
      const { baseElement } = render(
        <EuiComboBox
          aria-label="Combo box"
          singleSelection={{ asPlainText: true }}
          options={options}
          selectedOptions={[options[1]]}
        />
      );
      await showEuiComboBoxOptions();

      const dropdownOptions =
        baseElement.querySelectorAll('.euiComboBoxOption');
      expect(
        dropdownOptions[0]!.querySelector('[data-euiicon-type="check"]')
      ).toBeFalsy();
      expect(
        dropdownOptions[1]!.querySelector('[data-euiicon-type="check"]')
      ).toBeTruthy();
    });

    it('it renders a badge when onFocusBadge is `true`', async () => {
      const { getByTestSubject, getAllByRole } = render(
        <EuiComboBox aria-label="Combo box" options={options} onFocusBadge />
      );

      await showEuiComboBoxOptions();

      // Navigate to an option (2 arrow downs: -1 -> 0 -> 1, so focused option is index 1)
      const input = getByTestSubject('comboBoxSearchInput');
      fireEvent.keyDown(input, { key: keys.ARROW_DOWN });

      const focusedOption = getAllByRole('option')[0];
      expect(
        focusedOption.querySelector('.euiComboBoxOption__enterBadge')
      ).toBeInTheDocument();
    });

    describe('behavior', () => {
      describe.each([
        ['virtualized', undefined],
        ['rowHeight="auto"', 'auto' as const],
      ])('%s options list', (_, rowHeight) => {
        it('keeps the rendered options mounted when the active option changes', async () => {
          const { getByTestSubject } = render(
            <EuiComboBox options={options} rowHeight={rowHeight} />
          );
          await showEuiComboBoxOptions();

          const titanOption = getByTestSubject('titanOption');
          const input = getByTestSubject('comboBoxSearchInput');
          fireEvent.keyDown(input, { key: keys.ARROW_DOWN });

          expect(input).toHaveAttribute(
            'aria-activedescendant',
            titanOption.id
          );
          expect(getByTestSubject('titanOption')).toBe(titanOption);
        });
      });

      describe('hitting "Enter"', () => {
        describe('when the search input matches a value', () => {
          it('selects the option', () => {
            const onChange = jest.fn();
            const { getByTestSubject } = render(
              <EuiComboBox
                aria-label="Combo box"
                options={[{ label: 'Red' }]}
                onChange={onChange}
              />
            );

            const input = getByTestSubject('comboBoxSearchInput');
            fireEvent.change(input, { target: { value: 'red' } });
            fireEvent.keyDown(input, { key: 'Enter' });

            expect(onChange).toHaveBeenCalledWith([{ label: 'Red' }]);
          });

          it('accounts for group labels', () => {
            const onChange = jest.fn();
            const { getByTestSubject } = render(
              <EuiComboBox
                aria-label="Combo box"
                options={[{ label: 'Group', options: [{ label: 'Blue' }] }]}
                onChange={onChange}
              />
            );

            const input = getByTestSubject('comboBoxSearchInput');
            fireEvent.change(input, { target: { value: 'blue' } });
            fireEvent.keyDown(input, { key: 'Enter' });

            expect(onChange).toHaveBeenCalledWith([{ label: 'Blue' }]);
          });
        });

        describe('when `onCreateOption` is passed', () => {
          it('fires the callback when there is input', () => {
            const onCreateOptionHandler = jest.fn();

            const { getByTestSubject } = render(
              <EuiComboBox
                aria-label="Combo box"
                options={options}
                selectedOptions={[options[2]]}
                onCreateOption={onCreateOptionHandler}
              />
            );
            const input = getByTestSubject('comboBoxSearchInput');

            fireEvent.change(input, { target: { value: 'foo' } });
            fireEvent.keyDown(input, { key: 'Enter' });

            expect(onCreateOptionHandler).toHaveBeenCalledTimes(1);
            expect(onCreateOptionHandler).toHaveBeenCalledWith('foo', options);
          });

          it('does not fire the callback when there is no input', () => {
            const onCreateOptionHandler = jest.fn();

            const { getByTestSubject } = render(
              <EuiComboBox
                aria-label="Combo box"
                options={options}
                selectedOptions={[options[2]]}
                onCreateOption={onCreateOptionHandler}
              />
            );
            const input = getByTestSubject('comboBoxSearchInput');

            fireEvent.keyDown(input, { key: 'Enter' });

            expect(onCreateOptionHandler).not.toHaveBeenCalled();
          });

          it('fires the callback only once when adding duplicated values', () => {
            const onCreateOptionHandler = jest.fn();

            const { getByTestSubject } = render(
              <EuiComboBox
                aria-label="Combo box"
                delimiter=","
                options={options}
                selectedOptions={[options[2]]}
                onCreateOption={onCreateOptionHandler}
              />
            );
            const input = getByTestSubject('comboBoxSearchInput');

            fireEvent.change(input, { target: { value: 'a, a,  a,   a' } });
            fireEvent.keyDown(input, { key: 'Enter' });

            expect(onCreateOptionHandler).toHaveBeenCalledTimes(1);
            expect(onCreateOptionHandler).toHaveBeenCalledWith('a', options);
          });
        });
      });

      describe('tabbing off the search input', () => {
        it("closes the options list if the user isn't navigating the options", async () => {
          const keyDownBubbled = jest.fn();

          const { getByTestSubject } = render(
            <div onKeyDown={keyDownBubbled}>
              <EuiComboBox
                aria-label="Combo box"
                options={options}
                selectedOptions={[options[2]]}
              />
            </div>
          );
          await showEuiComboBoxOptions();

          const mockEvent = { key: keys.TAB, shiftKey: true };
          fireEvent.keyDown(getByTestSubject('comboBoxSearchInput'), mockEvent);

          // If the TAB keydown bubbled up to the wrapper, then a browser DOM would shift the focus
          expect(keyDownBubbled).toHaveBeenCalledWith(
            expect.objectContaining(mockEvent)
          );
        });

        it('calls onCreateOption', () => {
          const onCreateOptionHandler = jest.fn();

          const { getByTestSubject } = render(
            <EuiComboBox
              aria-label="Combo box"
              options={options}
              selectedOptions={[options[2]]}
              onCreateOption={onCreateOptionHandler}
            />
          );
          const input = getByTestSubject('comboBoxSearchInput');

          fireEvent.change(input, { target: { value: 'foo' } });
          fireEvent.blur(input);

          expect(onCreateOptionHandler).toHaveBeenCalledTimes(1);
          expect(onCreateOptionHandler).toHaveBeenCalledWith('foo', options);
        });

        it('does nothing if the user is navigating the options', async () => {
          const keyDownBubbled = jest.fn();

          const { getByTestSubject } = render(
            <div onKeyDown={keyDownBubbled}>
              <EuiComboBox
                aria-label="Combo box"
                options={options}
                selectedOptions={[options[2]]}
              />
            </div>
          );
          await showEuiComboBoxOptions();

          // Navigate to an option then tab off
          const input = getByTestSubject('comboBoxSearchInput');
          fireEvent.keyDown(input, { key: keys.ARROW_DOWN });
          fireEvent.keyDown(input, { key: keys.TAB });

          // If the TAB keydown did not bubble to the wrapper, then the tab event was prevented
          expect(keyDownBubbled).not.toHaveBeenCalled();
        });
      });

      describe('clear button', () => {
        it('renders when options are selected', () => {
          const { getByTestSubject } = render(
            <EuiComboBox
              aria-label="Combo box"
              options={options}
              selectedOptions={[options[2]]}
            />
          );

          expect(getByTestSubject('comboBoxClearButton')).toBeInTheDocument();
        });

        it('does not render when no options are selected', () => {
          const { queryByTestSubject } = render(
            <EuiComboBox aria-label="Combo box" options={options} />
          );

          expect(queryByTestSubject('comboBoxClearButton')).toBeFalsy();
        });

        it('does not render when isClearable is false', () => {
          const { queryByTestSubject } = render(
            <EuiComboBox
              aria-label="Combo box"
              options={options}
              selectedOptions={[options[2]]}
              isClearable={false}
            />
          );

          expect(queryByTestSubject('comboBoxClearButton')).toBeFalsy();
        });

        it('calls the onChange callback with empty array', () => {
          const onChangeHandler = jest.fn();

          const { getByTestSubject } = render(
            <EuiComboBox
              aria-label="Combo box"
              options={options}
              selectedOptions={[options[2]]}
              onChange={onChangeHandler}
            />
          );
          fireEvent.click(getByTestSubject('comboBoxClearButton'));

          expect(onChangeHandler).toHaveBeenCalledTimes(1);
          expect(onChangeHandler).toHaveBeenCalledWith([]);
        });

        it('focuses the input', () => {
          const { getByTestSubject } = render(
            <EuiComboBox
              aria-label="Combo box"
              options={options}
              selectedOptions={[options[2]]}
              onChange={() => {}}
            />
          );
          fireEvent.click(getByTestSubject('comboBoxClearButton'));

          expect(document.activeElement).toBe(
            getByTestSubject('comboBoxSearchInput')
          );
        });
      });

      describe('screen reader instructions', () => {
        it('renders only while the search input has focus', () => {
          const { getByTestSubject, getByText, queryByText } = render(
            <EuiComboBox
              aria-label="Combo box"
              options={options}
              selectedOptions={[options[2]]}
            />
          );
          const input = getByTestSubject('comboBoxSearchInput');
          const instructions = /Press Backspace to delete Mimas/;
          expect(queryByText(instructions)).not.toBeInTheDocument();

          fireEvent.focus(input);
          expect(getByText(instructions)).toBeInTheDocument();

          fireEvent.blur(input);
          expect(queryByText(instructions)).not.toBeInTheDocument();
        });
      });

      describe('sortMatchesBy', () => {
        const sortMatchesByOptions = [
          { label: 'Something is Disabled' },
          ...options,
        ];

        test('"none"', () => {
          const { getByTestSubject, getAllByRole } = render(
            <EuiComboBox
              aria-label="Combo box"
              options={sortMatchesByOptions}
              sortMatchesBy="none"
            />
          );
          fireEvent.change(getByTestSubject('comboBoxSearchInput'), {
            target: { value: 'di' },
          });

          const foundOptions = getAllByRole('option');
          expect(foundOptions).toHaveLength(2);
          expect(foundOptions[0]).toHaveTextContent('Something is Disabled');
          expect(foundOptions[1]).toHaveTextContent('Dione');
        });

        test('"startsWith"', () => {
          const { getByTestSubject, getAllByRole } = render(
            <EuiComboBox
              aria-label="Combo box"
              options={sortMatchesByOptions}
              sortMatchesBy="startsWith"
            />
          );
          fireEvent.change(getByTestSubject('comboBoxSearchInput'), {
            target: { value: 'di' },
          });

          const foundOptions = getAllByRole('option');
          expect(foundOptions).toHaveLength(2);
          expect(foundOptions[0]).toHaveTextContent('Dione');
          expect(foundOptions[1]).toHaveTextContent('Something is Disabled');
        });
      });

      describe('isCaseSensitive', () => {
        const isCaseSensitiveOptions = [{ label: 'Case sensitivity' }];

        test('false', () => {
          const { getByTestSubject, queryAllByRole } = render(
            <EuiComboBox
              aria-label="Combo box"
              options={isCaseSensitiveOptions}
              isCaseSensitive={false}
            />
          );
          fireEvent.change(getByTestSubject('comboBoxSearchInput'), {
            target: { value: 'case' },
          });

          expect(queryAllByRole('option')).toHaveLength(1);
        });

        test('true', () => {
          const { getByTestSubject, queryAllByRole } = render(
            <EuiComboBox
              aria-label="Combo box"
              options={isCaseSensitiveOptions}
              isCaseSensitive={true}
            />
          );
          const input = getByTestSubject('comboBoxSearchInput');

          fireEvent.change(input, { target: { value: 'case' } });
          expect(queryAllByRole('option')).toHaveLength(0);

          fireEvent.change(input, { target: { value: 'Case' } });
          expect(queryAllByRole('option')).toHaveLength(1);
        });
      });
    });
  });
});
