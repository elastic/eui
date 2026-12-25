/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React from 'react';
import { act } from '@testing-library/react';
import { render } from '../../../../test/rtl';

import { EuiDataGridColumnCellAction } from '../../data_grid_types';
import {
  EuiDataGridCellActions,
  EuiDataGridCellPopoverActions,
} from './data_grid_cell_actions';

const MockAction: EuiDataGridColumnCellAction = ({ Component }) => (
  <Component iconType="star" data-test-subj="mockCellAction" />
);

describe('EuiDataGridCellActions', () => {
  const requiredProps = {
    onExpandClick: jest.fn(),
    popoverAnchorRef: () => {},
    rowIndex: 0,
    colIndex: 0,
    cellHeightType: 'default',
  };

  it('renders an expand button', () => {
    const { getByTestSubject } = render(
      <EuiDataGridCellActions {...requiredProps} />
    );

    expect(getByTestSubject('euiDataGridCellExpandButton'))
      .toMatchInlineSnapshot(`
      <button
        aria-hidden="true"
        class="euiButtonIcon euiDataGridRowCell__actionButtonIcon euiDataGridRowCell__expandCell emotion-euiButtonIcon-xs-empty-text-euiDataGridRowCell__actionButtonIcon"
        data-test-subj="euiDataGridCellExpandButton"
        tabindex="-1"
        type="button"
      >
        <span
          aria-hidden="true"
          class="euiButtonIcon__icon"
          color="inherit"
          data-euiicon-type="maximize"
        />
      </button>
    `);
  });

  it('renders cell actions as `EuiButtonIcon`s', () => {
    const { getByTestSubject } = render(
      <EuiDataGridCellActions
        {...requiredProps}
        column={{ id: 'someId', cellActions: [MockAction] }}
      />
    );

    expect(getByTestSubject('mockCellAction')).toMatchInlineSnapshot(`
      <button
        aria-hidden="true"
        class="euiButtonIcon euiDataGridRowCell__actionButtonIcon emotion-euiButtonIcon-xs-empty-text-euiDataGridRowCell__actionButtonIcon"
        data-test-subj="mockCellAction"
        tabindex="-1"
        type="button"
      >
        <span
          aria-hidden="true"
          class="euiButtonIcon__icon"
          color="inherit"
          data-euiicon-type="star"
        />
      </button>
    `);
  });

  it('renders both cell actions and expand button', () => {
    const { getByTestSubject } = render(
      <EuiDataGridCellActions
        {...requiredProps}
        column={{ id: 'someId', cellActions: [MockAction] }}
      />
    );

    expect(getByTestSubject('euiDataGridCellExpandButton')).toBeInTheDocument();
    expect(getByTestSubject('mockCellAction')).toBeInTheDocument();
  });

  describe('visible cell actions limit', () => {
    it('by default, does not render more than the first two primary cell actions', () => {
      const { getAllByTestSubject } = render(
        <EuiDataGridCellActions
          {...requiredProps}
          column={{
            id: 'someId',
            cellActions: [MockAction, MockAction, MockAction],
          }}
        />
      );

      expect(getAllByTestSubject('mockCellAction')).toHaveLength(2);
    });

    it('allows configuring the default number of visible cell actions', () => {
      const { getAllByTestSubject } = render(
        <EuiDataGridCellActions
          {...requiredProps}
          column={{
            id: 'someId',
            cellActions: [MockAction, MockAction, MockAction, MockAction],
            visibleCellActions: 3,
          }}
        />
      );

      expect(getAllByTestSubject('mockCellAction')).toHaveLength(3);
    });
  });

  describe('portaled below placement', () => {
    it('portals actions below the cell, tracks scroll visibility, and cleans up listeners on unmount', () => {
      jest.useFakeTimers();
      const addSpy = jest.spyOn(window, 'addEventListener');
      const removeSpy = jest.spyOn(window, 'removeEventListener');

      const gridEl = document.createElement('div');
      gridEl.className = 'euiDataGrid';
      const headerEl = document.createElement('div');
      headerEl.className = 'euiDataGridHeader';
      const contentEl = document.createElement('div');
      contentEl.className = 'euiDataGrid__content';
      const rowEl = document.createElement('div');
      rowEl.className = 'euiDataGridRow euiDataGridRow--marked';
      const cellEl = document.createElement('div');
      cellEl.className = 'euiDataGridRowCell';

      rowEl.appendChild(cellEl);
      contentEl.appendChild(rowEl);
      gridEl.appendChild(headerEl);
      gridEl.appendChild(contentEl);
      document.body.appendChild(gridEl);

      jest.spyOn(headerEl, 'getBoundingClientRect').mockReturnValue({
        top: 0,
        bottom: 37,
        left: 0,
        right: 300,
        width: 300,
        height: 37,
        x: 0,
        y: 0,
        toJSON: () => {},
      });
      jest.spyOn(contentEl, 'getBoundingClientRect').mockReturnValue({
        top: 0,
        bottom: 73,
        left: 0,
        right: 300,
        width: 300,
        height: 73,
        x: 0,
        y: 0,
        toJSON: () => {},
      });
      const cellRectSpy = jest
        .spyOn(cellEl, 'getBoundingClientRect')
        .mockReturnValue({
          top: 37,
          bottom: 73,
          left: 24,
          right: 149,
          width: 125,
          height: 36,
          x: 24,
          y: 37,
          toJSON: () => {},
        });

      const { unmount } = render(
        <EuiDataGridCellActions
          {...requiredProps}
          placement="below"
          cellEl={cellEl}
          isFocused
        />
      );

      const portalWrapper = gridEl.nextElementSibling?.querySelector(
        '.euiDataGridRowCell__actionsWrapper'
      ) as HTMLElement | null;
      expect(portalWrapper).toBeInTheDocument();
      expect(portalWrapper).toHaveClass(
        'euiDataGridRowCell__actionsWrapper--below'
      );
      expect(portalWrapper?.style.top).toBe('73px');
      expect(portalWrapper?.style.left).toBe('24px');
      expect(portalWrapper?.style.visibility).toBe('visible');
      expect(portalWrapper?.style.pointerEvents).toBe('');

      const actionsEl = portalWrapper?.querySelector(
        '.euiDataGridRowCell__actions'
      );
      expect(actionsEl).toHaveClass('euiDataGridRowCell__actions--below');
      expect(actionsEl).toHaveClass('euiDataGridRowCell__actions--marked');

      // Simulate scrolling the first row completely under the sticky header
      cellRectSpy.mockReturnValue({
        top: 0,
        bottom: 36,
        left: 24,
        right: 149,
        width: 125,
        height: 36,
        x: 24,
        y: 0,
        toJSON: () => {},
      });
      act(() => {
        window.dispatchEvent(new Event('scroll'));
        jest.runOnlyPendingTimers();
      });
      expect(portalWrapper?.style.visibility).toBe('hidden');
      expect(portalWrapper?.style.pointerEvents).toBe('none');

      // Restore visibility after scrolling back into view
      cellRectSpy.mockReturnValue({
        top: 37,
        bottom: 73,
        left: 40,
        right: 165,
        width: 125,
        height: 36,
        x: 40,
        y: 37,
        toJSON: () => {},
      });
      act(() => {
        window.dispatchEvent(new Event('scroll'));
        jest.runOnlyPendingTimers();
      });
      expect(portalWrapper?.style.visibility).toBe('visible');
      expect(portalWrapper?.style.pointerEvents).toBe('');
      expect(portalWrapper?.style.top).toBe('73px');
      expect(portalWrapper?.style.left).toBe('40px');

      const scrollCall = addSpy.mock.calls.find(([evt]) => evt === 'scroll');
      expect(scrollCall).toBeDefined();

      unmount();
      expect(removeSpy).toHaveBeenCalledWith(
        'scroll',
        scrollCall![1],
        expect.objectContaining({ capture: true })
      );
      gridEl.remove();
      addSpy.mockRestore();
      removeSpy.mockRestore();
      jest.useRealTimers();
    });

    it('applies hoverZone and hoverColor classes when hovered without focus', () => {
      const cellEl = document.createElement('div');
      document.body.appendChild(cellEl);
      jest.spyOn(cellEl, 'getBoundingClientRect').mockReturnValue({
        top: 40,
        bottom: 76,
        left: 10,
        right: 135,
        width: 125,
        height: 36,
        x: 10,
        y: 40,
        toJSON: () => {},
      });

      render(
        <EuiDataGridCellActions
          {...requiredProps}
          placement="below"
          cellEl={cellEl}
          isHovered
          isFocused={false}
        />
      );

      const wrapper = document.querySelector(
        '.euiDataGridRowCell__actionsWrapper--below'
      ) as HTMLElement;
      const actions = wrapper.querySelector('.euiDataGridRowCell__actions');
      expect(wrapper).toHaveClass(
        'euiDataGridRowCell__actionsWrapper--hoverZone'
      );
      expect(wrapper.style.minWidth).toBe('63px');
      expect(actions).toHaveClass('euiDataGridRowCell__actions--hoverColor');
      cellEl.remove();
    });
  });
});

describe('EuiDataGridCellPopoverActions', () => {
  it('renders column cell actions as `EuiButtonEmpty`s', () => {
    const { getByTestSubject } = render(
      <EuiDataGridCellPopoverActions
        colIndex={0}
        rowIndex={0}
        column={{ id: 'someId', cellActions: [MockAction] }}
      />
    );

    expect(getByTestSubject('mockCellAction')).toMatchInlineSnapshot(`
      <button
        class="euiButtonEmpty emotion-euiButtonDisplay-euiButtonEmpty-s-empty-primary"
        data-test-subj="mockCellAction"
        type="button"
      >
        <span
          class="euiButtonEmpty__content emotion-euiButtonDisplayContent"
        >
          <span
            aria-hidden="true"
            color="inherit"
            data-euiicon-type="star"
          />
          <span
            class="eui-textTruncate euiButtonEmpty__text css-1ryezsz-s"
          />
        </span>
      </button>
    `);
  });

  it('renders primary actions in their own footer, and all remaining secondary actions in a column footer', () => {
    const { container } = render(
      <EuiDataGridCellPopoverActions
        colIndex={0}
        rowIndex={0}
        column={{
          id: 'someId',
          cellActions: [MockAction, MockAction, MockAction],
        }}
      />
    );

    expect(container.querySelectorAll('.euiPopoverFooter')).toHaveLength(2);
  });

  it('uses visibleCellActions to configure the number of primary vs. secondary actions', () => {
    const { container } = render(
      <EuiDataGridCellPopoverActions
        colIndex={0}
        rowIndex={0}
        column={{
          id: 'someId',
          cellActions: [MockAction, MockAction, MockAction, MockAction],
          visibleCellActions: 3,
        }}
      />
    );

    const footers = container.querySelectorAll('.euiPopoverFooter');
    expect(footers[0].querySelectorAll('button')).toHaveLength(3);
    expect(footers[1].querySelectorAll('button')).toHaveLength(1);
  });

  it('does not render anything if the column has no cell actions', () => {
    const { container } = render(
      <EuiDataGridCellPopoverActions
        colIndex={0}
        rowIndex={0}
        column={{ id: 'noActions' }}
      />
    );

    expect(container).toBeEmptyDOMElement();
  });
});
