/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React from 'react';
import { act } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { shouldRenderCustomStyles } from '../../test/internal';
import { render } from '../../test/rtl';
import { requiredProps } from '../../test/required_props';

import { EuiAvatar } from '../avatar';

import { EuiLoadingDots } from './loading_dots';

describe('EuiLoadingDots', () => {
  shouldRenderCustomStyles(<EuiLoadingDots />);

  test('is rendered', () => {
    const { container } = render(<EuiLoadingDots {...requiredProps} />);

    expect(container.firstChild).toMatchSnapshot();
  });

  test('type="default" is rendered', () => {
    const { container } = render(
      <EuiLoadingDots type="default" {...requiredProps}>
        <EuiAvatar name="Agent" />
      </EuiLoadingDots>
    );

    expect(container.firstChild).toMatchSnapshot();
  });

  test('logo piece colors match the Elastic logo icon', () => {
    const { container } = render(<EuiLoadingDots />);

    const logoFills = Array.from(
      container.querySelectorAll('.euiLoadingDots__logo path')
    ).map((path) => path.getAttribute('fill'));
    const leafDots = Array.from(
      container.querySelectorAll<SVGCircleElement>('.euiLoadingDots__dot')
    ).filter((dot) => dot.style.getPropertyValue('--euiLoadingDotsLogoIndex'));

    expect(logoFills).toHaveLength(6);
    expect(leafDots).toHaveLength(logoFills.length);

    leafDots.forEach((dot) => {
      const index = Number(
        dot.style.getPropertyValue('--euiLoadingDotsLogoIndex')
      );
      const color = dot.style.getPropertyValue('--euiLoadingDotsLogoColor');

      expect(color).toBe(logoFills[index]);
    });
  });

  describe('pointer events', () => {
    beforeEach(() => jest.useFakeTimers());
    afterEach(() => {
      // Lets `EuiLiveAnnouncer` finish mounting before the test unmounts it
      act(() => void jest.runOnlyPendingTimers());
      jest.useRealTimers();
    });

    const setup = () =>
      userEvent.setup({ advanceTimers: jest.advanceTimersByTime });

    test('the content can be clicked once it is visible', async () => {
      const user = setup();
      const onClick = jest.fn();
      const { container, getByRole } = render(
        <EuiLoadingDots type="default" isLoading={false}>
          <button onClick={onClick}>Action</button>
        </EuiLoadingDots>
      );
      expect(container.firstElementChild).toHaveAttribute(
        'data-state',
        'settled'
      );

      await user.click(getByRole('button'));

      expect(onClick).toHaveBeenCalledTimes(1);
    });

    test('the content cannot be clicked while it is hidden', async () => {
      const user = setup();
      const onClick = jest.fn();
      const { getByRole } = render(
        <EuiLoadingDots type="default" dotsDuration={60_000}>
          <button onClick={onClick}>Action</button>
        </EuiLoadingDots>
      );

      // loading and still on the dot grid, so the content is hidden
      await expect(
        user.click(getByRole('button', { hidden: true }))
      ).rejects.toThrow(/pointer-events/);
      expect(onClick).not.toHaveBeenCalled();
    });
  });

  describe('accessibility', () => {
    beforeEach(() => jest.useFakeTimers());
    afterEach(() => jest.useRealTimers());

    const advance = (ms: number) =>
      act(() => void jest.advanceTimersByTime(ms));
    const settle = () => advance(2000);
    const liveText = (container: HTMLElement) =>
      Array.from(container.querySelectorAll('[role="status"]'))
        .map((region) => region.textContent)
        .join('');

    test('is a named progressbar while loading', () => {
      const { getByRole } = render(<EuiLoadingDots />);

      expect(getByRole('progressbar')).toHaveAccessibleName('Loading');
    });

    test('an `aria-label` names the progressbar', () => {
      const { getByRole } = render(
        <EuiLoadingDots type="default" aria-label="Custom">
          <EuiAvatar name="Agent" />
        </EuiLoadingDots>
      );

      expect(getByRole('progressbar')).toHaveAccessibleName('Custom');
    });

    test('type="default" exposes its children once settled', () => {
      const { queryByRole, getByRole, rerender } = render(
        <EuiLoadingDots type="default">
          <EuiAvatar name="Agent" />
        </EuiLoadingDots>
      );

      expect(queryByRole('img')).toBeNull();

      rerender(
        <EuiLoadingDots type="default" isLoading={false}>
          <EuiAvatar name="Agent" />
        </EuiLoadingDots>
      );
      expect(queryByRole('img')).toBeNull();

      settle();
      expect(queryByRole('progressbar')).toBeNull();
      expect(getByRole('img')).toHaveAccessibleName('Agent');
    });

    test('type="elastic" is a named image once settled, or hidden without a label', () => {
      const labelled = render(
        <EuiLoadingDots isLoading={false} aria-label="Agent" />
      );
      settle();
      expect(labelled.getByRole('img')).toHaveAccessibleName('Agent');
      labelled.unmount();

      const unlabelled = render(<EuiLoadingDots isLoading={false} />);
      settle();
      expect(unlabelled.queryByRole('img')).toBeNull();
      expect(unlabelled.queryByRole('progressbar')).toBeNull();
    });

    test('announces completion each time loading ends', () => {
      const { container, rerender } = render(
        <EuiLoadingDots aria-label="Agent" />
      );
      advance(100);
      expect(liveText(container)).toBe('');

      rerender(<EuiLoadingDots aria-label="Agent" isLoading={false} />);
      advance(100);
      expect(liveText(container)).toBe('Agent finished');

      // `EuiLiveAnnouncer` clears the message after 1 s
      advance(1100);
      expect(liveText(container)).toBe('');

      rerender(<EuiLoadingDots aria-label="Agent" isLoading />);
      rerender(<EuiLoadingDots aria-label="Agent" isLoading={false} />);
      advance(100);
      expect(liveText(container)).toBe('Agent finished');
    });

    test('does not announce when it mounts already finished', () => {
      const { container } = render(<EuiLoadingDots isLoading={false} />);

      settle();
      expect(liveText(container)).toBe('');
    });
  });
  describe('phases', () => {
    // `slow` (350ms) × 4, the default hold time of the settled mark
    const SETTLED_HOLD = 1400;

    beforeEach(() => jest.useFakeTimers());
    afterEach(() => {
      jest.useRealTimers();
      delete (window as Partial<Window>).matchMedia;
    });

    const advance = (ms: number) =>
      act(() => void jest.advanceTimersByTime(ms));
    const phase = (container: HTMLElement) =>
      container.firstElementChild!.getAttribute('data-state');

    test('loops between the dots and the settled mark while loading', () => {
      const { container } = render(<EuiLoadingDots dotsDuration={1000} />);
      expect(phase(container)).toBe('dots');

      advance(1000);
      expect(phase(container)).toBe('settled');

      advance(SETTLED_HOLD);
      expect(phase(container)).toBe('dots');
    });

    test('settles after the current dots phase once loading ends', () => {
      const { container, rerender } = render(
        <EuiLoadingDots dotsDuration={1000} />
      );
      rerender(<EuiLoadingDots dotsDuration={1000} isLoading={false} />);

      advance(999);
      expect(phase(container)).toBe('dots');

      advance(1);
      expect(phase(container)).toBe('settled');

      advance(10 * SETTLED_HOLD);
      expect(phase(container)).toBe('settled');
    });

    test('starts settled when isLoading=false', () => {
      const { container, queryByRole } = render(
        <EuiLoadingDots isLoading={false} dotsDuration={1000} />
      );

      // No morph: the settled mark is shown on the first render
      expect(phase(container)).toBe('settled');
      expect(queryByRole('progressbar')).toBeNull();

      advance(10 * SETTLED_HOLD);
      expect(phase(container)).toBe('settled');
    });

    test('goes back to the dots when loading restarts', () => {
      const { container, rerender } = render(
        <EuiLoadingDots isLoading={false} dotsDuration={1000} />
      );
      expect(phase(container)).toBe('settled');

      rerender(<EuiLoadingDots isLoading dotsDuration={1000} />);
      expect(phase(container)).toBe('dots');
    });

    test('does not loop with reduced motion and settles right away', () => {
      window.matchMedia = jest.fn().mockReturnValue({ matches: true });
      const { container, rerender } = render(
        <EuiLoadingDots dotsDuration={1000} />
      );

      advance(10 * SETTLED_HOLD);
      expect(phase(container)).toBe('dots');

      rerender(<EuiLoadingDots dotsDuration={1000} isLoading={false} />);
      expect(phase(container)).toBe('settled');
    });

    describe('isIndeterminate', () => {
      test('stays on the dots and does not morph', () => {
        const { container, rerender } = render(
          <EuiLoadingDots isIndeterminate />
        );

        advance(10 * SETTLED_HOLD);
        expect(phase(container)).toBe('dots');

        rerender(<EuiLoadingDots isIndeterminate />);
        rerender(<EuiLoadingDots isIndeterminate isLoading={false} />);
        advance(10 * SETTLED_HOLD);
        expect(phase(container)).toBe('dots');
      });

      test('does not apply isLoading', () => {
        // Without `isIndeterminate`, this mounts settled and is not a progressbar
        const { getByRole, container } = render(
          <EuiLoadingDots
            isIndeterminate
            isLoading={false}
            aria-label="Agent"
          />
        );

        expect(phase(container)).toBe('dots');
        expect(getByRole('progressbar')).toHaveAccessibleName('Agent');
      });
    });
  });
});
