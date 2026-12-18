/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { useEffect } from 'react';
import { act, fireEvent } from '@testing-library/react';
import { css } from '@emotion/react';

import { euiMaxBreakpoint } from '../../global_styling/mixins/_responsive';
import {
  getContentInlineSize,
  useCurrentEuiBreakpoint,
} from '../../services/breakpoint';
import {
  useEuiMemoizedStyles,
  useEuiTheme,
  UseEuiTheme,
} from '../../services/theme';
import { shouldRenderCustomStyles } from '../../test/internal';
import { render, waitForEuiPopoverOpen } from '../../test/rtl';
import { EuiDatePicker } from '../date_picker';
import { EuiFlyout } from '../flyout';
import { useIsPushed } from '../flyout/hooks';
import { EuiModal } from '../modal';
import { _EuiPageBottomBar as EuiPageBottomBar } from '../page_template/bottom_bar/page_bottom_bar';
import { EuiPortal } from '../portal';
import { EuiBreakpointContainer } from './breakpoint_container';
import { EuiBreakpointScope } from './breakpoint_scope';

const mockElementWidth = (
  element: HTMLElement,
  width: number,
  options: {
    borderLeft?: number;
    borderRight?: number;
    paddingLeft?: number;
    paddingRight?: number;
    scrollbarWidth?: number;
  } = {}
) => {
  const {
    borderLeft = 0,
    borderRight = 0,
    paddingLeft = 0,
    paddingRight = 0,
    scrollbarWidth = 0,
  } = options;
  element.style.borderLeftWidth = `${borderLeft}px`;
  element.style.borderRightWidth = `${borderRight}px`;
  element.style.paddingLeft = `${paddingLeft}px`;
  element.style.paddingRight = `${paddingRight}px`;
  Object.defineProperty(element, 'getBoundingClientRect', {
    configurable: true,
    value: () => ({
      width,
      height: 400,
      top: 0,
      left: 0,
      right: width,
      bottom: 400,
      x: 0,
      y: 0,
      toJSON: () => {},
    }),
  });
  const roundedOffsetWidth = Math.round(width);
  const roundedClientWidth = Math.max(
    0,
    roundedOffsetWidth - Math.round(borderLeft + borderRight) - scrollbarWidth
  );
  Object.defineProperty(element, 'offsetWidth', {
    configurable: true,
    value: roundedOffsetWidth,
  });
  Object.defineProperty(element, 'clientWidth', {
    configurable: true,
    value: roundedClientWidth,
  });
};

function responsiveBoxStyles(theme: UseEuiTheme) {
  return {
    box: css`
      ${euiMaxBreakpoint(theme, 'm')} {
        flex-direction: column;
      }
    `,
  };
}

const BreakpointProbe = ({ testId }: { testId: string }) => {
  const breakpoint = useCurrentEuiBreakpoint();
  const styles = useEuiMemoizedStyles(responsiveBoxStyles);

  return (
    <div
      data-test-subj={testId}
      data-styles={styles.box.styles}
      css={(theme) =>
        css`
          --from-emotion: ${String(
            (theme as unknown as UseEuiTheme).breakpointContainer
          )};
        `
      }
    >
      {breakpoint}
    </div>
  );
};

describe('EuiBreakpointContainer and EuiBreakpointScope', () => {
  let resizeCallbacks: ResizeObserverCallback[] = [];
  const originalResizeObserver = window.ResizeObserver;
  const originalInnerWidth = window.innerWidth;

  beforeEach(() => {
    resizeCallbacks = [];
    Object.defineProperty(window, 'innerWidth', {
      configurable: true,
      writable: true,
      value: 1400,
    });
    window.ResizeObserver = class MockResizeObserver {
      constructor(callback: ResizeObserverCallback) {
        resizeCallbacks.push(callback);
      }
      observe() {}
      unobserve() {}
      disconnect() {}
    } as unknown as typeof ResizeObserver;
  });

  afterEach(() => {
    window.ResizeObserver = originalResizeObserver;
    Object.defineProperty(window, 'innerWidth', {
      configurable: true,
      writable: true,
      value: originalInnerWidth,
    });
  });

  shouldRenderCustomStyles(<EuiBreakpointContainer />);

  it('scopes children to the container, isolates memoized styles by mode, and avoids body containment', () => {
    const getHeadStyles = () =>
      Array.from(document.head.querySelectorAll('style'))
        .map((el) => el.textContent)
        .join('\n');

    let capturedMainEl: HTMLElement | null = null;
    const { getByTestSubject } = render(
      <>
        <BreakpointProbe testId="outside" />
        <EuiBreakpointContainer
          component="main"
          data-test-subj="first"
          ref={(el) => {
            capturedMainEl = el;
          }}
        >
          <BreakpointProbe testId="inside-first" />
          <EuiBreakpointContainer data-test-subj="nested">
            <BreakpointProbe testId="inside-nested" />
          </EuiBreakpointContainer>
        </EuiBreakpointContainer>
      </>
    );

    expect(capturedMainEl).toBe(getByTestSubject('first'));
    expect(getByTestSubject('first').tagName).toBe('MAIN');
    expect(getByTestSubject('first')).toHaveAttribute(
      'data-eui-breakpoint-container'
    );
    // Avoid `body { container: ... }` so `body { overflow: hidden }` scroll lock keeps working.
    expect(getHeadStyles()).not.toContain('body{container:');

    const outsideStyles =
      getByTestSubject('outside').getAttribute('data-styles')!;
    const insideStyles =
      getByTestSubject('inside-first').getAttribute('data-styles')!;
    const nestedStyles =
      getByTestSubject('inside-nested').getAttribute('data-styles')!;

    expect(outsideStyles).toContain(
      '@media only screen and (max-width: 767px)'
    );
    expect(insideStyles).toContain(
      '@container euiBreakpointContainer (width < 768px)'
    );
    expect(nestedStyles).toBe(insideStyles);
    expect(getByTestSubject('outside')).toHaveStyle('--from-emotion: false');
    expect(getByTestSubject('inside-first')).toHaveStyle(
      '--from-emotion: true'
    );

    act(() => {
      resizeCallbacks.forEach((cb) =>
        cb(
          [
            {
              target: getByTestSubject('first'),
              contentBoxSize: [{ inlineSize: 600, blockSize: 400 }],
            } as unknown as ResizeObserverEntry,
          ],
          {} as ResizeObserver
        )
      );
    });
    expect(getByTestSubject('inside-first').textContent).toBe('s');
  });

  it('scopes EuiBreakpointScope to the nearest ancestor container without torn renders and re-measures window when unscoped', () => {
    const hostContainer = document.createElement('div');
    hostContainer.setAttribute('data-eui-breakpoint-container', '');
    mockElementWidth(hostContainer, 640);
    const mountTarget = document.createElement('div');
    hostContainer.appendChild(mountTarget);
    document.body.appendChild(hostContainer);

    const outsideTarget = document.createElement('div');
    document.body.appendChild(outsideTarget);

    const observedRenders: Array<{
      breakpointContainer: boolean | undefined;
      breakpoint: string | undefined;
    }> = [];
    const RenderObserver = () => {
      const { breakpointContainer } = useEuiTheme();
      const breakpoint = useCurrentEuiBreakpoint();
      observedRenders.push({ breakpointContainer, breakpoint });
      return <BreakpointProbe testId="scoped" />;
    };

    const { getByTestSubject, rerender } = render(
      <EuiBreakpointScope element={null}>
        <RenderObserver />
      </EuiBreakpointScope>
    );

    rerender(
      <EuiBreakpointScope element={mountTarget}>
        <RenderObserver />
      </EuiBreakpointScope>
    );

    expect(getByTestSubject('scoped').textContent).toBe('s');
    expect(getByTestSubject('scoped').getAttribute('data-styles')).toContain(
      '@container euiBreakpointContainer (width < 768px)'
    );
    expect(observedRenders).toEqual([
      { breakpointContainer: false, breakpoint: 'xl' },
      { breakpointContainer: true, breakpoint: 's' },
    ]);

    rerender(
      <EuiBreakpointScope element={outsideTarget}>
        <BreakpointProbe testId="scoped" />
      </EuiBreakpointScope>
    );

    expect(getByTestSubject('scoped').textContent).toBe('xl');
    expect(getByTestSubject('scoped').getAttribute('data-styles')).toContain(
      '@media only screen and (max-width: 767px)'
    );

    const { getByTestSubject: getNestedViewport } = render(
      <EuiBreakpointContainer data-test-subj="outer-for-null-scope">
        <EuiBreakpointScope element={null}>
          <BreakpointProbe testId="nested-null-scope" />
        </EuiBreakpointScope>
      </EuiBreakpointContainer>
    );
    mockElementWidth(getNestedViewport('outer-for-null-scope'), 640);
    act(() => {
      resizeCallbacks.forEach((cb) =>
        cb(
          [
            {
              target: getNestedViewport('outer-for-null-scope'),
              contentBoxSize: [{ inlineSize: 640, blockSize: 400 }],
            } as unknown as ResizeObserverEntry,
          ],
          {} as ResizeObserver
        )
      );
    });
    expect(getNestedViewport('nested-null-scope').textContent).toBe('xl');
    expect(
      getNestedViewport('nested-null-scope').getAttribute('data-styles')
    ).toContain('@media only screen and (max-width: 767px)');

    hostContainer.remove();
    outsideTarget.remove();
  });

  it('computes unrounded fractional content-box inline size excluding borders, padding, and classic scrollbar', () => {
    const box = document.createElement('div');
    document.body.appendChild(box);
    mockElementWidth(box, 800.5, {
      borderLeft: 1,
      borderRight: 1,
      paddingLeft: 8,
      paddingRight: 8,
      scrollbarWidth: 15,
    });

    // 800.5 - 2 (borders) - 16 (padding) - 15 (scrollbar) = 767.5 (< 768 -> 's')
    expect(getContentInlineSize(box)).toBe(767.5);

    const { getByTestSubject } = render(
      <EuiBreakpointScope element={box}>
        <BreakpointProbe testId="fractional" />
      </EuiBreakpointScope>
    );
    box.setAttribute('data-eui-breakpoint-container', '');

    const { getByTestSubject: getScoped } = render(
      <EuiBreakpointScope element={box}>
        <BreakpointProbe testId="fractional-scoped" />
      </EuiBreakpointScope>
    );
    expect(getByTestSubject('fractional').textContent).toBe('xl');
    expect(getScoped('fractional-scoped').textContent).toBe('s');

    box.remove();
  });

  it('re-scopes EuiPortal into and out of containers without remounting children', () => {
    const targetContainer = document.createElement('div');
    targetContainer.setAttribute('data-eui-breakpoint-container', '');
    mockElementWidth(targetContainer, 620);
    const sibling = document.createElement('span');
    targetContainer.appendChild(sibling);
    document.body.appendChild(targetContainer);
    mockElementWidth(document.body, 1100);

    let mountCount = 0;
    const MountCounter = () => {
      useEffect(() => {
        mountCount += 1;
      }, []);
      return <BreakpointProbe testId="portal-probe" />;
    };

    const { getByTestSubject } = render(
      <>
        <EuiPortal insert={{ sibling, position: 'after' }}>
          <MountCounter />
        </EuiPortal>
        <EuiBreakpointContainer data-test-subj="app-container">
          <EuiPortal>
            <BreakpointProbe testId="body-portal-probe" />
          </EuiPortal>
        </EuiBreakpointContainer>
      </>
    );

    expect(mountCount).toBe(1);
    expect(getByTestSubject('portal-probe').textContent).toBe('s');
    expect(
      getByTestSubject('portal-probe').getAttribute('data-styles')
    ).toContain('@container euiBreakpointContainer (width < 768px)');

    expect(getByTestSubject('body-portal-probe').textContent).toBe('xl');
    expect(
      getByTestSubject('body-portal-probe').getAttribute('data-styles')
    ).toContain('@media only screen and (max-width: 767px)');

    targetContainer.remove();
  });

  it('re-scopes _EuiPageBottomBar when portaled into a breakpoint container', async () => {
    const originalRaf = window.requestAnimationFrame;
    window.requestAnimationFrame = ((cb: FrameRequestCallback) => {
      cb(0);
      return 1;
    }) as typeof window.requestAnimationFrame;

    const targetContainer = document.createElement('div');
    targetContainer.id = 'bottom-bar-host';
    targetContainer.setAttribute('data-eui-breakpoint-container', '');
    mockElementWidth(targetContainer, 610);
    document.body.appendChild(targetContainer);

    const { getByTestSubject } = render(
      <EuiPageBottomBar parent="#bottom-bar-host">
        <BreakpointProbe testId="bottom-bar-probe" />
      </EuiPageBottomBar>
    );

    expect(getByTestSubject('bottom-bar-probe').textContent).toBe('s');
    expect(
      getByTestSubject('bottom-bar-probe').getAttribute('data-styles')
    ).toContain('@container euiBreakpointContainer (width < 768px)');

    targetContainer.remove();
    window.requestAnimationFrame = originalRaf;
  });

  it('keeps unscoped push flyouts on the viewport breakpoint inside a narrow container', () => {
    const PushProbe = () => (
      <span data-test-subj="push-probe">
        {String(useIsPushed({ type: 'push' }))}
      </span>
    );

    const { getByTestSubject } = render(
      <EuiBreakpointContainer data-test-subj="narrow-app">
        <BreakpointProbe testId="narrow-app-probe" />
        <PushProbe />
      </EuiBreakpointContainer>
    );

    const containerEl = getByTestSubject('narrow-app');
    mockElementWidth(containerEl, 640);
    act(() => {
      resizeCallbacks.forEach((cb) =>
        cb(
          [
            {
              target: containerEl,
              contentBoxSize: [{ inlineSize: 640, blockSize: 400 }],
            } as unknown as ResizeObserverEntry,
          ],
          {} as ResizeObserver
        )
      );
    });

    expect(getByTestSubject('narrow-app-probe').textContent).toBe('s');
    expect(getByTestSubject('push-probe').textContent).toBe('true');
  });

  it('keeps EuiFlyout, EuiModal, and portaled EuiDatePicker styles in viewport mode inside a container', async () => {
    const getHeadStyles = () =>
      Array.from(document.head.querySelectorAll('style'))
        .map((el) => el.textContent)
        .join('\n');

    const { container, getByTestSubject } = render(
      <EuiBreakpointContainer>
        <EuiFlyout
          aria-label="Push flyout"
          type="push"
          size="m"
          onClose={() => {}}
          ownFocus={false}
        >
          <BreakpointProbe testId="push-flyout-child" />
        </EuiFlyout>
        <EuiModal aria-label="Test modal" onClose={() => {}}>
          <BreakpointProbe testId="modal-child" />
        </EuiModal>
        <EuiDatePicker aria-label="Date picker" onChange={() => {}} />
      </EuiBreakpointContainer>
    );

    fireEvent.focus(container.querySelector('input.euiDatePicker')!);
    await waitForEuiPopoverOpen();

    const headStyles = getHeadStyles();
    expect(headStyles).not.toContain('@container euiBreakpointContainer');
    expect(headStyles).toContain('@media only screen and (max-width: 767px)');
    expect(headStyles).toContain('@media only screen and (max-width: 574px)');
    expect(
      getByTestSubject('push-flyout-child').getAttribute('data-styles')
    ).toContain('@media only screen and (max-width: 767px)');
    expect(
      getByTestSubject('modal-child').getAttribute('data-styles')
    ).toContain('@media only screen and (max-width: 767px)');
  });
});
