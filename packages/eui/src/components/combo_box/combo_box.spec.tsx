/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

/// <reference types="cypress" />
/// <reference types="cypress-real-events" />
/// <reference types="../../../cypress/support" />

import React, { FunctionComponent, useState } from 'react';

import { EuiFlyout, EuiPopover, EuiButton, EuiButtonIcon } from '../index';

import {
  EuiComboBox,
  type EuiComboBoxProps,
  type EuiComboBoxOptionOption,
} from './index';

describe('EuiComboBox', () => {
  const defaultOptions: Array<EuiComboBoxOptionOption<{}>> = [
    { label: 'Item 1' },
    { label: 'Item 2' },
    { label: 'Item 3' },
  ];
  const StatefulComboBox: FunctionComponent<Partial<EuiComboBoxProps<{}>>> = ({
    options = defaultOptions,
    selectedOptions: _selectedOptions = [],
    ...rest
  }) => {
    const [selectedOptions, setSelected] =
      useState<typeof options>(_selectedOptions);
    const onChange = (selectedOptions: typeof options) => {
      setSelected(selectedOptions);
    };

    return (
      <EuiComboBox
        options={options}
        selectedOptions={selectedOptions}
        {...rest}
        onChange={onChange}
      />
    );
  };

  const CreateComboBox = () => {
    const [options, setOptions] = useState([]);
    const [selectedOptions, setSelected] = useState([]);

    const onCreateOption = (searchValue: string) => {
      const newOption = { label: searchValue };

      setOptions([...options, newOption]);

      setSelected((prevSelected) => [...prevSelected, newOption]);
    };

    return (
      <EuiComboBox
        aria-label="Combo box"
        options={options}
        selectedOptions={selectedOptions}
        onCreateOption={onCreateOption}
        delimiter=","
      />
    );
  };

  describe('focus management', () => {
    it('keeps focus on the input box when clicking a disabled item', () => {
      cy.realMount(
        <EuiComboBox
          aria-label="Combo box"
          data-test-subj="combobox"
          options={[
            { label: 'Item 1' },
            { label: 'Item 2', disabled: true },
            { label: 'Item 3' },
          ]}
        />
      );
      cy.get(
        '[data-test-subj=combobox] [data-test-subj=comboBoxSearchInput]'
      ).realClick();
      cy.get('span').contains('Item 2').realClick();
      cy.focused().should('have.attr', 'data-test-subj', 'comboBoxSearchInput');
    });
  });

  describe('keyboard UX', () => {
    it('allows the enter key to delete items and clear selections', () => {
      cy.realMount(
        <StatefulComboBox
          data-test-subj="combobox"
          selectedOptions={[{ label: 'Item 1' }, { label: 'Item 2' }]}
          options={defaultOptions}
        />
      );
      cy.get('.euiComboBoxPill').should('have.length', 2);

      cy.realPress('Tab');
      cy.focused().should(
        'have.attr',
        'aria-label',
        'Remove Item 1 from selection in this group'
      );
      cy.realPress('Enter');
      cy.get('.euiComboBoxPill').should('have.length', 1);

      cy.realPress('Tab');
      cy.focused().should('have.attr', 'data-test-subj', 'comboBoxClearButton');
      cy.realPress('Enter');
      cy.get('.euiComboBoxPill').should('have.length', 0);
    });

    describe('backspace to delete last pill', () => {
      it('does not delete the last pill if there is search text', () => {
        cy.realMount(<StatefulComboBox />);
        cy.get('[data-test-subj=comboBoxSearchInput]').realClick();
        cy.realPress('{downarrow}');
        cy.realPress('Enter');
        cy.realPress('{downarrow}');
        cy.realPress('Enter');
        cy.get('.euiComboBoxPill').should('have.length', 2);

        cy.get('[data-test-subj=comboBoxSearchInput]').type('test');
        cy.get('[data-test-subj=comboBoxSearchInput]').realPress('Backspace');

        cy.get('[data-test-subj=comboBoxSearchInput]')
          .invoke('val')
          .should('equal', 'tes');
        cy.get('.euiComboBoxPill').should('have.length', 2);
      });

      it('does not delete the last pill if the input is not active when backspace is pressed', () => {
        cy.realMount(<StatefulComboBox />);
        cy.get('[data-test-subj=comboBoxSearchInput]').realClick();
        cy.realPress('{downarrow}');
        cy.realPress('Enter');
        cy.get('[data-test-subj=comboBoxSearchInput]').type('test');
        cy.realPress('Escape');
        cy.get('.euiComboBoxPill').should('have.length', 1);

        cy.realPress(['Shift', 'Tab']); // Should be focused on the first pill's X button
        cy.realPress('Backspace');
        cy.get('.euiComboBoxPill').should('have.length', 1);

        cy.repeatRealPress('Tab', 2); // Should be focused on the clear button
        cy.realPress('Backspace');
        cy.get('.euiComboBoxPill').should('have.length', 1);
      });

      it('deletes the last pill added when backspace on the input is pressed ', () => {
        cy.realMount(<StatefulComboBox />);
        cy.get('[data-test-subj=comboBoxSearchInput]').realClick();
        cy.realPress('{downarrow}');
        cy.realPress('Enter');
        cy.realPress('{downarrow}');
        cy.realPress('Enter');
        cy.get('.euiComboBoxPill').should('have.length', 2);

        cy.get('[data-test-subj=comboBoxSearchInput]').realPress('Backspace');
        cy.get('.euiComboBoxPill').should('have.length', 1);
      });

      it('`asPlainText`: deletes the selection and only a single character', () => {
        cy.realMount(
          // @ts-ignore - not totally sure why TS is kicking up a fuss here
          <StatefulComboBox singleSelection={{ asPlainText: true }} />
        );
        cy.get('[data-test-subj=comboBoxSearchInput]').realClick();
        cy.realPress('{downarrow}');
        cy.realPress('Enter');
        cy.get('[data-test-subj=comboBoxSearchInput]').should(
          'have.value',
          'Item 1'
        );
        cy.get('[data-test-subj="comboBoxClearButton"]').should('exist'); // indicates selection

        cy.get('[data-test-subj=comboBoxSearchInput]').realPress('Backspace');
        cy.get('[data-test-subj="comboBoxClearButton"]').should('not.exist'); // selection removed
        cy.get('[data-test-subj=comboBoxSearchInput]').should(
          'have.value',
          'Item '
        );
      });

      it('opens up the selection list again after deleting the active single selection ', () => {
        cy.realMount(<StatefulComboBox singleSelection />);
        cy.get('[data-test-subj=comboBoxSearchInput]').realClick();
        cy.realPress('{downarrow}');
        cy.realPress('Enter');

        cy.realPress('Backspace');
        cy.get('[data-test-subj=comboBoxOptionsList]').should('have.length', 1);
      });
    });

    describe('scrolling the options list', () => {
      const manyOptions = Array.from({ length: 30 }, (_, i) => ({
        label: `Item ${i + 1}`,
      }));

      const assertActiveOptionIsVisible = (position: number) => {
        cy.get('[data-test-subj=comboBoxSearchInput]')
          .invoke('attr', 'aria-activedescendant')
          .then((id) => {
            cy.get(`[id="${id}"]`)
              .should('have.attr', 'aria-posinset', String(position))
              .and('be.visible');
          });
      };

      [undefined, 'auto' as const].forEach((rowHeight) => {
        it(`keeps the active option in view (rowHeight: ${
          rowHeight ?? 'default'
        })`, () => {
          cy.realMount(
            <EuiComboBox
              aria-label="Scrolling test"
              options={manyOptions}
              rowHeight={rowHeight}
            />
          );
          cy.get('[data-test-subj=comboBoxSearchInput]').realClick();

          for (let i = 0; i < 20; i++) cy.realPress('ArrowDown');
          assertActiveOptionIsVisible(20);

          for (let i = 0; i < 19; i++) cy.realPress('ArrowUp');
          assertActiveOptionIsVisible(1);
        });
      });
    });
  });

  describe('input auto sizing', () => {
    it('resizes the width of the input based to fit the search text', () => {
      cy.realMount(<EuiComboBox aria-label="Combo box" options={[]} />);
      cy.get('[data-test-subj="comboBoxSearchInput"]').should(
        'have.attr',
        'style',
        'inline-size: 2px;'
      );

      cy.get('[data-test-subj="comboBoxSearchInput"]').realClick();
      cy.realType('lorem ipsum dolor');
      cy.get('[data-test-subj="comboBoxSearchInput"]').should(
        'have.attr',
        'style',
        'inline-size: 122px;'
      );
    });

    it('correctly resets the input size when the search value is cleared', () => {
      cy.realMount(
        <EuiComboBox
          aria-label="Combo box"
          options={[{ label: 'Test 1 2 3' }]}
        />
      );
      cy.get('[data-test-subj="comboBoxSearchInput"]').realClick();

      cy.realType('Test 1 2 3');
      cy.get('[data-test-subj="comboBoxSearchInput"]').should(
        'have.attr',
        'style',
        'inline-size: 65px;'
      );

      cy.realPress('{downarrow}');
      cy.realPress('Enter');
      cy.get('[data-test-subj="comboBoxSearchInput"]').should(
        'have.attr',
        'style',
        'inline-size: 2px;'
      );
    });

    it('does not exceed the maximum possible width of the input wrapper', () => {
      cy.realMount(<EuiComboBox aria-label="Combo box" options={[]} />);
      cy.get('[data-test-subj="comboBoxSearchInput"]').realClick();
      cy.realType(
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit......'
      );

      cy.get('[data-test-subj="comboBoxSearchInput"]').should(
        'have.attr',
        'style',
        'inline-size: 388px;'
      );
      cy.get('[data-test-subj="comboBoxSearchInput"]')
        .invoke('width')
        .should('be.eq', 352);
    });
  });

  describe('inputPopoverProps', () => {
    it('allows setting a minimum popover width', () => {
      cy.mount(
        <EuiComboBox
          aria-label="Combo box"
          options={[{ label: 'Test' }]}
          selectedOptions={[]}
          onChange={() => {}}
          data-test-subj="combobox"
          inputPopoverProps={{
            panelMinWidth: 300,
            anchorPosition: 'downCenter',
          }}
          style={{ margin: '0 auto' }}
        />
      );
      cy.get('[data-test-subj="comboBoxInput"]').click();

      cy.get('[data-popover-panel]')
        .should('have.css', 'inline-size', '400px')
        .should('have.css', 'left', '50px');

      cy.get('[data-test-subj="combobox"]').then(
        ($el) => ($el[0].style.width = '200px')
      );

      cy.get('[data-popover-panel]')
        .should('have.css', 'inline-size', '300px')
        .should('have.css', 'left', '100px');
    });
  });

  describe('truncation', () => {
    const sharedProps = {
      style: { width: 200 },
      options: [
        { label: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.' },
      ],
    };

    it('defaults to CSS truncation', () => {
      cy.realMount(<EuiComboBox {...sharedProps} />);
      cy.get('[data-test-subj="comboBoxInput"]').realClick();
      cy.get('.euiTextTruncate').should('not.exist');
    });

    it('renders EuiTextTruncate when truncationProps are passed', () => {
      cy.realMount(
        <EuiComboBox
          {...sharedProps}
          truncationProps={{ truncation: 'middle' }}
        />
      );
      cy.get('[data-test-subj="comboBoxInput"]').realClick();
      cy.get('.euiTextTruncate').should('exist');
      cy.get('[data-test-subj="truncatedText"]').should(
        'have.text',
        'Lorem ipsum…iscing elit.'
      );
    });

    it('allows individual option truncationProps to override parent truncationProps', () => {
      cy.realMount(
        <EuiComboBox
          {...sharedProps}
          truncationProps={{ truncation: 'middle' }}
          options={[
            {
              ...sharedProps.options[0],
              truncationProps: { truncation: 'start', truncationOffset: 5 },
            },
          ]}
        />
      );
      cy.get('[data-test-subj="comboBoxInput"]').realClick();
      cy.get('[data-test-subj="truncatedText"]').should(
        'have.text',
        'Lorem…ur adipiscing elit.'
      );
    });

    describe('when searching', () => {
      it('uses start & end truncation position', () => {
        cy.realMount(<EuiComboBox {...sharedProps} />);
        cy.get('[data-test-subj="comboBoxInput"]').realClick();
        cy.realType('sit');
        cy.get('[data-test-subj="truncatedText"]').should(
          'have.text',
          '…um dolor sit amet, co…'
        );
      });

      it('does not truncate the start when the found search is near the start', () => {
        cy.realMount(<EuiComboBox {...sharedProps} />);
        cy.get('[data-test-subj="comboBoxInput"]').realClick();
        cy.realType('ipsum');
        cy.get('[data-test-subj="truncatedText"]').should(
          'have.text',
          'Lorem ipsum dolor sit a…'
        );
      });

      it('does not truncate the end when the found search is near the end', () => {
        cy.realMount(<EuiComboBox {...sharedProps} />);
        cy.get('[data-test-subj="comboBoxInput"]').realClick();
        cy.realType('eli');
        cy.get('[data-test-subj="truncatedText"]').should(
          'have.text',
          '…sectetur adipiscing elit.'
        );
      });

      it('marks the full available text if the search input is longer than the truncated text', () => {
        cy.realMount(<EuiComboBox {...sharedProps} />);
        cy.get('[data-test-subj="comboBoxInput"]').realClick();
        cy.realType('Lorem ipsum dolor sit amet');
        cy.get('.euiMark').should('have.text', '…em ipsum dolor sit a…');
      });
    });
  });

  describe('selection', () => {
    describe('delimiter', () => {
      it('selects the option when the delimiter option is typed into the search', () => {
        cy.mount(<StatefulComboBox delimiter="," />);
        cy.get('[data-test-subj="euiComboBoxPill"]').should('not.exist');

        cy.get('[data-test-subj="comboBoxSearchInput"]').click();
        cy.realType('Item 1,');

        cy.get('[data-test-subj="euiComboBoxPill"]').should(
          'have.text',
          'Item 1'
        );
        cy.get('[data-test-subj="comboBoxSearchInput"]').should(
          'have.value',
          ''
        );
      });

      it('does nothing if the item if already selected', () => {
        cy.mount(
          <StatefulComboBox
            delimiter=","
            selectedOptions={[defaultOptions[0]]}
          />
        );
        cy.get('[data-test-subj="euiComboBoxPill"]').should(
          'have.text',
          'Item 1'
        );

        cy.get('[data-test-subj="comboBoxSearchInput"]').click();
        cy.realType('Item 1,');

        cy.get('[data-test-subj="euiComboBoxPill"]').should('have.length', 1);
        cy.get('[data-test-subj="comboBoxSearchInput"]').should(
          'have.value',
          'Item 1,'
        );
        cy.contains("Item 1, doesn't match any options");
      });

      it('still respects enter to select', () => {
        cy.mount(<StatefulComboBox delimiter="," />);
        cy.get('[data-test-subj="euiComboBoxPill"]').should('not.exist');

        cy.get('[data-test-subj="comboBoxSearchInput"]').click();
        cy.realType('Item 1');
        cy.realPress('Enter');

        cy.get('[data-test-subj="euiComboBoxPill"]').should(
          'have.text',
          'Item 1'
        );
      });

      it('adds only one item when pasting duplicated elements', () => {
        cy.realMount(<CreateComboBox />);
        cy.get('[data-test-subj="euiComboBoxPill"]').should('not.exist');

        cy.get('[data-test-subj="comboBoxSearchInput"]').click();

        // Simulate pasting text
        cy.get('[data-test-subj="comboBoxSearchInput"]')
          .clear()
          .invoke('val', 'a, a,  a,   a')
          .trigger('input');
        cy.get('[data-test-subj="comboBoxSearchInput"]').type(' {backspace}');

        cy.realPress('Enter');

        cy.get('[data-test-subj="euiComboBoxPill"]').should('have.length', 1);
        cy.get('[data-test-subj="euiComboBoxPill"]').should('have.text', 'a');
      });
    });

    describe('single selection', () => {
      describe('closes the combobox on dropdown selection, and re-opens on input click', () => {
        it('as pill', () => {
          cy.mount(<StatefulComboBox singleSelection={true} />);
          cy.get('[data-test-subj="comboBoxInput"]').click();

          cy.get('[data-test-subj="comboBoxOptionsList"]')
            .find('[role="option"]')
            .first()
            .click();
          cy.get('[data-test-subj="comboBoxOptionsList"]').should('not.exist');
          cy.focused().should(
            'have.attr',
            'data-test-subj',
            'comboBoxSearchInput'
          );

          cy.get('[data-test-subj="comboBoxInput"]').click();
          cy.get('[data-test-subj="comboBoxOptionsList"]').should('be.visible');
        });

        it('as plain text', () => {
          cy.mount(
            // @ts-ignore - not totally sure why TS is kicking up a fuss here
            <StatefulComboBox singleSelection={{ asPlainText: true }} />
          );
          cy.get('[data-test-subj="comboBoxSearchInput"]').click();

          cy.get('[data-test-subj="comboBoxOptionsList"]')
            .find('[role="option"]')
            .first()
            .click();
          cy.get('[data-test-subj="comboBoxOptionsList"]').should('not.exist');
          cy.focused().should(
            'have.attr',
            'data-test-subj',
            'comboBoxSearchInput'
          );

          cy.get('[data-test-subj="comboBoxSearchInput"]').click();
          cy.get('[data-test-subj="comboBoxOptionsList"]').should('be.visible');
        });
      });
    });
  });

  describe('selectionDisplay="collapse"', () => {
    const labels = [
      'docs-checkout-*',
      'audit-payments-*',
      'events-2026.11.*',
      'logs-nginx-*',
      'metrics-system-*',
      'traces-apm-*',
      'profiling-*',
    ];
    const collapseOptions = labels.map((label) => ({ label }));

    // The text of the truncated pill is clamped to one line: when it doesn't fit
    // it wraps, and the lines below the first are clipped
    const isTextTruncated = (text: HTMLElement) =>
      text.scrollWidth > text.clientWidth ||
      text.scrollHeight > text.clientHeight;

    const ResizableCollapseComboBox = () => {
      const [width, setWidth] = useState(700);
      return (
        <>
          <EuiButton data-test-subj="narrow" onClick={() => setWidth(300)}>
            Narrow
          </EuiButton>
          <EuiButton data-test-subj="default" onClick={() => setWidth(700)}>
            Default
          </EuiButton>
          <EuiButton data-test-subj="wide" onClick={() => setWidth(1400)}>
            Wide
          </EuiButton>
          <div style={{ inlineSize: width }}>
            <EuiComboBox
              aria-label="Collapsing combo box"
              fullWidth
              options={collapseOptions}
              selectedOptions={collapseOptions}
              selectionDisplay="collapse"
            />
          </div>
        </>
      );
    };

    const visiblePills =
      '[data-test-subj="euiComboBoxPill"]:not(.euiComboBoxPill--collapsed)';

    // Number of selections folded into the "+N" badge (0 without a badge).
    // Only compared relative to other widths, so it doesn't depend on fonts.
    const countHidden = ($body: JQuery<HTMLElement>) => {
      const badge = $body.find('[data-test-subj="comboBoxCollapsedBadge"]');
      return badge.length ? Number(badge.text().slice(1)) : 0;
    };
    // Assertions have to run inside `should` callbacks to be retried while
    // the ResizeObserver updates the count
    const assertHiddenCount = (assertion: (count: number) => void) =>
      cy.get('body').should(($body) => assertion(countHidden($body)));

    it('recalculates the hidden selections when the control is resized', () => {
      cy.mount(<ResizableCollapseComboBox />);

      // The count at the initial width is calculated synchronously on mount
      cy.get('body').then(($body) => {
        const atDefault = countHidden($body);

        cy.get('[data-test-subj="narrow"]').click();
        cy.get(visiblePills).should('exist');
        assertHiddenCount((count) =>
          expect(count).to.be.greaterThan(atDefault)
        );

        // Going back to the same width gives the same result again
        cy.get('[data-test-subj="default"]').click();
        assertHiddenCount((count) => expect(count).to.equal(atDefault));

        // A very wide control fits every selection
        cy.get('[data-test-subj="wide"]').click();
        assertHiddenCount((count) => expect(count).to.equal(0));
        cy.get(visiblePills).should('have.length', labels.length);
      });
    });

    it('shows the pills on a single row without overflowing the control', () => {
      cy.mount(<ResizableCollapseComboBox />);
      cy.get('[data-test-subj="narrow"]').click();

      cy.get('[data-test-subj="comboBoxInput"]').then(($wrap) => {
        const wrapRect = $wrap[0].getBoundingClientRect();
        cy.get(visiblePills)
          .should('have.length.greaterThan', 0)
          .each(($pill) => {
            const rect = $pill[0].getBoundingClientRect();
            expect(rect.right).to.be.at.most(wrapRect.right + 1);
            expect(rect.top).to.be.at.least(wrapRect.top - 1);
            expect(rect.bottom).to.be.at.most(wrapRect.bottom + 1);
          });

        // Containment alone would also pass for a wrapped second row: the pills
        // and the input have to be vertically centered on the same line
        const centers = [
          ...Array.from(
            $wrap[0].querySelectorAll<HTMLElement>(
              '[data-test-subj="euiComboBoxPill"]:not(.euiComboBoxPill--collapsed)'
            )
          ),
          $wrap[0].querySelector<HTMLElement>(
            '[data-test-subj="comboBoxSearchInput"]'
          )!,
        ].map((el) => {
          const rect = el.getBoundingClientRect();
          return (rect.top + rect.bottom) / 2;
        });
        expect(centers.length).to.be.greaterThan(1);
        expect(Math.max(...centers) - Math.min(...centers)).to.be.at.most(2);
      });
    });

    it('truncates the last visible pill to use the remaining space', () => {
      // A short pill and one that is much wider than the control, so this
      // doesn't depend on the exact font metrics
      cy.mount(
        <div style={{ inlineSize: 360 }}>
          <EuiComboBox
            aria-label="Collapsing combo box"
            fullWidth
            options={collapseOptions}
            selectedOptions={[
              collapseOptions[1],
              {
                label:
                  'a-very-long-selection-label-that-is-much-wider-than-the-control-*',
              },
            ]}
            selectionDisplay="collapse"
          />
        </div>
      );

      // Both pills are shown, the second one truncated, and nothing is folded
      cy.get(visiblePills).should('have.length', 2);
      cy.get('[data-test-subj="comboBoxCollapsedBadge"]').should('not.exist');

      cy.get(visiblePills)
        .first()
        .find('.eui-textTruncate')
        .should(($text) => {
          expect($text[0].scrollWidth).to.equal($text[0].clientWidth);
        });

      cy.get('.euiComboBoxPill--shrinkable').then(($pill) => {
        expect($pill.outerWidth()).to.be.at.least(64);
        const text = $pill.find('.eui-textTruncate')[0];
        expect(isTextTruncated(text)).to.equal(true);
      });
    });

    it('keeps the width reserved for the search input when the last pill truncates', () => {
      cy.mount(
        <div style={{ inlineSize: 420 }}>
          <EuiComboBox
            aria-label="Collapsing combo box"
            fullWidth
            options={collapseOptions}
            selectedOptions={[
              collapseOptions[1],
              {
                label:
                  'a-very-long-selection-label-that-is-much-wider-than-the-control-*',
              },
            ]}
            selectionDisplay="collapse"
          />
        </div>
      );
      cy.get('[data-test-subj="comboBoxSearchInput"]').type('abcdef');

      cy.get('.euiComboBoxPill--shrinkable').should(($pill) => {
        const text = $pill.find('.eui-textTruncate')[0];
        expect(isTextTruncated(text)).to.equal(true);
      });
      // Only the pill shrinks: the input keeps the room for its text
      cy.get('[data-test-subj="comboBoxSearchInput"]').should(($input) => {
        expect($input[0].clientWidth).to.be.greaterThan(12);
        // the text fits, so it doesn't scroll
        expect($input[0].scrollWidth).to.be.at.most($input[0].clientWidth + 1);
      });
    });

    it('keeps a long search query from running under the icons', () => {
      cy.mount(<ResizableCollapseComboBox />);
      cy.get('[data-test-subj="narrow"]').click();
      cy.get('[data-test-subj="comboBoxSearchInput"]').type(
        'a-very-long-search-query-that-is-wider-than-the-whole-control-and-keeps-going'
      );

      // The input ends where the content area of the control ends, so it
      // doesn't run into the space reserved for the clear and toggle icons
      cy.get('[data-test-subj="comboBoxInput"]').should(($wrap) => {
        const input = $wrap[0].querySelector<HTMLElement>(
          '[data-test-subj="comboBoxSearchInput"]'
        )!;
        const contentRight =
          $wrap[0].getBoundingClientRect().right -
          parseFloat(getComputedStyle($wrap[0]).paddingRight);
        expect(input.getBoundingClientRect().right).to.be.at.most(
          contentRight + 1
        );
        // ... and stays on the first row, level with the +N badge
        const badge = $wrap[0].querySelector<HTMLElement>(
          '[data-test-subj="comboBoxCollapsedBadge"]'
        )!;
        const center = (el: HTMLElement) => {
          const rect = el.getBoundingClientRect();
          return rect.top + rect.height / 2;
        };
        expect(Math.abs(center(input) - center(badge))).to.be.at.most(1);
      });
    });

    it('lets the input use the room that is left after the badge', () => {
      cy.mount(
        <div style={{ inlineSize: 300 }}>
          <EuiComboBox
            aria-label="Collapsing combo box"
            fullWidth
            options={collapseOptions}
            selectedOptions={collapseOptions}
            selectionDisplay="collapse"
          />
        </div>
      );
      cy.get('[data-test-subj="comboBoxSearchInput"]').type(
        'a-search-query-that-needs-most-of-the-row'
      );

      // No pill is left: the input takes everything that the badge leaves, up to
      // the end of the content area. The hidden pills must not take that room.
      cy.get('.euiComboBoxPill:not(.euiComboBoxPill--collapsed)').should(
        'have.length',
        0
      );
      cy.get('[data-test-subj="comboBoxInput"]').should(($wrap) => {
        const wrap = $wrap[0];
        const input = wrap
          .querySelector<HTMLElement>('[data-test-subj="comboBoxSearchInput"]')!
          .getBoundingClientRect();
        const contentRight =
          wrap.getBoundingClientRect().right -
          parseFloat(getComputedStyle(wrap).paddingRight);

        expect(input.width).to.be.greaterThan(100);
        expect(contentRight - input.right).to.be.at.most(2);

        // The hidden pills are in rows of their own, below the input
        const hiddenPills = wrap.querySelectorAll<HTMLElement>(
          '.euiComboBoxPill--collapsed'
        );
        expect(hiddenPills.length).to.be.greaterThan(0);
        hiddenPills.forEach((pill) => {
          expect(pill.getBoundingClientRect().top).to.be.at.least(
            input.bottom - 1
          );
        });
      });
    });

    it('keeps the input on the first row and the pills in place at any width', () => {
      // The widths are not round numbers, so the content lands on fractions of
      // a pixel at some of them, where a row that is a little too small would
      // wrap the input out of view
      [
        247, 263, 279, 294, 311, 326, 342, 359, 373, 388, 404, 419, 437, 452,
        468, 483, 499,
      ].forEach((width) => {
        cy.mount(
          <div style={{ inlineSize: width }}>
            <EuiComboBox
              aria-label="Collapsing combo box"
              fullWidth
              options={collapseOptions}
              selectedOptions={collapseOptions.slice(0, 8)}
              selectionDisplay="collapse"
            />
          </div>
        );

        const measure = ($wrap: JQuery<HTMLElement>) => {
          const wrap = $wrap[0];
          const rect = wrap.getBoundingClientRect();
          const style = getComputedStyle(wrap);
          const input = wrap
            .querySelector<HTMLElement>(
              '[data-test-subj="comboBoxSearchInput"]'
            )!
            .getBoundingClientRect();
          const pill = wrap.querySelector<HTMLElement>(
            '.euiComboBoxPill:not(.euiComboBoxPill--collapsed)'
          );
          // One row is the padding plus the height of the input. A wrapped
          // input, or hidden pills that have a height, would make it taller.
          const oneRow =
            parseFloat(style.paddingTop) +
            input.height +
            parseFloat(style.paddingBottom);
          return {
            height: rect.height,
            oneRow,
            pillTop: pill ? pill.getBoundingClientRect().top - rect.top : null,
            scrollTop: wrap.scrollTop,
          };
        };

        let pillTop: number | null = null;
        cy.get('[data-test-subj="comboBoxInput"]').should(($wrap) => {
          const result = measure($wrap);
          expect(result.height, `height at ${width}px`).to.be.closeTo(
            result.oneRow,
            1
          );
          pillTop = result.pillTop;
        });

        // Focusing the input must not scroll the control (which would move the
        // pills out of the middle of the row)
        cy.get('[data-test-subj="comboBoxSearchInput"]').click({ force: true });
        cy.get('[data-test-subj="comboBoxInput"]').should(($wrap) => {
          const result = measure($wrap);
          expect(result.scrollTop, `scroll at ${width}px`).to.equal(0);
          expect(result.pillTop, `pill position at ${width}px`).to.equal(
            pillTop
          );
        });
      });
    });

    it('recalculates the hidden selections when an icon changes the available width', () => {
      // Icons (e.g. loading or invalid) add padding to the control. That changes
      // the space for the pills without changing the size of the control itself.
      // The reference starts out with the icon, so it has the count that the
      // control has to arrive at after the icon is added.
      const IconCombobox = ({ width }: { width: number }) => {
        const [isLoading, setLoading] = useState(false);
        return (
          <>
            <EuiButton
              data-test-subj="showIcon"
              onClick={() => setLoading(true)}
            >
              Loading
            </EuiButton>
            {(['interactive', 'reference'] as const).map((name) => (
              <div
                key={name}
                data-test-subj={name}
                style={{ inlineSize: width }}
              >
                <EuiComboBox
                  aria-label="Collapsing combo box"
                  fullWidth
                  isLoading={name === 'reference' || isLoading}
                  options={collapseOptions}
                  selectedOptions={collapseOptions}
                  selectionDisplay="collapse"
                />
              </div>
            ))}
          </>
        );
      };
      const hiddenIn = ($body: JQuery<HTMLElement>, name: string) => {
        const badge = $body.find(
          `[data-test-subj="${name}"] [data-test-subj="comboBoxCollapsedBadge"]`
        );
        return badge.length ? Number(badge.text().slice(1)) : 0;
      };

      // The widths at which a pill stops fitting depend on the fonts, so check a
      // range that is wider than one pill
      let widthsWhereTheIconChangedTheCount = 0;
      Cypress._.range(400, 640, 8).forEach((width) => {
        cy.mount(<IconCombobox width={width} />);
        cy.get('body').then(($body) => {
          const before = hiddenIn($body, 'interactive');

          cy.get('[data-test-subj="showIcon"]').click();
          cy.get('body').should(($current) => {
            expect(
              hiddenIn($current, 'interactive'),
              `hidden count at ${width}px`
            ).to.equal(hiddenIn($current, 'reference'));
          });
          cy.get('body').then(($current) => {
            if (before !== hiddenIn($current, 'reference')) {
              widthsWhereTheIconChangedTheCount++;
            }
          });
        });
      });
      // Without this, the test would also pass when the icon never changes the count
      cy.then(() => {
        expect(widthsWhereTheIconChangedTheCount).to.be.greaterThan(0);
      });
    });

    it('opens and closes the hidden selections with the keyboard', () => {
      cy.mount(<ResizableCollapseComboBox />);
      cy.get('[data-test-subj="narrow"]').click();

      cy.get('[data-test-subj="comboBoxSearchInput"]').focus();
      cy.realPress(['Shift', 'Tab']);
      cy.get('[data-test-subj="comboBoxCollapsedBadge"]').should('have.focus');

      cy.realPress('Enter');
      cy.get('[data-test-subj="comboBoxCollapsedPopover"]')
        .should('be.visible')
        .and('contain.html', 'euiComboBoxPill');
      cy.focused()
        .closest('[data-test-subj="comboBoxCollapsedPopover"]')
        .should('exist');

      cy.realPress('Escape');
      cy.get('[data-test-subj="comboBoxCollapsedPopover"]').should('not.exist');
      cy.get('[data-test-subj="comboBoxCollapsedBadge"]').should('have.focus');
    });
  });

  describe('prepend and append with multiple selections', () => {
    const pills = [
      'docs-checkout-*',
      'audit-payments-*',
      'events-2026.11.*',
      'logs-nginx-*',
      'metrics-system-*',
      'traces-apm-*',
      'profiling-*',
      'docs-checkout-payments-system-*',
    ].map((label) => ({ label }));

    const mountCombobox = (
      width: number,
      selectionDisplay: 'wrap' | 'collapse',
      props: Pick<EuiComboBoxProps<{}>, 'prepend' | 'append'>
    ) =>
      cy.mount(
        <div style={{ inlineSize: width }}>
          <EuiComboBox
            aria-label="Combo box with sides"
            fullWidth
            options={pills}
            selectedOptions={pills}
            selectionDisplay={selectionDisplay}
            {...props}
          />
        </div>
      );

    const side = (name: 'prepend' | 'append') =>
      cy.get(`.euiFormControlLayout__${name}`);

    // The labels truncate inside the sides, so the side element itself doesn't
    // overflow. Check the content of the side instead.
    const hasTruncatedContent = ($side: JQuery<HTMLElement>) =>
      Array.from($side[0].querySelectorAll<HTMLElement>('*')).some(
        (el) => el.scrollWidth > el.clientWidth
      );

    it('lets a combo box without prepend and append shrink with its container', () => {
      cy.mount(
        <div style={{ inlineSize: 100 }} data-test-subj="column">
          <EuiComboBox
            aria-label="Combo box without prepend and append"
            fullWidth
            options={pills}
          />
        </div>
      );

      // The minimum width for the center only applies to controls with sides
      cy.get('[data-test-subj="column"]').should(($column) => {
        const center = $column[0].querySelector(
          '.euiFormControlLayout__childrenWrapper'
        )!;
        expect(center.getBoundingClientRect().right).to.be.at.most(
          $column[0].getBoundingClientRect().right + 1
        );
      });
    });

    (['wrap', 'collapse'] as const).forEach((selectionDisplay) => {
      describe(`selectionDisplay="${selectionDisplay}"`, () => {
        it('keeps the sides at their content width when there is room', () => {
          mountCombobox(480, selectionDisplay, {
            prepend: 'Documents',
            append: (
              <EuiButtonIcon iconType="copy" size="xs" aria-label="Copy" />
            ),
          });

          // The label is not cut off, even with many pills
          side('prepend').should(($side) => {
            expect(hasTruncatedContent($side)).to.equal(false);
          });
          // A single icon button doesn't get a wider area than it needs
          side('append').should(($side) => {
            expect($side.outerWidth()).to.be.at.most(48);
          });
        });

        it('keeps room for the input and truncates long sides when the control is narrow', () => {
          mountCombobox(320, selectionDisplay, {
            prepend: 'A rather long prepend label',
            append: 'Another long append label',
          });

          cy.get('.euiFormControlLayout__childrenWrapper').should(($center) => {
            expect($center.outerWidth()).to.be.at.least(127);
          });

          // The labels are truncated inside the sides
          side('prepend').should(($side) => {
            expect(hasTruncatedContent($side)).to.equal(true);
          });
          side('append').should(($side) => {
            expect(hasTruncatedContent($side)).to.equal(true);
          });

          // The input is still inside the control
          cy.get('[data-test-subj="comboBoxInput"]').then(($wrap) => {
            cy.get('[data-test-subj="comboBoxSearchInput"]').should(
              ($input) => {
                expect($input[0].getBoundingClientRect().right).to.be.at.most(
                  $wrap[0].getBoundingClientRect().right
                );
              }
            );
          });
        });
      });
    });
  });

  describe('z-index regression testing', () => {
    it('displays the dropdown list above any inherited z-indices from parents', () => {
      cy.mount(
        <EuiFlyout onClose={() => {}} size="s">
          <EuiPopover
            isOpen={true}
            anchorPosition="rightDown"
            closePopover={() => {}}
            button={<EuiButton>Toggle popover</EuiButton>}
          >
            <EuiComboBox aria-label="Combo box" options={[{ label: 'Test' }]} />
          </EuiPopover>
        </EuiFlyout>
      );
      cy.wait(500); // Let the flyout finish animating in
      cy.get('[data-test-subj=comboBoxSearchInput]').click();

      cy.get('[data-test-subj="comboBoxOptionsList"]')
        .parents('[data-popover-panel]')
        .should('have.css', 'z-index', '5000');

      // Should be able to click the first option without an error
      // about the popover or flyout blocking the click
      cy.get('[role=option]').click('top');
    });
  });

  describe('selectionDisplay="collapse" in a parent that sizes to its content', () => {
    const shortOptions = Array.from({ length: 20 }, (_, index) => ({
      label: `${index + 1}`,
    }));

    it('keeps the pills that fit instead of hiding them one by one', () => {
      cy.viewport(900, 600);
      cy.mount(
        <div style={{ display: 'inline-block' }}>
          <EuiComboBox
            aria-label="Combo box"
            options={shortOptions}
            selectedOptions={shortOptions}
            selectionDisplay="collapse"
          />
        </div>
      );

      const visiblePills = () =>
        cy.get('.euiComboBoxPill:not(.euiComboBoxPill--collapsed)');

      visiblePills().should('have.length.at.least', 2);
      // The count must not keep dropping after the first calculation. A retried
      // assertion passes at the first match, so let the layout settle for a number
      // of frames (not a fixed time) before checking again
      const waitForFrames = (frames: number) =>
        cy.window().then(
          (win) =>
            new Cypress.Promise<void>((resolve) => {
              let count = 0;
              const tick = () =>
                ++count < frames ? win.requestAnimationFrame(tick) : resolve();
              win.requestAnimationFrame(tick);
            })
        );

      visiblePills()
        .its('length')
        .then((count) => {
          waitForFrames(30);
          visiblePills().should('have.length', count);
        });
    });

    it('follows the width of its parent', () => {
      cy.viewport(900, 600);
      cy.mount(
        <div style={{ display: 'inline-block' }}>
          <EuiComboBox
            aria-label="Combo box"
            options={shortOptions}
            selectedOptions={shortOptions}
            selectionDisplay="collapse"
          />
        </div>
      );
      const visibleCount = () =>
        Cypress.$('.euiComboBoxPill:not(.euiComboBoxPill--collapsed)').length;

      cy.get('.euiComboBox').invoke('outerWidth').should('be.greaterThan', 300);
      cy.wrap(null)
        .then(() => visibleCount())
        .as('wide');

      cy.viewport(250, 600);
      cy.get('.euiComboBox').invoke('outerWidth').should('be.at.most', 250);
      cy.get<number>('@wide').then((wide) => {
        cy.wrap(null).should(() => {
          expect(visibleCount()).to.be.lessThan(wide);
          expect(visibleCount()).to.be.at.least(1);
        });
      });
      // The input stays on the row and is usable
      cy.get('[data-test-subj=comboBoxSearchInput]').should('be.visible');

      cy.viewport(900, 600);
      cy.get('.euiComboBox').invoke('outerWidth').should('be.greaterThan', 300);
      cy.get<number>('@wide').then((wide) => {
        cy.wrap(null).should(() => {
          expect(visibleCount()).to.equal(wide);
        });
      });
    });
  });

  describe('selectionDisplay="collapse" without selections in a parent that sizes to its content', () => {
    it('keeps a usable width', () => {
      cy.mount(
        <div style={{ display: 'inline-block' }}>
          <EuiComboBox
            aria-label="Combo box"
            options={defaultOptions}
            selectedOptions={[]}
            selectionDisplay="collapse"
          />
        </div>
      );

      cy.get('.euiComboBox').invoke('outerWidth').should('be.at.least', 112);
    });
  });
});
