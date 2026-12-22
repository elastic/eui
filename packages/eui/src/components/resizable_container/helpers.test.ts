/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import { renderHook, renderHookAct } from '../../test/rtl';
import {
  pxToPercent,
  sizesOnly,
  getPanelMinSize,
  useContainerCallbacks,
} from './helpers';

import {
  EuiResizableContainerRegistry,
  EuiResizablePanelController,
} from './types';

describe('pxToPercent', () => {
  it('should convert px to percent of whole', () => {
    expect(pxToPercent(10, 100)).toEqual(10);
    expect(pxToPercent(0, 1000)).toEqual(0);
    expect(pxToPercent(135.5, 1000)).toEqual(13.55);
    expect(pxToPercent(101, 100)).toEqual(101);
    expect(pxToPercent(10, 0)).toEqual(0);
    expect(pxToPercent(10, -1)).toEqual(0);
    expect(pxToPercent(-1, 100)).toEqual(0);
  });
});

describe('sizesOnly', () => {
  it('reduce to sizes values only', () => {
    const panels = [
      { id: '1', size: 10 },
      { id: '2', size: 20 },
      { id: '3', size: 30 },
      { id: '4', size: 0 },
    ].reduce((out: EuiResizableContainerRegistry['panels'], panel) => {
      out[panel.id] = {
        getSizePx: () => 10,
        minSize: ['0px', '0px'],
        isCollapsed: false,
        prevSize: 0,
        position: 'middle',
        ...panel,
      };
      return out;
    }, {});
    expect(sizesOnly(panels)).toEqual({ '1': 10, '2': 20, '3': 30, '4': 0 });
  });
});

describe('getPanelMinSize', () => {
  it('should return the larger of the two, as a percentage of the whole', () => {
    expect(getPanelMinSize(['10px', '10%'], 100)).toEqual(10);
    expect(getPanelMinSize(['10px', '20%'], 100)).toEqual(20);
    expect(getPanelMinSize(['30px', '29%'], 100)).toEqual(30);
    expect(getPanelMinSize(['99px', '95%'], 100)).toEqual(99);
    expect(getPanelMinSize(['50px', '50%'], 150)).toEqual(50);
  });
});

describe('useContainerCallbacks', () => {
  it('moves panels by the full distance when drag moves are batched before the DOM updates', () => {
    const onPanelWidthChange = jest.fn();
    const { result } = renderHook(() =>
      useContainerCallbacks({
        initialState: {
          isDragging: false,
          dragStartPos: -1,
          prevPanelStartPx: 0,
          nextPanelStartPx: 0,
          changedPanelSizes: null,
          prevPanelId: null,
          nextPanelId: null,
          containerSize: 1000,
          isHorizontal: true,
          panels: {},
          resizers: {},
        },
        containerRef: { current: null },
        onPanelWidthChange,
      })
    );
    // `getSizePx` keeps returning the pre-drag size, like the DOM does
    // until React commits the queued moves
    const panel = (
      id: string,
      sizePx: number
    ): EuiResizablePanelController => ({
      id,
      size: sizePx / 10,
      prevSize: sizePx / 10,
      getSizePx: () => sizePx,
      minSize: ['0px', '0px'],
      isCollapsed: false,
      position: 'middle',
    });

    renderHookAct(() => {
      result.current[0].registerPanel(panel('prev', 370));
      result.current[0].registerPanel(panel('next', 630));
    });
    const ids = { prevPanelId: 'prev', nextPanelId: 'next' };
    renderHookAct(() => {
      result.current[0].dragStart({ position: 370, ...ids });
    });
    renderHookAct(() => {
      result.current[0].dragMove({ position: 380, ...ids });
      result.current[0].dragMove({ position: 390, ...ids });
      result.current[0].dragMove({ position: 400, ...ids });
    });

    expect(onPanelWidthChange).toHaveBeenLastCalledWith({ prev: 40, next: 60 });
    expect(onPanelWidthChange).toHaveBeenCalledTimes(1);

    // Past the container edge the move is ignored instead of growing `next`
    renderHookAct(() => {
      result.current[0].dragMove({ position: -200, ...ids });
    });
    expect(onPanelWidthChange).toHaveBeenCalledTimes(1);
  });
});
