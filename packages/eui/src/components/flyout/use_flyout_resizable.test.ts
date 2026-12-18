/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import type { KeyboardEvent, MouseEvent as ReactMouseEvent } from 'react';
import { waitFor } from '@testing-library/react';
import { renderHook, renderHookAct as act } from '../../test/rtl/render_hook';
import { useEuiFlyoutResizable } from './use_flyout_resizable';

describe('useEuiFlyoutResizable', () => {
  const mockProps = {
    enabled: false,
    minWidth: 200,
    maxWidth: 1000,
    onResize: jest.fn(),
    side: 'right' as const,
    size: '50vw',
    referenceWidth: 1200,
  };

  // Mock DOM element with offsetWidth
  const createMockElement = (offsetWidth = 600) =>
    ({ offsetWidth, style: { direction: 'ltr' } } as HTMLElement);

  beforeEach(() => {
    jest.clearAllMocks();

    // Mock window.innerWidth for getFlyoutMinMaxWidth calculations
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: 1200,
    });

    // Mock getComputedStyle
    jest.spyOn(window, 'getComputedStyle').mockReturnValue({
      direction: 'ltr',
    } as CSSStyleDeclaration);
  });

  it('should not measure flyout width when disabled', () => {
    const { result } = renderHook(() =>
      useEuiFlyoutResizable({
        ...mockProps,
        enabled: false,
        size: '50vw',
      })
    );

    const mockElement = createMockElement(600);

    // Set the flyout ref (this would normally trigger measurement)
    act(() => {
      result.current.setFlyoutRef(mockElement);
    });

    // Should return the original responsive size, not a measured pixel value
    expect(result.current.size).toBe('50vw');
  });

  it('should replace a named size with the measured width on mount, before any user resize', async () => {
    const { result } = renderHook(() =>
      useEuiFlyoutResizable({
        ...mockProps,
        enabled: true,
        size: 'm',
      })
    );

    expect(result.current.size).toBe('m');

    act(() => {
      result.current.setFlyoutRef(createMockElement(600));
    });

    await waitFor(() => {
      expect(result.current.size).toBe('50%');
    });
    expect(mockProps.onResize).not.toHaveBeenCalled();
  });

  it('should return original size instead of measured width when disabled', async () => {
    const { result, rerender } = renderHook(
      (props) => useEuiFlyoutResizable(props),
      {
        initialProps: {
          ...mockProps,
          enabled: true,
          size: '50vw',
        },
      }
    );

    const mockElement = createMockElement(600);

    // Set the flyout ref while enabled (this should measure the width)
    act(() => {
      result.current.setFlyoutRef(mockElement);
    });

    // Wait for the useEffect to run and measure the width
    // 600px / 1200px referenceWidth = 50%
    await waitFor(() => {
      expect(result.current.size).toBe('50%');
    });

    // Now disable resizing with a different size
    rerender({
      ...mockProps,
      enabled: false,
      size: '400px',
    });

    // Should return original size, not the previously measured width
    expect(result.current.size).toBe('400px');
  });

  it('should not update flyout width when size changes while disabled', () => {
    const { result, rerender } = renderHook(
      (props) => useEuiFlyoutResizable(props),
      {
        initialProps: {
          ...mockProps,
          enabled: false,
          size: 300,
        },
      }
    );

    const mockElement = createMockElement(600);
    act(() => {
      result.current.setFlyoutRef(mockElement);
    });

    // Should return original size
    expect(result.current.size).toBe(300);

    // Change the size while disabled
    rerender({
      ...mockProps,
      enabled: false,
      size: 500,
    });

    // Should return the new original size, not trigger any measurement
    expect(result.current.size).toBe(500);
  });

  it('should return percentage size when enabled with a numeric size', async () => {
    const { result } = renderHook(() =>
      useEuiFlyoutResizable({
        ...mockProps,
        enabled: true,
        size: 400,
      })
    );

    // The hook converts numeric sizes to percentages in a useEffect,
    // so wait for the state update to apply.
    // 400 / 1200 (referenceWidth) * 100 = 33.33...%
    await waitFor(() => {
      expect(result.current.size).toBe(`${(400 / 1200) * 100}%`);
    });
  });

  describe('resize clamping', () => {
    describe('default minimum width', () => {
      // For a flyout on the right side, the right arrow narrows it
      const pressShrinkKey = (
        result: { current: { onKeyDown: (e: KeyboardEvent) => void } },
        times: number
      ) => {
        for (let i = 0; i < times; i++) {
          act(() => {
            result.current.onKeyDown({
              key: 'ArrowRight',
              preventDefault: () => {},
            } as unknown as KeyboardEvent);
          });
        }
      };

      it('stops user resizing at 200px when `minWidth` is not set', async () => {
        const onResize = jest.fn();
        const { result } = renderHook(() =>
          useEuiFlyoutResizable({
            ...mockProps,
            enabled: true,
            minWidth: undefined,
            maxWidth: undefined,
            onResize,
            referenceWidth: 1200,
            size: 300,
          })
        );
        await waitFor(() => {
          expect(result.current.size).toBe(`${(300 / 1200) * 100}%`);
        });

        // Each step is 10px, so 30 steps reach 300 - 300 = 0 without a floor
        pressShrinkKey(result, 30);

        expect(result.current.size).toBe(`${(200 / 1200) * 100}%`);
        expect(onResize).toHaveBeenLastCalledWith(200);
      });

      it('uses an explicit `minWidth` instead of the default', async () => {
        const { result } = renderHook(() =>
          useEuiFlyoutResizable({
            ...mockProps,
            enabled: true,
            minWidth: 50,
            maxWidth: undefined,
            referenceWidth: 1200,
            size: 300,
          })
        );
        await waitFor(() => {
          expect(result.current.size).toBe(`${(300 / 1200) * 100}%`);
        });

        pressShrinkKey(result, 30);

        expect(result.current.size).toBe(`${(50 / 1200) * 100}%`);
      });

      it('does not apply the default to the width set by `size`', async () => {
        const { result } = renderHook(() =>
          useEuiFlyoutResizable({
            ...mockProps,
            enabled: true,
            minWidth: undefined,
            maxWidth: undefined,
            referenceWidth: 1200,
            size: 100,
          })
        );

        await waitFor(() => {
          expect(result.current.size).toBe(`${(100 / 1200) * 100}%`);
        });
      });
    });

    it('should clamp solo flyout at 90% of referenceWidth', async () => {
      // referenceWidth = 1200, 90% = 1080
      const { result } = renderHook(() =>
        useEuiFlyoutResizable({
          ...mockProps,
          enabled: true,
          minWidth: 0,
          maxWidth: undefined,
          referenceWidth: 1200,
          size: '50vw',
        })
      );

      // Set a flyout ref that reports a very large offsetWidth (beyond 90%)
      const mockElement = createMockElement(1100);
      act(() => {
        result.current.setFlyoutRef(mockElement);
      });

      // Should clamp to 90% of 1200 = 1080px, output as 1080/1200*100 = 90%
      await waitFor(() => {
        expect(result.current.size).toBe('90%');
      });
    });

    it('should clamp flyout with sibling at 90% of referenceWidth minus siblingWidth', async () => {
      // referenceWidth = 1200, siblingWidth = 300, max = 1200*0.9 - 300 = 780
      const { result } = renderHook(() =>
        useEuiFlyoutResizable({
          ...mockProps,
          enabled: true,
          minWidth: 0,
          maxWidth: undefined,
          referenceWidth: 1200,
          siblingFlyoutWidth: 300,
          size: '50vw',
        })
      );

      // Set a flyout ref that reports width beyond the limit
      const mockElement = createMockElement(900);
      act(() => {
        result.current.setFlyoutRef(mockElement);
      });

      // Should clamp to 780px, output as 780/1200*100 = 65%
      await waitFor(() => {
        expect(result.current.size).toBe('65%');
      });
    });

    it('should output size as percentage of referenceWidth', async () => {
      const { result } = renderHook(() =>
        useEuiFlyoutResizable({
          ...mockProps,
          enabled: true,
          minWidth: 0,
          maxWidth: undefined,
          referenceWidth: 1000,
          size: '50vw',
        })
      );

      const mockElement = createMockElement(400);
      act(() => {
        result.current.setFlyoutRef(mockElement);
      });

      // 400 / 1000 * 100 = 40%
      await waitFor(() => {
        expect(result.current.size).toBe('40%');
      });
    });

    it('should use window.innerWidth when referenceWidth is not provided', async () => {
      // window.innerWidth is mocked to 1200 in beforeEach
      const { result } = renderHook(() =>
        useEuiFlyoutResizable({
          ...mockProps,
          enabled: true,
          minWidth: 0,
          maxWidth: undefined,
          referenceWidth: undefined,
          size: '50vw',
        })
      );

      const mockElement = createMockElement(600);
      act(() => {
        result.current.setFlyoutRef(mockElement);
      });

      // 600 / 1200 (window.innerWidth) * 100 = 50%
      await waitFor(() => {
        expect(result.current.size).toBe('50%');
      });
    });
  });

  describe('constraint changes', () => {
    const props = {
      ...mockProps,
      enabled: true,
      minWidth: 0,
      maxWidth: undefined,
      referenceWidth: 1200,
      size: 800,
    };

    it('keeps the pixel width of a numeric `size` and restores it after a clamp', async () => {
      const onResize = jest.fn();
      const { result, rerender } = renderHook(useEuiFlyoutResizable, {
        initialProps: { ...props, onResize },
      });
      await waitFor(() => {
        expect(result.current.size).toBe(`${(800 / 1200) * 100}%`);
      });

      // 800 / 1600 * 100 = 50%, not scaled up to 1067px
      rerender({ ...props, onResize, referenceWidth: 1600 });
      await waitFor(() => expect(result.current.size).toBe('50%'));

      // Clamped to 90% of 600 = 540px
      rerender({ ...props, onResize, referenceWidth: 600 });
      await waitFor(() => expect(result.current.size).toBe('90%'));

      rerender({ ...props, onResize, referenceWidth: 1200 });
      await waitFor(() => {
        expect(result.current.size).toBe(`${(800 / 1200) * 100}%`);
      });

      expect(onResize).not.toHaveBeenCalled();
    });

    it('re-clamps on window resize when `referenceWidth` is not provided', async () => {
      const { result } = renderHook(useEuiFlyoutResizable, {
        initialProps: { ...props, referenceWidth: undefined },
      });
      await waitFor(() => {
        expect(result.current.size).toBe(`${(800 / 1200) * 100}%`);
      });

      // Clamped to 90% of 800 = 720px
      act(() => {
        window.innerWidth = 800;
        window.dispatchEvent(new Event('resize'));
      });
      await waitFor(() => expect(result.current.size).toBe('90%'));

      // 800 / 1600 * 100 = 50%
      act(() => {
        window.innerWidth = 1600;
        window.dispatchEvent(new Event('resize'));
      });
      await waitFor(() => expect(result.current.size).toBe('50%'));
    });

    it('restores the user-resized width after a clamp and only reports the user resize', async () => {
      const onResize = jest.fn();
      const { result, rerender } = renderHook(useEuiFlyoutResizable, {
        initialProps: { ...props, onResize },
      });
      act(() => result.current.setFlyoutRef(createMockElement(800)));
      await waitFor(() => {
        expect(result.current.size).toBe(`${(800 / 1200) * 100}%`);
      });

      // Right-side flyout: dragging 100px left grows it to 900px
      act(() => {
        result.current.onMouseDown({ clientX: 400 } as ReactMouseEvent);
        window.dispatchEvent(new MouseEvent('mousemove', { clientX: 300 }));
        window.dispatchEvent(new MouseEvent('mouseup'));
      });
      expect(onResize).toHaveBeenCalledTimes(1);
      expect(onResize).toHaveBeenCalledWith(900);

      rerender({ ...props, onResize, referenceWidth: 600 });
      await waitFor(() => expect(result.current.size).toBe('90%'));

      rerender({ ...props, onResize, referenceWidth: 1200 });
      await waitFor(() => expect(result.current.size).toBe('75%'));

      expect(onResize).toHaveBeenCalledTimes(1);
    });

    it('does not call `onResize` or lose the requested width when an interaction does not change the width', async () => {
      const onResize = jest.fn();
      const { result, rerender } = renderHook(useEuiFlyoutResizable, {
        initialProps: { ...props, onResize, referenceWidth: 600 },
      });
      act(() => result.current.setFlyoutRef(createMockElement(540)));
      await waitFor(() => expect(result.current.size).toBe('90%'));

      // Click without dragging
      act(() => {
        result.current.onMouseDown({ clientX: 400 } as ReactMouseEvent);
        window.dispatchEvent(new MouseEvent('mouseup'));
      });
      // Non-resize key, and a grow step that the clamp turns into a no-op
      act(() => {
        result.current.onKeyDown({ key: 'Tab' } as KeyboardEvent);
      });
      act(() => {
        result.current.onKeyDown({
          key: 'ArrowLeft',
          preventDefault: () => {},
        } as KeyboardEvent);
      });
      expect(result.current.size).toBe('90%');
      expect(onResize).not.toHaveBeenCalled();

      rerender({ ...props, onResize, referenceWidth: 1200 });
      await waitFor(() => {
        expect(result.current.size).toBe(`${(800 / 1200) * 100}%`);
      });
    });

    it('keeps scaling a named `size` proportionally', async () => {
      const { result, rerender } = renderHook(useEuiFlyoutResizable, {
        initialProps: { ...props, size: 'm' },
      });
      act(() => result.current.setFlyoutRef(createMockElement(600)));
      await waitFor(() => expect(result.current.size).toBe('50%'));

      rerender({ ...props, size: 'm', referenceWidth: 800 });
      await waitFor(() => expect(result.current.size).toBe('50%'));
    });

    describe('a user-resized named `size`', () => {
      const namedProps = {
        ...props,
        size: 'm',
        siblingFlyoutWidth: undefined as number | undefined,
      };

      const renderDraggedTo900 = async (onResize: jest.Mock) => {
        const hook = renderHook(useEuiFlyoutResizable, {
          initialProps: { ...namedProps, onResize },
        });
        act(() => hook.result.current.setFlyoutRef(createMockElement(600)));
        await waitFor(() => expect(hook.result.current.size).toBe('50%'));

        // Right-side flyout: dragging 300px left grows it to 900px
        act(() => {
          hook.result.current.onMouseDown({ clientX: 400 } as ReactMouseEvent);
          window.dispatchEvent(new MouseEvent('mousemove', { clientX: 100 }));
          window.dispatchEvent(new MouseEvent('mouseup'));
        });
        expect(hook.result.current.size).toBe('75%');
        return hook;
      };

      it('returns to the dragged width after a sibling clamp', async () => {
        const onResize = jest.fn();
        const { result, rerender } = await renderDraggedTo900(onResize);

        // Clamped to 90% of 1200px − 400px = 680px
        rerender({ ...namedProps, onResize, siblingFlyoutWidth: 400 });
        await waitFor(() => {
          expect(result.current.size).toBe(`${(680 / 1200) * 100}%`);
        });

        rerender({ ...namedProps, onResize });
        await waitFor(() => expect(result.current.size).toBe('75%'));

        expect(onResize).toHaveBeenCalledTimes(1);
        expect(onResize).toHaveBeenCalledWith(900);
      });

      it('keeps the dragged share of the container through a resize while clamped', async () => {
        const onResize = jest.fn();
        const { result, rerender } = await renderDraggedTo900(onResize);

        rerender({ ...namedProps, onResize, siblingFlyoutWidth: 400 });
        // The dragged 75% becomes 1200px, clamped to 90% of 1600px − 400px
        rerender({
          ...namedProps,
          onResize,
          siblingFlyoutWidth: 400,
          referenceWidth: 1600,
        });
        await waitFor(() => {
          expect(result.current.size).toBe(`${(1040 / 1600) * 100}%`);
        });

        rerender({ ...namedProps, onResize, referenceWidth: 1600 });
        await waitFor(() => expect(result.current.size).toBe('75%'));

        expect(onResize).toHaveBeenCalledTimes(1);
      });

      it('settles when a dragged main and a dragged child are clamped against each other', async () => {
        const toPixels = (size: string | number) =>
          Math.round((parseFloat(String(size)) / 100) * 1200);
        const renderDragged = async (
          size: string,
          isChildFlyout: boolean,
          offsetWidth: number,
          dragBy: number
        ) => {
          const initialProps = { ...namedProps, size, isChildFlyout };
          const hook = renderHook(useEuiFlyoutResizable, { initialProps });
          act(() =>
            hook.result.current.setFlyoutRef(createMockElement(offsetWidth))
          );
          await waitFor(() =>
            expect(toPixels(hook.result.current.size)).toBe(offsetWidth)
          );
          act(() => {
            hook.result.current.onMouseDown({
              clientX: 400,
            } as ReactMouseEvent);
            window.dispatchEvent(
              new MouseEvent('mousemove', { clientX: 400 - dragBy })
            );
            window.dispatchEvent(new MouseEvent('mouseup'));
          });
          return { ...hook, initialProps };
        };

        // 720 + 400 = 1120px, over 90% of 1200px once they are side by side
        const main = await renderDragged('m', false, 600, 120);
        const child = await renderDragged('s', true, 300, 100);

        // Each round, both re-clamp against the width the other had before
        const widths: Array<[number, number]> = [
          [
            toPixels(main.result.current.size),
            toPixels(child.result.current.size),
          ],
        ];
        for (let round = 0; round < 4; round++) {
          const [mainWidth, childWidth] = widths[widths.length - 1];
          main.rerender({
            ...main.initialProps,
            siblingFlyoutWidth: childWidth,
          });
          child.rerender({
            ...child.initialProps,
            siblingFlyoutWidth: mainWidth,
          });
          widths.push([
            toPixels(main.result.current.size),
            toPixels(child.result.current.size),
          ]);
        }

        // The main flyout keeps its dragged width, and the child absorbs the clamp
        expect(widths.slice(-2)).toEqual([
          [720, 360],
          [720, 360],
        ]);
      });
    });
  });
});
