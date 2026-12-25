/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

/// <reference types="cypress" />
/// <reference types="cypress-real-events" />
/// <reference types="../../../../cypress/support" />

import React, { createRef } from 'react';
import { EuiDataGrid, EuiDataGridProps } from '../';
import { EuiDataGridRefProps } from '../data_grid_types';

const baseProps: EuiDataGridProps = {
  'aria-label': 'useScroll test',
  height: 300,
  width: 300,
  columns: [
    { id: 'A' },
    { id: 'B' },
    { id: 'C' },
    { id: 'D' },
    { id: 'E' },
    { id: 'F' },
  ],
  rowCount: 15,
  renderCellValue: ({ rowIndex, columnId }) => `${columnId}, ${rowIndex}`,
  renderFooterCellValue: ({ columnId }) => `${columnId}, footer`,
  columnVisibility: {
    visibleColumns: ['A', 'B', 'C', 'D', 'E', 'F'],
    setVisibleColumns: () => {},
  },
};

describe('useScroll', () => {
  describe('cell focus', () => {
    it('fully scrolls cells into view (accounting for sticky headers, rows, and scrollbars)', () => {
      cy.realMount(<EuiDataGrid {...baseProps} />);
      cy.repeatRealPress('Tab', 4);
      cy.realPress('ArrowDown');

      cy.realPress('End');
      cy.focused()
        .should('have.attr', 'data-gridcell-column-index', '5')
        .should('have.attr', 'data-gridcell-visible-row-index', '0');

      cy.realPress(['Control', 'End']);
      cy.focused()
        .should('have.attr', 'data-gridcell-column-index', '5')
        .should('have.attr', 'data-gridcell-visible-row-index', '14');

      cy.realPress('Home');
      cy.focused()
        .should('have.attr', 'data-gridcell-column-index', '0')
        .should('have.attr', 'data-gridcell-visible-row-index', '14');

      cy.realPress(['Control', 'Home']);
      cy.focused()
        .should('have.attr', 'data-gridcell-column-index', '0')
        .should('have.attr', 'data-gridcell-visible-row-index', '0');
    });

    it('fully scrolls far away cells into view in large grids', () => {
      cy.realMount(
        <EuiDataGrid
          {...baseProps}
          rowCount={1000}
          renderFooterCellValue={undefined}
        />
      );
      cy.repeatRealPress('Tab', 4);
      cy.realPress('ArrowDown');

      cy.realPress(['Control', 'End']);
      cy.focused()
        .should('have.attr', 'data-gridcell-visible-row-index', '999')
        .then(([cell]) => {
          const grid = cell.closest('.euiDataGrid__virtualized')!;
          const visibleBottom =
            grid.getBoundingClientRect().top + grid.clientHeight;
          expect(cell.getBoundingClientRect().bottom).to.be.at.most(
            visibleBottom
          );
        });
    });

    it('handles setFocusedCell being called manually on cells out of view', () => {
      const ref = createRef<EuiDataGridRefProps>();
      cy.realMount(<EuiDataGrid {...baseProps} ref={ref} />);

      // Wait for the grid to finish rendering and pass back the ref
      cy.get('[data-test-subj="euiDataGridBody"]').then(() => {
        ref.current!.setFocusedCell({ rowIndex: 14, colIndex: 5 });
        cy.focused()
          .should('have.attr', 'data-gridcell-visible-row-index', '14')
          .should('have.attr', 'data-gridcell-column-index', '5');
      });
    });
  });

  describe('cell popover', () => {
    it('handles openCellPopover being called manually on cells out of view', () => {
      const ref = createRef<EuiDataGridRefProps>();
      cy.realMount(<EuiDataGrid {...baseProps} ref={ref} />);

      // Wait for the grid to finish rendering and pass back the ref
      cy.get('[data-test-subj="euiDataGridBody"]').then(() => {
        ref.current!.openCellPopover({ rowIndex: 14, colIndex: 5 });
        cy.focused().should(
          'have.attr',
          'data-test-subj',
          'euiDataGridExpansionPopover'
        );
      });
    });
  });
});

describe('pointer interactions', () => {
  // we want a cell to be partially visible, near the bottom edge of the grid
  // row 6 should be cut off given this arbitrary 320px height
  const props = { ...baseProps, height: 320 };
  // target the partially visible cell at the bottom, at row 6
  const cellSelector =
    '[data-gridcell-column-index="0"][data-gridcell-row-index="6"]';

  // so that selecting text without scrolling getting in the way is possible
  it('scrolls cell into view only on pointerup, not on pointerdown', () => {
    cy.realMount(<EuiDataGrid {...props} />);

    // verify initial scroll position is 0
    cy.get('.euiDataGrid__virtualized')
      .as('body')
      .should(($body) => {
        expect($body[0].scrollTop).to.equal(0);
      });

    // pointerdown (for real)
    cy.get(cellSelector).as('cell').realMouseDown({ scrollBehavior: false });

    // scroll should NOT have happened yet
    cy.get('@body').should(($body) => {
      expect($body[0].scrollTop).to.equal(0);
    });

    cy.get('@cell').realMouseUp();

    // scroll should have happened after pointerup
    cy.get('@body').should(($body) => {
      expect($body[0].scrollTop).to.be.greaterThan(200);
    });
  });

  it('scrolls cell into view only on pointerup, not on pointerdown, long press', () => {
    cy.realMount(<EuiDataGrid {...props} />);

    cy.get('.euiDataGrid__virtualized')
      .as('body')
      .should(($body) => {
        expect($body[0].scrollTop).to.equal(0);
      });

    cy.get(cellSelector).as('cell').realMouseDown({ scrollBehavior: false });

    // long press
    cy.wait(200);

    // scroll should NOT have happened yet
    cy.get('@body').should(($body) => {
      expect($body[0].scrollTop).to.equal(0);
    });

    cy.get('@cell').realMouseUp();

    // scroll should have happened after pointerup
    cy.get('@body').should(($body) => {
      expect($body[0].scrollTop).to.be.greaterThan(200);
    });
  });
});
