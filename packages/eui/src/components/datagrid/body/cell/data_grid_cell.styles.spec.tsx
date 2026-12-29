/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

/// <reference types="cypress" />
/// <reference types="cypress-real-events" />
/// <reference types="../../../../../cypress/support" />

import React from 'react';
import { EuiDataGrid } from '../../data_grid';

const EXPECTED_HOVER_COLOR = 'rgb(90, 109, 140)';
const EXPECTED_FOCUS_COLOR = 'rgb(11, 100, 221)';
const ANIMATION = {
  DELAY: 350,
  DURATION: 150,
  BUFFER: 25, // extra wait buffer to reduce flakiness
};

describe('Cell outline styles', () => {
  const baseProps = {
    'aria-label': 'Test',
    width: 300,
    rowCount: 1,
    renderCellValue: () => (
      <>
        <button data-test-subj="interactiveChildA">A</button>
        <button data-test-subj="interactiveChildB">B</button>
      </>
    ),
    columns: [
      { id: 'expandable', isExpandable: true },
      {
        id: 'notExpandable',
        isExpandable: false,
        display: (
          <button data-test-subj="interactiveHeader">interactive</button>
        ),
      },
    ],
    columnVisibility: {
      setVisibleColumns: () => {},
      visibleColumns: ['expandable', 'notExpandable'],
    },
  };

  // Test utils
  const getExpandableRowCell = () =>
    cy.get('.euiDataGridRowCell[data-gridcell-column-id="expandable"]');
  const getCellExpansionPopover = () => cy.get('.euiDataGridRowCell__popover');
  const getActions = () => cy.get('.euiDataGridRowCell__actions');
  const getActionsHeight = () =>
    getActions().then(($el) => {
      const { height } = $el[0].getBoundingClientRect();
      return height;
    });
  const getOutlineColor = (el: HTMLElement) => {
    // get Window reference from element
    const win = el.ownerDocument.defaultView!;
    // use getComputedStyle to read the pseudo selector
    const pseudoElement = win.getComputedStyle(el, 'after');

    return pseudoElement.getPropertyValue('border-color');
  };

  it('does not show cell actions if not focused or hovered', () => {
    cy.realMount(<EuiDataGrid {...baseProps} />);
    getActions().should('not.exist');
  });

  describe('keyboard UI/UX', () => {
    const tabToDataGrid = () => {
      cy.repeatRealPress('Tab', 4);
    };
    const moveToRowCell = () => {
      cy.realPress('ArrowDown');
    };

    it('shows the cell outline and actions as blue on focus', () => {
      cy.realMount(<EuiDataGrid {...baseProps} />);
      tabToDataGrid();
      moveToRowCell();

      getExpandableRowCell().then(($el) => {
        expect(getOutlineColor($el[0])).to.eq(EXPECTED_FOCUS_COLOR);
      });
      getActions().should('have.css', 'background-color', EXPECTED_FOCUS_COLOR);
    });

    it('runs the actions height animation without a delay on focus', () => {
      cy.realMount(<EuiDataGrid {...baseProps} />);
      tabToDataGrid();
      moveToRowCell();

      cy.wait(ANIMATION.DURATION + ANIMATION.BUFFER);
      getActionsHeight().then((height) => expect(height).to.eq(22));
    });

    it('does not re-run the actions height animation on popover keyboard close', () => {
      cy.realMount(<EuiDataGrid {...baseProps} />);
      tabToDataGrid();
      moveToRowCell();

      cy.realPress('Enter');
      getCellExpansionPopover().should('be.visible');
      cy.wait(ANIMATION.DURATION + ANIMATION.BUFFER);
      getActionsHeight().then((height) => expect(height).to.eq(22));

      cy.realPress('Escape');
      getCellExpansionPopover().should('not.exist');
      getActionsHeight().then((height) => expect(height).to.eq(22));
    });

    describe('focus trap', () => {
      it('should show gray hover styles on header cells when the focus trap is entered', () => {
        const getHeaderCell = () =>
          cy.get(
            '.euiDataGridHeaderCell[data-gridcell-column-id="notExpandable"]'
          );

        cy.realMount(<EuiDataGrid {...baseProps} />);
        tabToDataGrid();
        cy.realPress('ArrowRight');
        getHeaderCell()
          .should('be.focused')
          .then(($el) => {
            expect(getOutlineColor($el[0])).to.eq(EXPECTED_FOCUS_COLOR);
          });

        cy.realPress('Enter');
        cy.wait(50);
        getHeaderCell().then(($el) => {
          expect(getOutlineColor($el[0])).to.eq(EXPECTED_HOVER_COLOR);
        });
        cy.get('[data-test-subj="interactiveHeader"]').should('be.focused');

        cy.realPress('Escape');
        getHeaderCell()
          .should('be.focused')
          .then(($el) => {
            expect(getOutlineColor($el[0])).to.eq(EXPECTED_FOCUS_COLOR);
          });
      });

      it('should show gray hover styles on row cells when the focus trap is entered', () => {
        const getRowCell = () =>
          cy.get(
            '.euiDataGridRowCell[data-gridcell-column-id="notExpandable"]'
          );

        cy.realMount(<EuiDataGrid {...baseProps} />);
        tabToDataGrid();
        cy.realPress('ArrowRight');
        moveToRowCell();
        getRowCell()
          .should('be.focused')
          .then(($el) => {
            expect(getOutlineColor($el[0])).to.eq(EXPECTED_FOCUS_COLOR);
          });

        cy.realPress('Enter');
        cy.wait(50);
        getRowCell().then(($el) => {
          expect(getOutlineColor($el[0])).to.eq(EXPECTED_HOVER_COLOR);
        });
        cy.get('[data-test-subj="interactiveChildA"]').should('be.focused');

        cy.realPress('Escape');
        getRowCell()
          .should('be.focused')
          .then(($el) => {
            expect(getOutlineColor($el[0])).to.eq(EXPECTED_FOCUS_COLOR);
          });
      });
    });

    describe('open popovers', () => {
      it('should always show the focus color state when the cell header actions popover is open', () => {
        cy.realMount(<EuiDataGrid {...baseProps} />);
        tabToDataGrid();

        cy.realPress('Enter');
        cy.get(
          '[data-test-subj="dataGridHeaderCellActionGroup-expandable"]'
        ).should('be.visible');

        cy.get(
          '.euiDataGridHeaderCell[data-gridcell-column-id="expandable"]'
        ).then(($el) => {
          expect(getOutlineColor($el[0])).to.eq(EXPECTED_FOCUS_COLOR);
        });
      });

      it('should always show the focus color state when the cell expansion popover is open', () => {
        cy.realMount(<EuiDataGrid {...baseProps} />);
        tabToDataGrid();
        moveToRowCell();

        cy.realPress('Enter');
        getCellExpansionPopover().should('be.visible');

        getExpandableRowCell().then(($el) => {
          expect(getOutlineColor($el[0])).to.eq(EXPECTED_FOCUS_COLOR);
        });
      });
    });

    describe('column header dragging', () => {
      const propsWithDrag = {
        ...baseProps,
        columnVisibility: {
          ...baseProps.columnVisibility,
          canDragAndDropColumns: true,
        },
      };
      const getHeaderCell = () =>
        cy.get('.euiDataGridHeaderCell[data-gridcell-column-id="expandable"]');
      const getDragIconWidth = () =>
        getHeaderCell()
          .find('.euiDataGridHeaderCell__draggableIcon')
          .then(($el) => {
            const { width } = $el[0].getBoundingClientRect();
            return width;
          });

      it('should show focus state when dragging', () => {
        cy.realMount(<EuiDataGrid {...propsWithDrag} />);
        getDragIconWidth().then((width) => expect(width).to.eq(0));

        tabToDataGrid();
        cy.realPress('Space');
        getHeaderCell().should('have.attr', 'data-column-moving', 'true');

        cy.wait(ANIMATION.DURATION + ANIMATION.BUFFER);
        getHeaderCell().then(($el) => {
          expect(getOutlineColor($el[0])).to.eq(EXPECTED_FOCUS_COLOR);
        });
        getDragIconWidth().then((width) => expect(width).to.eq(12));
      });

      it('should not re-flash the header actions transition after drop', () => {
        cy.realMount(<EuiDataGrid {...propsWithDrag} />);

        tabToDataGrid();
        cy.realPress('Space');
        getDragIconWidth().then((width) => expect(width).to.eq(12));

        cy.realPress('Space');
        getDragIconWidth().then((width) => expect(width).to.eq(12));
        getHeaderCell().should('not.have.attr', 'data-column-moving');
      });
    });
  });

  describe('mouse UI/UX', () => {
    it('shows the cell outline and actions as gray on hover', () => {
      cy.realMount(<EuiDataGrid {...baseProps} />);

      getExpandableRowCell().realHover();

      getExpandableRowCell().then(($el) => {
        expect(getOutlineColor($el[0])).to.eq(EXPECTED_HOVER_COLOR);
      });
      getActions().should('have.css', 'background-color', EXPECTED_HOVER_COLOR);
    });

    it('waits to run the actions height animation on hover', () => {
      cy.realMount(<EuiDataGrid {...baseProps} />);

      getExpandableRowCell().realHover();
      getActionsHeight().then((height) => expect(height).to.eq(0));

      cy.wait(ANIMATION.DELAY + ANIMATION.DURATION + ANIMATION.BUFFER);
      getActionsHeight().then((height) => expect(height).to.eq(22));
    });

    it('immediately runs the actions height animation if clicked after hover', () => {
      cy.realMount(<EuiDataGrid {...baseProps} />);

      getExpandableRowCell().realHover();
      getActionsHeight().then((height) => expect(height).to.eq(0));

      getExpandableRowCell().realClick();
      cy.wait(ANIMATION.DURATION + ANIMATION.BUFFER);
      getActionsHeight().then((height) => expect(height).to.eq(22));
    });

    it('does not flash between hover and focus colors when cell expansion is toggled via click', () => {
      const clickExpandAction = () =>
        cy
          .get('[data-test-subj="euiDataGridCellExpandButton"]')
          .realMouseMove(0, 0, { position: 'center' })
          .realClick();

      cy.realMount(<EuiDataGrid {...baseProps} />);

      getExpandableRowCell().realHover();
      cy.wait(ANIMATION.DELAY + ANIMATION.DURATION + ANIMATION.BUFFER);
      clickExpandAction();
      getCellExpansionPopover().should('be.visible');
      getActions().should('have.css', 'background-color', EXPECTED_FOCUS_COLOR);

      clickExpandAction();
      getCellExpansionPopover().should('not.exist');
      getActions().should('have.css', 'background-color', EXPECTED_FOCUS_COLOR);
    });

    it('has an invisible hover zone to the right of the cell actions', () => {
      cy.realMount(<EuiDataGrid {...baseProps} />);

      getExpandableRowCell().realHover();
      getActions().should('be.visible');

      getActions()
        .realMouseMove(16, 0, { position: 'right' })
        .should('be.visible')
        .realMouseMove(80, 0, { position: 'right' }) // ~50% of cell width
        .should('not.exist');
    });

    it('shows column actions on cell header hover/focus', () => {
      const getHeaderCell = () =>
        cy.get('.euiDataGridHeaderCell[data-gridcell-column-id="expandable"]');
      const getHeaderActions = () =>
        cy.get('[data-test-subj="dataGridHeaderCellActionButton-expandable"]');
      const getActionsWidth = () =>
        getHeaderActions().then(($el) => {
          const { width } = $el[0].getBoundingClientRect();
          return width;
        });

      cy.realMount(<EuiDataGrid {...baseProps} />);
      /* Uses <1 instead of =0 since we scale to 0.01.
      Nonzero size keeps the element on the accessibility tree. */
      getActionsWidth().then((width) => expect(width).to.be.lessThan(1));

      // Hovering over the header cell should slide in the actions from the right
      getHeaderCell().realHover();
      cy.wait(ANIMATION.DURATION + ANIMATION.BUFFER);
      getActionsWidth().then((width) => expect(width).to.eq(24));

      // Toggling the actions popover should render the focus outline
      getHeaderCell().then(($el) => {
        expect(getOutlineColor($el[0])).not.to.eq(EXPECTED_FOCUS_COLOR);
      });
      getHeaderActions().realClick();
      getHeaderCell().then(($el) => {
        expect(getOutlineColor($el[0])).to.eq(EXPECTED_FOCUS_COLOR);
      });
      getHeaderActions().realClick();

      // Mousing off the cell should still show outline+actions since the button is still focused
      getHeaderActions().realMouseMove(100, 0, { position: 'right' });
      cy.wait(ANIMATION.DURATION + ANIMATION.BUFFER);
      getActionsWidth().then((width) => expect(width).to.eq(24));
      getHeaderCell().then(($el) => {
        expect(getOutlineColor($el[0])).to.eq(EXPECTED_FOCUS_COLOR);
      });
    });
  });

  describe('first-row cell actions placement', () => {
    it('places first-row actions below the cell without overlapping the header in a single-row grid', () => {
      cy.realMount(<EuiDataGrid {...baseProps} />);
      cy.repeatRealPress('Tab', 4);
      cy.realPress('ArrowDown');

      cy.wait(ANIMATION.DURATION + ANIMATION.BUFFER);
      getActionsHeight().then((height) => expect(height).to.eq(22));

      cy.get('.euiDataGridHeader').then(($header) => {
        const headerBottom = $header[0].getBoundingClientRect().bottom;
        getExpandableRowCell().then(($cell) => {
          const cellBottom = $cell[0].getBoundingClientRect().bottom;
          getActions().then(($actions) => {
            const actionsRect = $actions[0].getBoundingClientRect();
            expect(actionsRect.top).to.be.at.least(headerBottom - 2);
            expect(actionsRect.top).to.be.at.least(cellBottom - 2);
          });
        });
      });
    });

    it('keeps ordinary subsequent-row actions above the cell', () => {
      cy.realMount(<EuiDataGrid {...baseProps} rowCount={3} />);
      cy.repeatRealPress('Tab', 4);
      cy.realPress('ArrowDown');
      cy.realPress('ArrowDown');

      cy.wait(ANIMATION.DURATION + ANIMATION.BUFFER);
      cy.get(
        '.euiDataGridRowCell[data-gridcell-visible-row-index="1"][data-gridcell-column-id="expandable"]'
      ).then(($cell) => {
        const cellTop = $cell[0].getBoundingClientRect().top;
        getActions().then(($actions) => {
          const actionsRect = $actions[0].getBoundingClientRect();
          expect(actionsRect.bottom).to.be.at.most(cellTop + 2);
        });
      });
    });

    it('keeps first-row actions visible and clickable when moving the pointer from cell to actions', () => {
      cy.realMount(<EuiDataGrid {...baseProps} />);
      getExpandableRowCell().realHover();
      cy.wait(ANIMATION.DELAY + ANIMATION.DURATION + ANIMATION.BUFFER);
      getActions().should('be.visible');

      cy.get('[data-test-subj="euiDataGridCellExpandButton"]').realClick();
      getCellExpansionPopover().should('be.visible');
    });

    const mountAboveGridShiftFixture = ({
      delta = 80,
      transitionMs = 0,
      clipWidth,
    }: {
      delta?: number;
      transitionMs?: number;
      clipWidth?: number;
    } = {}) => {
      const GridWithExpandableAboveContent = () => {
        const [expanded, setExpanded] = React.useState(false);

        const grid = (
          <EuiDataGrid
            {...baseProps}
            columns={
              clipWidth
                ? [
                    { id: 'expandable', isExpandable: true, initialWidth: 120 },
                    { id: 'notExpandable', isExpandable: false },
                  ]
                : baseProps.columns
            }
            height={200}
          />
        );

        return (
          <div style={{ height: 400, width: 320, overflow: 'hidden' }}>
            <div
              data-test-subj="aboveGridContent"
              style={{
                height: 40 + (expanded ? delta : 0),
                transition: transitionMs
                  ? `height ${transitionMs}ms linear`
                  : undefined,
              }}
            >
              <button
                type="button"
                tabIndex={-1}
                data-test-subj="toggleAboveGridContent"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => setExpanded((prev) => !prev)}
              >
                Toggle above content
              </button>
            </div>
            {clipWidth ? (
              <div style={{ width: clipWidth, overflow: 'hidden' }}>{grid}</div>
            ) : (
              grid
            )}
          </div>
        );
      };

      cy.realMount(<GridWithExpandableAboveContent />);
      cy.repeatRealPress('Tab', 4);
      cy.realPress('ArrowDown');
      cy.wait(ANIMATION.DURATION + ANIMATION.BUFFER);
      getExpandableRowCell().should('be.focused');
    };

    const assertActionsAligned = (
      assertCellRect: (cellRect: DOMRect, actionsRect: DOMRect) => void
    ) => {
      getExpandableRowCell().should(($cell) => {
        const cellRect = $cell[0].getBoundingClientRect();
        const actionsEl = $cell[0].ownerDocument.querySelector(
          '.euiDataGridRowCell__actions'
        ) as HTMLElement | null;
        expect(actionsEl).to.not.be.null;
        const actionsRect = actionsEl!.getBoundingClientRect();
        expect(actionsRect.top).to.be.closeTo(cellRect.bottom, 2);
        expect(actionsRect.left).to.be.closeTo(Math.max(0, cellRect.left), 2);
        assertCellRect(cellRect, actionsRect);
      });
    };

    it('repositions first-row actions when content above the grid expands and collapses', () => {
      mountAboveGridShiftFixture();
      getActionsHeight().then((height) => expect(height).to.eq(22));

      let initialCellBottom = 0;
      let initialActionsTop = 0;

      getExpandableRowCell().then(($cell) => {
        initialCellBottom = $cell[0].getBoundingClientRect().bottom;
      });
      getActions().then(($actions) => {
        initialActionsTop = $actions[0].getBoundingClientRect().top;
        expect(initialActionsTop).to.be.closeTo(initialCellBottom, 2);
      });

      cy.get('[data-test-subj="toggleAboveGridContent"]').realClick();
      getExpandableRowCell().should('be.focused');
      getActions().should('be.visible');
      assertActionsAligned((cellRect, actionsRect) => {
        expect(cellRect.bottom).to.be.greaterThan(initialCellBottom + 70);
        expect(actionsRect.top).to.be.greaterThan(initialActionsTop + 70);
      });

      cy.get('[data-test-subj="toggleAboveGridContent"]').realClick();
      getExpandableRowCell().should('be.focused');
      getActions().should('be.visible');
      assertActionsAligned((cellRect, actionsRect) => {
        expect(cellRect.bottom).to.be.closeTo(initialCellBottom, 2);
        expect(actionsRect.top).to.be.closeTo(initialActionsTop, 2);
      });
    });

    it('tracks first-row actions when content above the grid animates via CSS transition', () => {
      mountAboveGridShiftFixture({ transitionMs: 120 });

      let initialCellBottom = 0;
      getExpandableRowCell().then(($cell) => {
        initialCellBottom = $cell[0].getBoundingClientRect().bottom;
      });

      cy.get('[data-test-subj="toggleAboveGridContent"]').realClick();
      getExpandableRowCell().should('be.focused');
      assertActionsAligned((cellRect) => {
        expect(cellRect.bottom).to.be.greaterThan(initialCellBottom + 70);
      });

      cy.get('[data-test-subj="toggleAboveGridContent"]').realClick();
      getExpandableRowCell().should('be.focused');
      assertActionsAligned((cellRect) => {
        expect(cellRect.bottom).to.be.closeTo(initialCellBottom, 2);
      });
    });

    it('repositions first-row actions on small external shifts even when the cell is horizontally clipped', () => {
      mountAboveGridShiftFixture({ delta: 12, clipWidth: 90 });

      let initialCellBottom = 0;
      getExpandableRowCell().then(($cell) => {
        initialCellBottom = $cell[0].getBoundingClientRect().bottom;
      });

      cy.get('[data-test-subj="toggleAboveGridContent"]').realClick();
      getExpandableRowCell().should('be.focused');
      assertActionsAligned((cellRect, actionsRect) => {
        expect(cellRect.bottom).to.be.closeTo(initialCellBottom + 12, 2);
        expect(actionsRect.top).to.be.closeTo(initialCellBottom + 12, 2);
      });
    });

    it('hides first-row actions while the cell is fully outside the viewport', () => {
      const GridWithExternalOffset = () => {
        const [offset, setOffset] = React.useState({ x: 0, y: 0 });
        const moveButton = (subj: string, x: number, y: number) => (
          <button
            type="button"
            tabIndex={-1}
            data-test-subj={subj}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => setOffset({ x, y })}
          >
            {subj}
          </button>
        );
        return (
          <>
            <div style={{ position: 'fixed', top: 0, insetInlineEnd: 0 }}>
              {moveButton('reset', 0, 0)}
              {moveButton('partlyBelow', 0, 60)}
              {moveButton('below', 0, 100)}
              {moveButton('above', 0, -500)}
              {moveButton('left', -600, 0)}
              {moveButton('right', 600, 0)}
            </div>
            <div style={{ marginTop: 340 + offset.y, marginLeft: offset.x }}>
              <EuiDataGrid {...baseProps} />
            </div>
          </>
        );
      };

      const move = (subj: string) =>
        cy
          .get(`[data-test-subj="${subj}"]`)
          .realClick({ scrollBehavior: false });
      const assertActionsVisible = (visible: boolean) => {
        getExpandableRowCell().should('be.focused');
        cy.window().its('scrollX').should('eq', 0);
        cy.window().its('scrollY').should('eq', 0);
        cy.get('.euiDataGridRowCell__actionsWrapper--below')
          .should(visible ? 'be.visible' : 'not.be.visible')
          .and('have.css', 'pointer-events', visible ? 'auto' : 'none');
      };

      cy.viewport(500, 500);
      cy.realMount(<GridWithExternalOffset />);
      cy.repeatRealPress('Tab', 4);
      cy.realPress('ArrowDown');
      cy.wait(ANIMATION.DURATION + ANIMATION.BUFFER);
      assertActionsVisible(true);
      assertActionsAligned(() => {});

      // Partially visible cells keep their actions within the viewport
      move('partlyBelow');
      assertActionsVisible(true);
      getExpandableRowCell().should(($cell) => {
        const { top, bottom } = $cell[0].getBoundingClientRect();
        expect(top).to.be.lessThan(500);
        expect(bottom).to.be.greaterThan(500);
      });

      ['below', 'above', 'left', 'right', 'below'].forEach((direction) => {
        move(direction);
        getExpandableRowCell().should(($cell) => {
          const { top, bottom, left, right } = $cell[0].getBoundingClientRect();
          expect(bottom <= 0 || top >= 500 || right <= 0 || left >= 500).to.be
            .true;
        });
        assertActionsVisible(false);

        move('reset');
        assertActionsVisible(true);
        assertActionsAligned(() => {});
      });
    });

    [
      { cellDirection: 'ltr', virtualizationOptions: undefined },
      {
        cellDirection: 'rtl',
        virtualizationOptions: { direction: 'rtl' as const },
      },
    ].forEach(({ cellDirection, virtualizationOptions }) => {
      it(`aligns first-row actions with ${cellDirection} cells on an RTL page`, () => {
        const assertStartAligned = () =>
          getExpandableRowCell().should(($cell) => {
            const cell = $cell[0];
            const doc = cell.ownerDocument;
            const wrapper = doc.querySelector(
              '.euiDataGridRowCell__actionsWrapper--below'
            )!;
            const actions = wrapper.querySelector(
              '.euiDataGridRowCell__actions'
            )!;
            const cellRect = cell.getBoundingClientRect();
            const actionsRect = actions.getBoundingClientRect();

            expect(doc.defaultView!.getComputedStyle(cell).direction).to.eq(
              cellDirection
            );
            expect(actionsRect.top).to.be.closeTo(cellRect.bottom, 2);
            if (cellDirection === 'rtl') {
              expect(actionsRect.right).to.be.closeTo(cellRect.right, 2);
            } else {
              expect(actionsRect.left).to.be.closeTo(cellRect.left, 2);
            }
            // The fixed wrapper should not stretch across the viewport
            expect(wrapper.getBoundingClientRect().width).to.be.lessThan(
              cellRect.width
            );
          });

        const grid = (
          <div dir="rtl">
            <EuiDataGrid
              {...baseProps}
              virtualizationOptions={virtualizationOptions}
            />
          </div>
        );

        cy.viewport(500, 500);
        cy.realMount(grid);
        cy.repeatRealPress('Tab', 4);
        cy.realPress('ArrowDown');
        cy.wait(ANIMATION.DURATION + ANIMATION.BUFFER);
        getExpandableRowCell().should('be.focused');
        assertStartAligned();

        cy.realMount(grid);
        getExpandableRowCell().realHover();
        cy.wait(ANIMATION.DELAY + ANIMATION.DURATION + ANIMATION.BUFFER);
        getActions().should('be.visible');
        assertStartAligned();
      });
    });
  });
});
