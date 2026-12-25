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

import React, { useState } from 'react';

import { EuiButton } from '../button';
import { EuiPopover } from '../popover';
import { EuiSelectable, EuiSelectableProps } from './selectable';

const options: EuiSelectableProps['options'] = [
  {
    label: 'Titan',
    'data-test-subj': 'titanOption',
  },
  {
    label: 'Enceladus',
  },
  {
    label:
      "Pandora is one of Saturn's moons, named for a Titaness of Greek mythology",
  },
];

const EuiSelectableListboxOnly = (args: Partial<EuiSelectableProps>) => {
  return (
    <EuiSelectable options={options} {...args}>
      {(list) => <>{list}</>}
    </EuiSelectable>
  );
};

const EuiSelectableWithSearchInput = (args: Partial<EuiSelectableProps>) => {
  return (
    <EuiSelectable searchable options={options} {...args}>
      {(list, search) => (
        <>
          {search}
          {list}
        </>
      )}
    </EuiSelectable>
  );
};

describe('EuiSelectable', () => {
  describe('with a `searchable` configuration', () => {
    it('filters the list with search', () => {
      cy.realMount(<EuiSelectableWithSearchInput />);

      // Focus the second option
      cy.get('input')
        .realClick()
        .realPress('{downarrow}')
        .realPress('{downarrow}')
        .then(() => {
          cy.get('input')
            .should('have.attr', 'aria-activedescendant')
            .and('include', 'option-1');
        });

      // Focus remains on the second option
      cy.get('input')
        .realClick()
        .realPress('Alt')
        .realPress('Control')
        .realPress('Meta')
        .realPress('Shift')
        .then(() => {
          cy.get('input')
            .should('have.attr', 'aria-activedescendant')
            .and('include', 'option-1');
        });

      // Filter the list
      cy.get('input')
        .realClick()
        .realType('enc')
        .then(() => {
          cy.get('li[role=option]').first().should('contain.text', 'Enceladus');
        });
    });

    it('can clear the input', () => {
      cy.realMount(<EuiSelectableWithSearchInput />);

      // Search/filter down to the second option
      cy.get('input')
        .realClick()
        .realType('enc')
        .then(() => {
          cy.get('li[role=option]').first().should('contain.text', 'Enceladus');
        });

      // Clear search using ENTER
      cy.get('[data-test-subj="clearSearchButton"]')
        .focus()
        .realPress('{enter}')
        .then(() => {
          cy.get('li[role=option]').first().should('contain.text', 'Titan');
        });

      // Search/filter again
      cy.get('input')
        .realClick()
        .realType('enc')
        .then(() => {
          cy.get('li[role=option]').first().should('contain.text', 'Enceladus');
        });

      // Clear search using SPACE
      cy.get('[data-test-subj="clearSearchButton"]')
        .focus()
        .realPress('Space')
        .then(() => {
          cy.get('li[role=option]').first().should('contain.text', 'Titan');
        });

      // Ensure the clear button does not respond to up/down arrow keys
      cy.get('input')
        .realClick()
        .realType('titan')
        .then(() => {
          cy.get('li[role=option]').first().should('contain.text', 'Titan');
        });
      cy.get('[data-test-subj="clearSearchButton"]')
        .focus()
        .realPress('ArrowDown')
        .then(() => {
          cy.get('li[role=option]').first().should('contain.text', 'Titan');
        })
        .realPress('ArrowUp')
        .then(() => {
          cy.get('li[role=option]').first().should('contain.text', 'Titan');
        });
    });

    it('allows pressing the Enter key to select an item', () => {
      const onChange = cy.stub();
      cy.realMount(<EuiSelectableWithSearchInput onChange={onChange} />);
      cy.realPress('Tab');
      cy.realPress('ArrowDown');
      cy.realPress('Enter').then(() => {
        expect(onChange).to.have.been.calledWith([
          { ...options[0], checked: 'on' },
          options[1],
          options[2],
        ]);
      });
    });

    it('does not allow pressing the Space key to select an item while in the searchbox (should filter instead)', () => {
      const onItemChange = cy.stub();
      const onSearchChange = cy.stub();
      cy.realMount(
        <EuiSelectableWithSearchInput
          onChange={onItemChange}
          searchProps={{ onChange: onSearchChange }}
        />
      );
      cy.realPress('Tab');
      cy.realPress('Space').then(() => {
        expect(onItemChange).not.have.been.called;
        expect(onSearchChange).to.have.been.calledWith(' ');
      });
    });

    // mouse+keyboard combo users
    it('allows users to click into an list item and still press Enter or Space to toggle list items', () => {
      const onChange = cy.stub();
      cy.realMount(<EuiSelectableWithSearchInput onChange={onChange} />);
      cy.get('li[role=option]')
        .first()
        .realClick()
        .then(() => {
          expect(onChange).to.have.been.calledWith([
            { ...options[0], checked: 'on' },
            options[1],
            options[2],
          ]);
        });
      cy.realPress('ArrowDown')
        .realPress('Enter')
        .then(() => {
          expect(onChange).to.have.been.calledWith([
            options[0], // FYI: doesn't remain `on` because `options` is not controlled to remember state
            { ...options[1], checked: 'on' },
            options[2],
          ]);
        });
      cy.realPress('ArrowDown')
        .realPress('Space')
        .then(() => {
          expect(onChange).to.have.been.calledWith([
            options[0],
            options[1],
            { ...options[2], checked: 'on' },
          ]);
        });
    });

    describe('with groups', () => {
      it('renders filtered options with the correct height after searching', () => {
        const groupOptions = [
          { label: 'Group 1', isGroupLabel: true },
          { label: 'Option A' },
          { label: 'Group 2', isGroupLabel: true },
          { label: 'Option B' },
          { label: 'Option C' },
        ];

        cy.realMount(
          <EuiSelectable searchable options={groupOptions}>
            {(list, search) => (
              <>
                {search}
                {list}
              </>
            )}
          </EuiSelectable>
        );

        cy.get('input').realClick().realType('Option');

        cy.get('li[role=option]')
          .should('have.length', 3)
          .then(($options) => {
            const firstHeight = $options.eq(0).outerHeight();

            $options.each((_, el) => {
              expect(Cypress.$(el).outerHeight()).to.eq(firstHeight);
            });
          });
      });
    });
  });

  describe('without a `searchable` configuration', () => {
    it('allows pressing the Enter key to select an item', () => {
      const onChange = cy.stub();
      cy.realMount(<EuiSelectableListboxOnly onChange={onChange} />);
      cy.realPress('Tab');
      cy.realPress('ArrowDown');
      cy.realPress('Enter').then(() => {
        expect(onChange).to.have.been.calledWith([
          options[0],
          { ...options[1], checked: 'on' },
          options[2],
        ]);
      });
    });

    it('allows pressing the Space key to select an item', () => {
      const onChange = cy.stub();
      cy.realMount(<EuiSelectableListboxOnly onChange={onChange} />);
      cy.realPress('Tab');
      cy.repeatRealPress('ArrowDown', 2);
      cy.realPress('Space').then(() => {
        expect(onChange).to.have.been.calledWith([
          options[0],
          options[1],
          { ...options[2], checked: 'on' },
        ]);
      });
    });
  });

  describe('isVirtualization={false}', () => {
    it('correctly scrolls keyboard navigated elements into view', () => {
      cy.realMount(
        <EuiSelectableListboxOnly
          listProps={{ isVirtualized: false }}
          height={50}
        />
      );
      cy.get('.euiSelectableList__list').invoke('scrollTop').should('eq', 0);

      cy.realPress('Tab');
      cy.realPress('ArrowUp');
      cy.get('.euiSelectableList__list').invoke('scrollTop').should('eq', 46);
    });
  });

  describe('virtualized scrolling', () => {
    it('renders options scrolled into view before paint', () => {
      const manyOptions = Array.from({ length: 1000 }, (_, i) => ({
        label: `Option ${i}`,
      }));
      cy.mount(<EuiSelectableListboxOnly options={manyOptions} height={300} />);
      cy.get('[role="option"]').should('exist');

      cy.get('[role="listbox"]')
        .then(([listbox]) => {
          const scroller = listbox.parentElement!;
          scroller.scrollTop = 300;
          // Read layout in the same frame as the scroll, before paint
          return new Cypress.Promise<number>((resolve) =>
            requestAnimationFrame(() => {
              const visibleBottom =
                scroller.getBoundingClientRect().top + scroller.clientHeight;
              const lastOption = listbox.lastElementChild!;
              resolve(
                Math.max(
                  0,
                  Math.round(
                    visibleBottom - lastOption.getBoundingClientRect().bottom
                  )
                )
              );
            })
          );
        })
        .then((blankPixels) => expect(blankPixels).to.equal(0));
    });
  });

  describe('truncation', () => {
    const sharedProps = {
      style: { width: 240 },
      options: [
        {
          label: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
          checked: 'on' as const,
        },
      ],
    };

    it('defaults to CSS truncation', () => {
      cy.realMount(<EuiSelectableListboxOnly {...sharedProps} />);
      cy.get('.euiTextTruncate').should('not.exist');
    });

    describe('when truncationProps are passed', () => {
      const truncationProps = {
        ...sharedProps,
        listProps: { truncationProps: { truncation: 'middle' as const } },
      };

      it('renders EuiTextTruncate when truncationProps are passed', () => {
        cy.realMount(<EuiSelectableListboxOnly {...truncationProps} />);
        cy.get('.euiTextTruncate').should('exist');
        cy.get('[data-test-subj="truncatedText"]').should(
          'have.text',
          'Lorem ipsum d…ipiscing elit.'
        );
      });

      it('correctly accounts for scrollbar width', () => {
        const multipleOptions = Array.from({ length: 5 }).map(
          () => sharedProps.options[0]
        );
        cy.realMount(
          <EuiSelectableListboxOnly
            {...truncationProps}
            height={100}
            options={multipleOptions}
          />
        );

        cy.get('[data-test-subj="truncatedText"]')
          .first()
          .should('have.text', 'Lorem ipsum …piscing elit.');
      });

      it('correctly accounts for the keyboard focus badge', () => {
        cy.realMount(
          <EuiSelectableListboxOnly
            {...truncationProps}
            listProps={{ ...truncationProps.listProps, onFocusBadge: true }}
          />
        );

        cy.realPress('Tab');
        cy.get('.euiSelectableListItem__onFocusBadge').should('exist');

        cy.get('[data-test-subj="truncatedText"]').should(
          'have.text',
          'Lorem ipsum…scing elit.'
        );
      });

      it('handles custom append/prepend nodes', () => {
        cy.realMount(
          <EuiSelectableListboxOnly
            {...truncationProps}
            options={[
              { ...sharedProps.options[0], append: 'Post', prepend: 'Pre' },
            ]}
          />
        );
        cy.get('[data-test-subj="truncatedText"]').should(
          'have.text',
          'Lorem ips…ing elit.'
        );
      });

      it('updates on container resize', () => {
        cy.realMount(
          <EuiSelectableListboxOnly
            {...truncationProps}
            style={{ width: '100%' }}
          />
        );
        cy.viewport(100, 100);
        cy.get('[data-test-subj="truncatedText"]').should(
          'have.text',
          'Lor…lit.'
        );
      });

      it('allows individual option truncationProps to override parent truncationProps', () => {
        cy.realMount(
          <EuiSelectableListboxOnly
            {...truncationProps}
            options={[
              {
                ...sharedProps.options[0],
                truncationProps: { truncation: 'start', truncationOffset: 3 },
              },
            ]}
          />
        );
        cy.get('[data-test-subj="truncatedText"]').should(
          'have.text',
          'Lor…sectetur adipiscing elit.'
        );
      });
    });

    describe('when searching', () => {
      it('uses start & end truncation position', () => {
        cy.realMount(<EuiSelectableWithSearchInput {...sharedProps} />);
        cy.get('input[type="search"]').realClick();
        cy.realType('sit');
        cy.get('[data-test-subj="truncatedText"]').should(
          'have.text',
          '…psum dolor sit amet, con…'
        );
      });

      it('does not truncate the start when the found search is near the start', () => {
        cy.realMount(<EuiSelectableWithSearchInput {...sharedProps} />);
        cy.get('input[type="search"]').realClick();
        cy.realType('ipsum');
        cy.get('[data-test-subj="truncatedText"]').should(
          'have.text',
          'Lorem ipsum dolor sit amet…'
        );
      });

      it('does not truncate the end when the found search is near the end', () => {
        cy.realMount(<EuiSelectableWithSearchInput {...sharedProps} />);
        cy.get('input[type="search"]').realClick();
        cy.realType('eli');
        cy.get('[data-test-subj="truncatedText"]').should(
          'have.text',
          '…consectetur adipiscing elit.'
        );
      });

      it('marks the full available text if the search input is longer than the truncated text', () => {
        cy.realMount(<EuiSelectableWithSearchInput {...sharedProps} />);
        cy.get('input[type="search"]').realClick();
        cy.realType('Lorem ipsum dolor sit amet, consectetur');
        cy.get('.euiMark').should('have.text', '…psum dolor sit amet, con…');
      });
    });
  });

  describe('hasAriaDisabled', () => {
    const ariaDisabledOptions: EuiSelectableProps['options'] = [
      { label: 'Normal option' },
      { label: 'Plain disabled', disabled: true },
      {
        label: 'Aria disabled',
        disabled: true,
        hasAriaDisabled: true,
        toolTipContent: 'This option is disabled',
      },
    ];

    it('navigates hasAriaDisabled options but skips native disabled options', () => {
      cy.realMount(
        <EuiSelectableWithSearchInput options={ariaDisabledOptions}>
          {(list) => <>{list}</>}
        </EuiSelectableWithSearchInput>
      );

      cy.get('input').realClick();
      cy.realPress('ArrowDown');
      cy.get('li[role=option]')
        .eq(0)
        .should('have.class', 'euiSelectableListItem-isFocused');

      cy.realPress('ArrowDown');
      cy.get('li[role=option]')
        .eq(1)
        .should('not.have.class', 'euiSelectableListItem-isFocused');
      cy.get('li[role=option]')
        .eq(2)
        .should('have.class', 'euiSelectableListItem-isFocused');
    });

    it('does not select a hasAriaDisabled option on Enter', () => {
      const onChange = cy.stub();
      cy.realMount(
        <EuiSelectableWithSearchInput
          options={ariaDisabledOptions}
          onChange={onChange}
        >
          {(list) => <>{list}</>}
        </EuiSelectableWithSearchInput>
      );

      cy.get('input').realClick();
      cy.realPress('ArrowDown');
      cy.realPress('ArrowDown');
      cy.realPress('Enter').then(() => {
        expect(onChange).not.to.have.been.called;
      });
    });

    it('shows a tooltip when focusing a hasAriaDisabled option', () => {
      cy.realMount(
        <EuiSelectableWithSearchInput options={ariaDisabledOptions}>
          {(list) => <>{list}</>}
        </EuiSelectableWithSearchInput>
      );

      cy.get('input').realClick();
      cy.realPress('ArrowDown');
      cy.realPress('ArrowDown');

      cy.get('[role="tooltip"]').should(
        'contain.text',
        'This option is disabled'
      );
    });
  });

  describe('nested in `EuiPopover` component', () => {
    const EuiSelectableNested = () => {
      const [isPopoverOpen, setIsPopoverOpen] = useState(false);

      const onChange = () => {};
      const onClosePopover = () => {};
      const onButtonClick = () => {
        setIsPopoverOpen(!isPopoverOpen);
      };

      const button = (
        <EuiButton
          iconType="chevronSingleDown"
          iconSide="right"
          onClick={onButtonClick}
        >
          Show popover
        </EuiButton>
      );

      return (
        <EuiPopover
          id="data-cy-popover-1"
          panelPaddingSize="s"
          button={button}
          isOpen={isPopoverOpen}
          closePopover={onClosePopover}
        >
          <EuiSelectableWithSearchInput
            aria-label="With popover"
            options={options}
            onChange={onChange}
          >
            {(list) => <>{list}</>}
          </EuiSelectableWithSearchInput>
        </EuiPopover>
      );
    };

    it('allows pressing the Enter key to show listbox', () => {
      cy.realMount(<EuiSelectableNested />);
      cy.realPress('Tab');
      cy.realPress('Enter');
      expect(cy.get('ul[role=listbox]')).to.exist;
    });
  });
});
