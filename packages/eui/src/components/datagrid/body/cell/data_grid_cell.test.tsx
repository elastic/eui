/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { useEffect } from 'react';
import { act, fireEvent } from '@testing-library/react';
import { render } from '../../../../test/rtl';
import { RowHeightUtils } from '../../utils/__mocks__/row_heights';
import { mockFocusContext } from '../../utils/__mocks__/focus_context';
import { DataGridFocusContext } from '../../utils/focus';
import type {
  DataGridFocusContextShape,
  EuiDataGridCellProps,
  EuiDataGridCellValueElementProps,
  EuiDataGridProps,
} from '../../data_grid_types';

import { EuiDataGridCell, areCellPropsEqual } from './data_grid_cell';

describe('EuiDataGridCell', () => {
  const mockRowHeightUtils = new RowHeightUtils();

  const mockPopoverContext = {
    popoverIsOpen: false,
    cellLocation: { rowIndex: 0, colIndex: 0 },
    closeCellPopover: jest.fn(),
    openCellPopover: jest.fn(),
    setPopoverAnchor: jest.fn(),
    setPopoverAnchorPosition: jest.fn(),
    setPopoverContent: jest.fn(),
    setCellPopoverProps: () => {},
  };
  const requiredProps = {
    rowIndex: 0,
    visibleRowIndex: 0,
    colIndex: 0,
    columnId: 'someColumn',
    interactiveCellId: 'someId',
    isExpandable: true,
    renderCellValue: () => (
      <div>
        <button data-datagrid-interactable="true">hello</button>
        <button data-datagrid-interactable="true">world</button>
      </div>
    ),
    popoverContext: mockPopoverContext,
    rowHeightUtils: mockRowHeightUtils,
    gridStyles: {},
  };

  const renderCell = (
    initialProps: Partial<EuiDataGridCellProps> = {},
    focusContext?: DataGridFocusContextShape
  ) => {
    let props = { ...requiredProps, ...initialProps };
    const ui = () => {
      const cell = <EuiDataGridCell {...props} />;
      return focusContext ? (
        <DataGridFocusContext.Provider value={focusContext}>
          {cell}
        </DataGridFocusContext.Provider>
      ) : (
        cell
      );
    };
    const result = render(ui());
    const setProps = (nextProps: Record<string, any>) => {
      props = { ...props, ...nextProps };
      result.rerender(ui());
    };
    return { ...result, setProps };
  };

  beforeEach(() => jest.clearAllMocks());

  it('renders', () => {
    const { container } = render(<EuiDataGridCell {...requiredProps} />);
    expect(container.firstChild).toMatchSnapshot();
  });

  it("renders the cell's `aria-rowindex` correctly when paginated on a different page", () => {
    const { getByTestSubject } = render(
      <EuiDataGridCell
        {...requiredProps}
        pagination={{
          pageIndex: 3,
          pageSize: 20,
          pageSizeOptions: [20],
          onChangePage: () => {},
          onChangeItemsPerPage: () => {},
        }}
      />
    );

    expect(getByTestSubject('dataGridRowCell')).toHaveAttribute(
      'aria-rowindex',
      '61'
    );
  });

  it('renders cell actions', () => {
    const { getByTestSubject, getAllByTestSubject, setProps } = renderCell({
      isExpandable: false,
      column: {
        id: 'someColumn',
        cellActions: [() => <button />],
      },
    });
    fireEvent.mouseEnter(getByTestSubject('dataGridRowCell'));

    expect(getAllByTestSubject('euiDataGridCellExpandButton')).toHaveLength(1);

    // Should handle opening the popover
    fireEvent.click(getByTestSubject('euiDataGridCellExpandButton'));
    expect(mockPopoverContext.openCellPopover).toHaveBeenCalled();

    // Should handle closing the popover
    setProps({
      isExpandable: true,
      popoverContext: { ...mockPopoverContext, popoverIsOpen: true },
    });
    fireEvent.click(getByTestSubject('euiDataGridCellExpandButton'));
    expect(mockPopoverContext.closeCellPopover).toHaveBeenCalledTimes(1);
  });

  describe('setCellProps', () => {
    it('correctly merges props that also have EUI values', () => {
      const RenderCellValue: EuiDataGridProps['renderCellValue'] = ({
        setCellProps,
      }) => {
        useEffect(() => {
          setCellProps({
            style: { backgroundColor: 'black' },
            css: { color: 'white' },
            'data-test-subj': 'test',
            className: 'helloWorld',
          });
        }, [setCellProps]);
        return 'cell render';
      };

      const { getByTestSubject } = render(
        <EuiDataGridCell {...requiredProps} renderCellValue={RenderCellValue} />
      );

      const cell = getByTestSubject('dataGridRowCell test'); // should have merged `data-test-subj` correctly
      expect(cell).toHaveClass('euiDataGridRowCell helloWorld'); // should have merged `className` correctly
      expect(cell).toHaveStyle('background-color: rgb(0, 0, 0)'); // should have merged `style` correctly
      expect(cell).toHaveStyle('color: rgb(255, 255, 255)'); // should have applied consumer `css`
      expect(cell.className).toMatch(/css-[\w\d]+-euiDataGridRowCell/); // should not have overridden EUI `css`
    });

    it('does not allow overriding certain EUI props/values', () => {
      const RenderCellValue: EuiDataGridProps['renderCellValue'] = ({
        setCellProps,
      }) => {
        useEffect(() => {
          setCellProps({
            // @ts-expect-error - deliberately passing omitted props
            role: 'ignored',
            tabIndex: 2,
            'aria-rowindex': 99,
            'data-gridcell-visible-row-index': -200,
          });
        }, [setCellProps]);
        return 'cell render';
      };

      const { container } = render(
        <EuiDataGridCell {...requiredProps} renderCellValue={RenderCellValue} />
      );

      const cell = container.firstElementChild;
      expect(cell).toHaveAttribute('role', 'gridcell');
      expect(cell).toHaveAttribute('tabIndex', '-1');
      expect(cell).toHaveAttribute('aria-rowindex', '1');
      expect(cell).toHaveAttribute('data-gridcell-visible-row-index', '0');
    });
  });

  describe('memoization', () => {
    describe('areCellPropsEqual', () => {
      const baseProps = requiredProps as EuiDataGridCellProps;

      describe('returns false when props change:', () => {
        const changedProps: Array<[string, Partial<EuiDataGridCellProps>]> = [
          ['rowIndex', { rowIndex: 1 }],
          ['visibleRowIndex', { visibleRowIndex: 1 }],
          ['colIndex', { colIndex: 1 }],
          ['columnId', { columnId: 'test' }],
          ['columnType', { columnType: 'string' }],
          ['width', { width: 30 }],
          [
            'rowHeightsOptions',
            { rowHeightsOptions: { defaultHeight: 'auto' } },
          ],
          ['gridStyles.fontSize', { gridStyles: { fontSize: 's' } }],
          ['gridStyles.cellPadding', { gridStyles: { cellPadding: 'l' } }],
          ['renderCellValue', { renderCellValue: () => <div>test</div> }],
          ['renderCellPopover', { renderCellPopover: () => <div>test</div> }],
          ['interactiveCellId', { interactiveCellId: 'test' }],
          [
            'popoverContext.popoverIsOpen',
            { popoverContext: { ...mockPopoverContext, popoverIsOpen: true } },
          ],
          [
            'popoverContext.cellLocation',
            {
              popoverContext: {
                ...mockPopoverContext,
                cellLocation: { rowIndex: 5, colIndex: 5 },
              },
            },
          ],
          ['cellContext', { cellContext: { someData: true } }],
        ];

        test.each(changedProps)('%s', (_, nextProps) => {
          expect(
            areCellPropsEqual(baseProps, { ...baseProps, ...nextProps })
          ).toEqual(false);
        });

        test('style', () => {
          const withStyle = (style?: EuiDataGridCellProps['style']) => ({
            ...baseProps,
            style,
          });
          const fullStyle = { top: 0, left: 0, width: 50, height: 10 };

          expect(areCellPropsEqual(withStyle(), withStyle({}))).toEqual(false);
          expect(
            areCellPropsEqual(
              withStyle(fullStyle),
              withStyle({ ...fullStyle, top: 1 })
            )
          ).toEqual(false);
          expect(
            areCellPropsEqual(
              withStyle(fullStyle),
              withStyle({ ...fullStyle, left: 1 })
            )
          ).toEqual(false);
          expect(
            areCellPropsEqual(
              withStyle(fullStyle),
              withStyle({ ...fullStyle, width: 1 })
            )
          ).toEqual(false);
          expect(
            areCellPropsEqual(
              withStyle(fullStyle),
              withStyle({ ...fullStyle, height: 1 })
            )
          ).toEqual(false);
        });
      });

      it('returns true for prop changes not specified above', () => {
        expect(
          areCellPropsEqual(baseProps, {
            ...baseProps,
            className: 'test',
            gridStyles: { header: 'underline' },
            style: undefined,
          })
        ).toEqual(true);
        expect(
          areCellPropsEqual(
            { ...baseProps, style: { top: 0 } },
            { ...baseProps, style: { top: 0 } }
          )
        ).toEqual(true);
      });
    });

    it('does not re-render the cell for prop changes not specified in areCellPropsEqual', () => {
      const { getByTestSubject, setProps } = renderCell();

      setProps({ className: 'test' });
      expect(getByTestSubject('dataGridRowCell')).not.toHaveClass('test');
    });

    it('re-renders the cell for prop changes specified in areCellPropsEqual', () => {
      const { getByTestSubject, setProps } = renderCell();

      setProps({ className: 'test', rowIndex: 5 });
      const cell = getByTestSubject('dataGridRowCell');
      expect(cell).toHaveClass('test');
      expect(cell).toHaveAttribute('data-gridcell-row-index', '5');
    });
  });

  describe('componentDidUpdate', () => {
    describe('resets cell props when the cell is', () => {
      // Sets cell props once on mount only, so a reset is visible in the DOM
      const SetCellPropsOnMount: EuiDataGridProps['renderCellValue'] = ({
        setCellProps,
      }) => {
        useEffect(() => {
          setCellProps({ className: 'customCellProps' });
        }, []); // eslint-disable-line react-hooks/exhaustive-deps
        return 'cell render';
      };

      test('moved (columnId)', () => {
        const { getByTestSubject, setProps } = renderCell({
          renderCellValue: SetCellPropsOnMount,
        });
        expect(getByTestSubject('dataGridRowCell')).toHaveClass(
          'customCellProps'
        );

        setProps({ columnId: 'newColumnId' });
        expect(getByTestSubject('dataGridRowCell')).not.toHaveClass(
          'customCellProps'
        );
      });

      test('sorted (rowIndex)', () => {
        const { getByTestSubject, setProps } = renderCell({
          renderCellValue: SetCellPropsOnMount,
        });
        expect(getByTestSubject('dataGridRowCell')).toHaveClass(
          'customCellProps'
        );

        setProps({ rowIndex: 1 });
        expect(getByTestSubject('dataGridRowCell')).not.toHaveClass(
          'customCellProps'
        );
      });
    });

    it("handles the cell popover by forwarding the cell's DOM node and contents to the parent popover context", () => {
      const component = renderCell({
        column: { id: 'someColumn', cellActions: [() => <button />] },
      });
      expect(mockPopoverContext.setPopoverAnchor).not.toHaveBeenCalled();
      expect(mockPopoverContext.setPopoverContent).not.toHaveBeenCalled();

      component.setProps({
        popoverContext: { ...mockPopoverContext, popoverIsOpen: true },
      });
      expect(mockPopoverContext.setPopoverAnchor).toHaveBeenCalled();
      expect(mockPopoverContext.setPopoverContent).toHaveBeenCalled();

      // Examine popover content which should contain popoverContent, renderCellValue, and cellActions
      const { container } = render(
        <>{mockPopoverContext.setPopoverContent.mock.calls[0][0]}</>
      );
      expect(container).toMatchSnapshot();
    });

    describe('rowHeightsOptions.scrollAnchorRow', () => {
      let component: ReturnType<typeof renderCell>;

      beforeEach(() => {
        component = renderCell({
          rowHeightsOptions: {
            defaultHeight: 'auto',
            scrollAnchorRow: 'start',
          },
          style: { top: '30px' },
        });
      });

      it('compensates for layout shifts', () => {
        component.setProps({ style: { top: '60px' } });
        expect(
          mockRowHeightUtils.compensateForLayoutShift
        ).toHaveBeenCalledWith(0, 30, 'start');
      });

      describe('does not compensate for layout shifts when', () => {
        afterEach(() => {
          expect(
            mockRowHeightUtils.compensateForLayoutShift
          ).not.toHaveBeenCalled();
        });

        test('the rowIndex is changing', () => {
          component.setProps({ style: '60px', rowIndex: 3 });
        });

        test('the columnId is changing', () => {
          component.setProps({ style: '60px', columnId: 'someOtherColumn' });
        });

        test('scrollAnchorRow is undefined', () => {
          component.setProps({ rowHeightsOptions: { defaultHeight: 20 } });
        });

        test('the cell is not the first cell in the row', () => {
          component.setProps({ colIndex: 1 });
        });

        test('the cell top position is not changing', () => {
          component.setProps({ style: { top: '30px' } });
        });
      });
    });
  });

  describe('componentDidMount', () => {
    it('creates an onFocusUpdate subscription', () => {
      renderCell({}, mockFocusContext);

      expect(mockFocusContext.onFocusUpdate).toHaveBeenCalled();
    });

    it('mounts the cell with focus state if the current cell should be focused', () => {
      const focusSpy = jest.spyOn(HTMLElement.prototype, 'focus');
      const { getByTestSubject } = renderCell(
        { colIndex: 3, visibleRowIndex: 3 },
        { ...mockFocusContext, focusedCell: [3, 3] }
      );

      expect(getByTestSubject('dataGridRowCell')).toHaveAttribute(
        'tabIndex',
        '0'
      );
      expect(focusSpy).toHaveBeenCalledWith({ preventScroll: true });
      expect(mockFocusContext.setIsFocusedCellInView).toHaveBeenCalledWith(
        true
      );
      focusSpy.mockRestore();
    });

    it('handles the cell popover if the current cell should have an open popover', () => {
      renderCell({
        popoverContext: { ...mockPopoverContext, popoverIsOpen: true },
      });

      expect(mockPopoverContext.setPopoverAnchor).toHaveBeenCalled();
      expect(mockPopoverContext.setPopoverContent).toHaveBeenCalled();
    });
  });

  describe('componentWillUnmount', () => {
    it('unsubscribes from the onFocusUpdate subscription', () => {
      const unsubscribeCellMock = jest.fn();
      mockFocusContext.onFocusUpdate.mockReturnValueOnce(unsubscribeCellMock);

      const { unmount } = renderCell({}, mockFocusContext);
      unmount();

      expect(unsubscribeCellMock).toHaveBeenCalled();
    });

    it('sets isFocusedCellInView to false if the current cell is focused and unmounting due to being scrolled out of view', () => {
      const { unmount } = renderCell(
        { colIndex: 3, visibleRowIndex: 3 },
        { ...mockFocusContext, focusedCell: [3, 3] }
      );
      unmount();

      expect(mockFocusContext.setIsFocusedCellInView).toHaveBeenCalledWith(
        false
      );
    });

    it('closes the popover if open and the user scrolls out of view', () => {
      const { unmount } = renderCell({
        popoverContext: {
          ...mockPopoverContext,
          popoverIsOpen: true,
        },
      });
      unmount();

      expect(mockPopoverContext.closeCellPopover).toHaveBeenCalled();
    });
  });

  describe('focus state', () => {
    it("is focusable when the current focusedCell[x,y] matches the cell's colIndex and visibleRowIndex", () => {
      const { getByTestSubject } = renderCell(
        { colIndex: 5, visibleRowIndex: 10 },
        { ...mockFocusContext, focusedCell: [5, 10] }
      );

      expect(getByTestSubject('dataGridRowCell')).toHaveAttribute(
        'tabIndex',
        '0'
      );
    });

    it("is not focusable when the current focusedCell[x,y] does not match the cell's colIndex and visibleRowIndex", () => {
      const { getByTestSubject } = renderCell(
        { colIndex: 3, visibleRowIndex: 4 },
        { ...mockFocusContext, focusedCell: [1, 2] }
      );

      expect(getByTestSubject('dataGridRowCell')).toHaveAttribute(
        'tabIndex',
        '-1'
      );
    });

    it('updates focus state when notified by the focus context', () => {
      const focusSpy = jest.spyOn(HTMLElement.prototype, 'focus');
      const { getByTestSubject } = renderCell({}, mockFocusContext);
      const [, onFocusUpdate] = mockFocusContext.onFocusUpdate.mock.lastCall;

      act(() => onFocusUpdate(true));
      expect(getByTestSubject('dataGridRowCell')).toHaveAttribute(
        'tabIndex',
        '0'
      );
      expect(focusSpy).toHaveBeenCalledWith({ preventScroll: false });

      act(() => onFocusUpdate(false));
      expect(getByTestSubject('dataGridRowCell')).toHaveAttribute(
        'tabIndex',
        '-1'
      );
      focusSpy.mockRestore();
    });

    it('re-focuses the cell when unfocused and focused again in the same batch', () => {
      const focusSpy = jest.spyOn(HTMLElement.prototype, 'focus');
      renderCell({}, mockFocusContext);
      const [, onFocusUpdate] = mockFocusContext.onFocusUpdate.mock.lastCall;

      act(() => onFocusUpdate(true));
      (document.activeElement as HTMLElement)?.blur();
      focusSpy.mockClear();

      act(() => {
        onFocusUpdate(false);
        onFocusUpdate(true);
      });
      expect(focusSpy).toHaveBeenCalledTimes(1);
      focusSpy.mockRestore();
    });
  });

  describe('popover open state', () => {
    const props = {
      ...requiredProps,
      popoverContext: {
        ...mockPopoverContext,
        popoverIsOpen: true,
        cellLocation: { colIndex: 1, rowIndex: 2 },
      },
      colIndex: 1,
      visibleRowIndex: 2,
      isExpandable: true,
    };

    it('is open if the cell is expandable, the popover is open, and the cell location matches', () => {
      const { getByTestSubject } = renderCell(props);

      expect(getByTestSubject('dataGridRowCell')).toHaveClass(
        'euiDataGridRowCell--open'
      );
    });

    it('is closed if popoverContext.popoverIsOpen is false', () => {
      const { getByTestSubject } = renderCell({
        ...props,
        popoverContext: { ...props.popoverContext, popoverIsOpen: false },
      });
      expect(getByTestSubject('dataGridRowCell')).not.toHaveClass(
        'euiDataGridRowCell--open'
      );
    });

    it("is closed if popoverContext.cellLocation does not match the cell's colIndex and visibleRowIndex", () => {
      const { getByTestSubject } = renderCell({
        ...props,
        colIndex: 3,
        visibleRowIndex: 4,
      });
      expect(getByTestSubject('dataGridRowCell')).not.toHaveClass(
        'euiDataGridRowCell--open'
      );
    });

    it('is closed if the cell is not expandable', () => {
      const { getByTestSubject } = renderCell({
        ...props,
        isExpandable: false,
      });
      expect(getByTestSubject('dataGridRowCell')).not.toHaveClass(
        'euiDataGridRowCell--open'
      );
    });
  });

  describe('isExpandable', () => {
    it('always returns true if column.cellActions exists', () => {
      const renderCellValue = jest.fn<null, [EuiDataGridCellValueElementProps]>(
        () => null
      );
      renderCell({
        renderCellValue,
        column: { id: 'someId', cellActions: [() => <button />] },
        isExpandable: false,
      });

      expect(renderCellValue.mock.lastCall?.[0]).toMatchObject({
        isExpandable: true,
      });
    });

    it('falls back to props.isExpandable which is derived from the column config', () => {
      const renderCellValue = jest.fn<null, [EuiDataGridCellValueElementProps]>(
        () => null
      );
      renderCell({ renderCellValue, isExpandable: true });

      expect(renderCellValue.mock.lastCall?.[0]).toMatchObject({
        isExpandable: true,
      });
    });

    it('allows overriding column.isExpandable with setCellProps({ isExpandable })', () => {
      const RenderCellValue = jest.fn(
        ({ setCellProps }: EuiDataGridCellValueElementProps) => {
          useEffect(() => {
            setCellProps({ isExpandable: false });
          }, [setCellProps]);
          return 'cell render';
        }
      );
      renderCell({ isExpandable: true, renderCellValue: RenderCellValue });

      expect(RenderCellValue.mock.lastCall?.[0]).toMatchObject({
        isExpandable: false,
      });
    });
  });

  // TODO: Test ResizeObserver logic in Cypress alongside Jest
  describe('row height logic & resize observers', () => {
    describe('recalculateAutoHeight', () => {
      afterEach(() => {
        (mockRowHeightUtils.isAutoHeight as jest.Mock).mockRestore();
      });

      const triggerUpdate = (component: ReturnType<typeof renderCell>) =>
        component.setProps({ rowIndex: 2 });

      it('sets the row height cache with cell heights on update', () => {
        (mockRowHeightUtils.isAutoHeight as jest.Mock).mockReturnValue(true);

        const component = renderCell({
          rowHeightsOptions: { defaultHeight: 'auto' },
        });

        triggerUpdate(component);
        expect(mockRowHeightUtils.setRowHeight).toHaveBeenCalled();
      });

      it('does not update the cache if cell height is not auto', () => {
        (mockRowHeightUtils.isAutoHeight as jest.Mock).mockReturnValue(false);

        const component = renderCell({
          rowHeightsOptions: { defaultHeight: 34 },
        });

        triggerUpdate(component);
        expect(mockRowHeightUtils.setRowHeight).not.toHaveBeenCalled();
      });
    });

    describe('recalculateLineHeight', () => {
      const setRowHeight = jest.fn();

      // `gridStyles.fontSize` is one of the props that triggers a line height recalculation
      const callMethod = (component: ReturnType<typeof renderCell>) =>
        component.setProps({ gridStyles: { fontSize: 'l' } });

      describe('default height', () => {
        it('observes the first cell for size changes and calls this.props.setRowHeight on change', () => {
          const component = renderCell({
            rowHeightsOptions: { defaultHeight: { lineCount: 3 } },
            setRowHeight,
          });

          callMethod(component);
          expect(
            mockRowHeightUtils.calculateHeightForLineCount
          ).toHaveBeenCalledWith(expect.any(HTMLElement), 3);
          expect(setRowHeight).toHaveBeenCalled();
        });
      });

      describe('row height overrides', () => {
        it('uses the rowHeightUtils.setRowHeight cache instead of this.props.setRowHeight', () => {
          const component = renderCell({
            rowHeightsOptions: {
              defaultHeight: { lineCount: 3 },
              rowHeights: { 10: { lineCount: 10 } },
            },
            rowIndex: 10,
            setRowHeight,
          });

          callMethod(component);
          expect(
            mockRowHeightUtils.calculateHeightForLineCount
          ).toHaveBeenCalledWith(expect.any(HTMLElement), 10);
          expect(mockRowHeightUtils.setRowHeight).toHaveBeenCalled();
          expect(setRowHeight).not.toHaveBeenCalled();
        });

        it('recalculates when the override for the row changes', () => {
          const component = renderCell({ setRowHeight });

          component.setProps({
            rowHeightsOptions: {
              rowHeights: {
                0: { lineCount: 2 },
              },
            },
          });
          expect(mockRowHeightUtils.setRowHeight).toHaveBeenCalledTimes(1);

          // Handle row index changes as well
          component.setProps({
            rowHeightsOptions: {
              rowHeights: {
                0: { lineCount: 2 },
                2: { lineCount: 4 },
              },
            },
            rowIndex: 2,
          });
          expect(mockRowHeightUtils.setRowHeight).toHaveBeenCalledTimes(2);

          expect(setRowHeight).not.toHaveBeenCalled();
        });
      });

      it('recalculates when props that affect row/line height change', () => {
        const component = renderCell({
          rowHeightsOptions: { defaultHeight: { lineCount: 4 } },
          setRowHeight,
        });
        component.setProps({
          rowHeightsOptions: { defaultHeight: { lineCount: 2 } },
        });
        expect(setRowHeight).toHaveBeenCalledTimes(1);

        // Other props that can affect row heights

        const rowHeightsOptionsWithLineHeight = {
          defaultHeight: { lineCount: 2 },
          lineHeight: '3',
        };
        component.setProps({
          rowHeightsOptions: rowHeightsOptionsWithLineHeight,
        });
        expect(setRowHeight).toHaveBeenCalledTimes(2);

        component.setProps({
          rowHeightsOptions: rowHeightsOptionsWithLineHeight,
          gridStyles: { cellPadding: 'l' },
        });
        expect(setRowHeight).toHaveBeenCalledTimes(3);

        component.setProps({
          rowHeightsOptions: rowHeightsOptionsWithLineHeight,
          gridStyles: { cellPadding: 'l', fontSize: 'l' },
        });
        expect(setRowHeight).toHaveBeenCalledTimes(4);
      });

      it('calculates undefined heights as single rows with a lineCount of 1', () => {
        const component = renderCell({
          rowHeightsOptions: { defaultHeight: undefined },
          setRowHeight,
        });

        callMethod(component);
        expect(
          mockRowHeightUtils.calculateHeightForLineCount
        ).toHaveBeenCalledWith(expect.any(HTMLElement), 1);
        expect(setRowHeight).toHaveBeenCalled();
      });

      it('does nothing if cell height is not lineCount or undefined', () => {
        const component = renderCell({
          rowHeightsOptions: { defaultHeight: 34 },
          setRowHeight,
        });

        callMethod(component);
        expect(setRowHeight).not.toHaveBeenCalled();
      });

      it('does nothing if cell height is auto or autoBelowLineCount', () => {
        mockRowHeightUtils.isAutoBelowLineCount.mockReturnValue(true);

        const component = renderCell({
          rowHeightsOptions: {
            autoBelowLineCount: true,
            defaultHeight: { lineCount: 3 },
          },
          setRowHeight,
        });

        callMethod(component);
        expect(setRowHeight).not.toHaveBeenCalled();

        mockRowHeightUtils.isAutoBelowLineCount.mockRestore();
      });
    });
  });

  describe('renders certain classes/styles based on rowHeightOptions', () => {
    const props = { ...requiredProps, renderCellValue: () => null };

    test('default', () => {
      const { container } = renderCell({
        ...props,
        rowHeightsOptions: undefined,
      });

      expect(
        container.querySelector('.euiDataGridRowCell__content--defaultHeight')
      ).toBeInTheDocument();
      expect(container.querySelector('.eui-textTruncate')).toBeInTheDocument();
    });

    test('auto', () => {
      const { container } = renderCell({
        ...props,
        rowHeightsOptions: { defaultHeight: 'auto' },
      });

      expect(
        container.querySelector('.euiDataGridRowCell__content--autoHeight')
      ).toBeInTheDocument();
      expect(container.querySelector('.eui-textBreakWord')).toBeInTheDocument();
    });

    test('numerical', () => {
      const { container } = renderCell({
        ...props,
        rowHeightsOptions: { defaultHeight: { height: 3 } },
      });

      expect(
        container.querySelector('.euiDataGridRowCell__content--numericalHeight')
      ).toBeInTheDocument();
      expect(container.querySelector('.eui-textBreakWord')).toBeInTheDocument();
    });

    test('lineCount', () => {
      const { container } = renderCell({
        ...props,
        rowHeightsOptions: { defaultHeight: { lineCount: 3 } },
      });

      expect(
        container.querySelector('.euiDataGridRowCell__content--lineCountHeight')
      ).toBeInTheDocument();
      expect(container.querySelector('.eui-textBreakWord')).toBeInTheDocument();
      expect(
        container.querySelector('.euiTextBlockTruncate')
      ).toBeInTheDocument();
    });

    test('autoBelowLineCount', () => {
      mockRowHeightUtils.isAutoBelowLineCount.mockReturnValue(true);

      const { container } = renderCell({
        ...props,
        rowHeightsOptions: {
          autoBelowLineCount: true,
          defaultHeight: { lineCount: 3 },
        },
      });

      expect(
        container.querySelector(
          'div.euiDataGridRowCell__content--autoBelowLineCountHeight'
        )?.className
      ).toMatch(/autoHeight/);
      expect(container.querySelector('.eui-textBreakWord')).toBeInTheDocument();
      expect(
        container.querySelector('.euiTextBlockTruncate')
      ).toBeInTheDocument();

      mockRowHeightUtils.isAutoBelowLineCount.mockRestore();
    });
  });

  // Note: Tests for cell interactivity (focus, tabbing, etc) are in `focus_utils.spec.tsx`
});
