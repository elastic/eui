/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React from 'react';
import { act, waitFor } from '@testing-library/react';
import { render } from '../../test/rtl';
import { requiredProps } from '../../test/required_props';
import { shouldRenderCustomStyles } from '../../test/internal';

import { PropsOf } from '../common';

import {
  EuiIcon,
  SIZES,
  TYPES,
  COLORS,
  clearIconComponentCache,
  appendIconComponentCache,
} from './icon';
import { typeToPathMap } from './icon_map';
import { icon as EuiIconVideoPlayer } from './assets/video_player';
import { icon as EuiIconAccessibility } from './assets/accessibility';

jest.mock('./icon', () => {
  return jest.requireActual('./icon');
});

beforeEach(() => clearIconComponentCache());

const testIcon =
  (
    props: PropsOf<typeof EuiIcon>,
    assertion?: (icon: Element | null) => void
  ) =>
  async () => {
    act(() => {
      render(<EuiIcon {...props} />);
    });
    await waitFor(
      () => {
        const icon = document.querySelector(`[data-icon-type=${props.type}]`);
        expect(icon).toHaveAttribute('data-is-loaded', 'true');

        if (assertion) {
          assertion(icon);
        } else {
          expect(icon).toMatchSnapshot();
        }
      },
      { timeout: 3000 } // CI will sometimes time out if the icon doesn't load fast enough
    );
  };

describe('EuiIcon', () => {
  test('is rendered', testIcon({ type: 'magnify', ...requiredProps }));

  shouldRenderCustomStyles(<EuiIcon type="customImg" aria-hidden={true} />);
  shouldRenderCustomStyles(<EuiIcon type="videoPlayer" aria-hidden={true} />, {
    wrapper: ({ children }) => {
      // Need to preload the icon so we don't run into Emotion CSS `isLoading`/`isLoaded` race conditions
      appendIconComponentCache({ videoPlayer: EuiIconVideoPlayer });
      return children;
    },
  });

  describe('props', () => {
    test('onIconLoad', async () => {
      const onIconLoad = jest.fn();

      render(
        <EuiIcon type="magnify" onIconLoad={onIconLoad} aria-hidden={true} />
      );
      expect(onIconLoad).toHaveBeenCalledTimes(0);

      await waitFor(() => {
        expect(onIconLoad).toHaveBeenCalledTimes(1);
      });
    });

    describe('other props', () => {
      test(
        'are passed through to the icon',
        testIcon({
          type: 'magnify',
          'aria-label': 'A Search Icon',
          title: 'Search',
        })
      );
    });

    describe('title and titleId', () => {
      test(
        'are passed and generate an aria-labelledby',
        testIcon({
          type: 'magnify',
          title: 'Search icon',
          titleId: 'id-test',
        })
      );
    });

    describe('size', () => {
      SIZES.forEach((size) => {
        test('${size} is rendered', testIcon({ type: 'magnify', size }));
      });
    });

    describe('type', () => {
      TYPES.forEach((type) => {
        test(`${type} is rendered`, testIcon({ type }));
      });
    });

    describe('color', () => {
      [
        ...COLORS,
        '#fde',
        '#885522',
        'rgb(100, 150, 200)',
        'hsla(270, 60%, 70%, 0.9)',
      ].forEach((color) => {
        it(`${color} is rendered`, testIcon({ type: 'magnify', color }));
      });
    });

    describe('tabIndex', () => {
      it(
        'renders focusable="false" when not provided',
        testIcon({ type: 'magnify' })
      );

      it(
        'renders focusable="false" when -1',
        testIcon({ type: 'magnify', tabIndex: -1 })
      );

      it(
        'renders focusable="true" when 0',
        testIcon({ type: 'magnify', tabIndex: 0 })
      );
    });

    describe('aria-hidden', () => {
      it(
        'enforces role=presentation if no title or label has been passed',
        testIcon({ type: 'empty', 'aria-hidden': false }, (icon) => {
          expect(icon).toHaveAttribute('role', 'presentation');
        })
      );

      it(
        'does not set role=presentation if a title/label is passed',
        testIcon(
          { type: 'empty', title: 'Anything', 'aria-label': 'Anything' },
          (icon) => {
            expect(icon).toHaveAttribute('role', 'img');
          }
        )
      );

      it(
        'allows consumers to override aria-hidden and role',
        testIcon(
          { type: 'empty', 'aria-hidden': false, role: 'img' },
          (icon) => {
            expect(icon).toHaveAttribute('aria-hidden', 'false');
            expect(icon).toHaveAttribute('role', 'img');
          }
        )
      );

      it(
        'allows consumers to override aria-hidden even if a title/label exists',
        testIcon(
          { type: 'empty', title: 'Anything', 'aria-hidden': true },
          (icon) => {
            expect(icon).toHaveAttribute('aria-hidden', 'true');
            expect(icon).not.toHaveAttribute('role');
          }
        )
      );

      it(
        'allows consumers to override role',
        testIcon({ type: 'empty', title: 'Anything', role: 'none' }, (icon) => {
          expect(icon).toHaveAttribute('role', 'none');
        })
      );
    });
  });

  it('renders custom components', () => {
    const CustomIcon = ({ ...props }) => {
      return (
        <span role="img" aria-label="heart" {...props}>
          ❤️
        </span>
      );
    };
    const { container } = render(
      <EuiIcon type={CustomIcon} aria-label="heart" />
    );
    expect(container.firstChild).toMatchSnapshot();
  });

  describe('appendIconComponentCache', () => {
    it('does nothing if not called', () => {
      const { container } = render(
        <EuiIcon type="videoPlayer" aria-hidden={true} />
      );
      expect(container.firstChild).toHaveAttribute('data-is-loading', 'true');
    });

    it('preloads the specified icon into the cache', () => {
      appendIconComponentCache({
        videoPlayer: EuiIconVideoPlayer,
      });
      const { container } = render(
        <EuiIcon type="videoPlayer" aria-hidden={true} />
      );
      expect(container.firstChild).not.toHaveAttribute('data-is-loading');
    });

    it('does not impact non-loaded icons', () => {
      appendIconComponentCache({
        videoPlayer: EuiIconVideoPlayer,
      });
      const { container } = render(
        <EuiIcon type="accessibility" aria-hidden={true} />
      );
      expect(container.firstChild).toHaveAttribute('data-is-loading', 'true');
    });
  });

  describe('async loading lifecycle', () => {
    afterEach(() => {
      jest.restoreAllMocks();
    });

    const createDeferred = <T,>() => {
      let resolve!: (value: T) => void;
      const promise = new Promise<T>((res) => {
        resolve = res;
      });
      return { promise, resolve };
    };

    it('prevents stale async responses from overwriting newer icon selections', async () => {
      const videoDeferred = createDeferred<{
        icon: typeof EuiIconVideoPlayer;
      }>();
      const accessibilityDeferred = createDeferred<{
        icon: typeof EuiIconAccessibility;
      }>();

      jest
        .spyOn(typeToPathMap, 'videoPlayer')
        .mockReturnValue(videoDeferred.promise);
      jest
        .spyOn(typeToPathMap, 'accessibility')
        .mockReturnValue(accessibilityDeferred.promise);

      const onIconLoad = jest.fn();

      const { container, rerender } = render(
        <EuiIcon
          type="videoPlayer"
          onIconLoad={onIconLoad}
          aria-hidden={true}
        />
      );
      expect(container.firstChild).toHaveAttribute('data-is-loading', 'true');

      rerender(
        <EuiIcon
          type="accessibility"
          onIconLoad={onIconLoad}
          aria-hidden={true}
        />
      );

      await act(async () => {
        accessibilityDeferred.resolve({ icon: EuiIconAccessibility });
        await accessibilityDeferred.promise;
        await new Promise((resolve) => setTimeout(resolve, 0));
      });

      expect(container.firstChild).toHaveAttribute(
        'data-icon-type',
        'accessibility'
      );
      expect(container.firstChild).toHaveAttribute('data-is-loaded', 'true');
      expect(onIconLoad).toHaveBeenCalledTimes(1);

      // Resolve the stale request after the newer icon has already loaded
      await act(async () => {
        videoDeferred.resolve({ icon: EuiIconVideoPlayer });
        await videoDeferred.promise;
        await new Promise((resolve) => setTimeout(resolve, 0));
      });

      expect(container.firstChild).toHaveAttribute(
        'data-icon-type',
        'accessibility'
      );
      expect(container.firstChild).toHaveAttribute('data-is-loaded', 'true');
      expect(onIconLoad).toHaveBeenCalledTimes(1);
    });

    it('cleans up pending async loads when unmounted', async () => {
      const videoDeferred = createDeferred<{
        icon: typeof EuiIconVideoPlayer;
      }>();
      jest
        .spyOn(typeToPathMap, 'videoPlayer')
        .mockReturnValue(videoDeferred.promise);

      const onIconLoad = jest.fn();
      const consoleErrorSpy = jest.spyOn(console, 'error');

      const { unmount } = render(
        <EuiIcon
          type="videoPlayer"
          onIconLoad={onIconLoad}
          aria-hidden={true}
        />
      );

      unmount();

      await act(async () => {
        videoDeferred.resolve({ icon: EuiIconVideoPlayer });
        await videoDeferred.promise;
        await new Promise((resolve) => setTimeout(resolve, 0));
      });

      expect(onIconLoad).not.toHaveBeenCalled();
      expect(consoleErrorSpy).not.toHaveBeenCalled();
    });

    it('preserves loading state transitions without flashing missing icon on type change', async () => {
      const accessibilityDeferred = createDeferred<{
        icon: typeof EuiIconAccessibility;
      }>();
      jest
        .spyOn(typeToPathMap, 'accessibility')
        .mockReturnValue(accessibilityDeferred.promise);

      appendIconComponentCache({
        videoPlayer: EuiIconVideoPlayer,
      });

      const { container, rerender } = render(
        <EuiIcon type="videoPlayer" aria-hidden={true} />
      );
      expect(container.firstChild).not.toHaveAttribute('data-is-loading');
      expect(container.firstChild).not.toHaveAttribute('data-is-loaded');

      const initialSvgHtml = container.querySelector('svg')?.innerHTML;

      rerender(<EuiIcon type="accessibility" aria-hidden={true} />);

      expect(container.firstChild).toHaveAttribute('data-is-loading', 'true');
      expect(container.firstChild).not.toHaveAttribute('data-is-loaded');
      // Keeps the previous icon rendered while the new icon loads
      expect(container.querySelector('svg')?.innerHTML).toBe(initialSvgHtml);

      await act(async () => {
        accessibilityDeferred.resolve({ icon: EuiIconAccessibility });
        await accessibilityDeferred.promise;
        await new Promise((resolve) => setTimeout(resolve, 0));
      });

      expect(container.firstChild).not.toHaveAttribute('data-is-loading');
      expect(container.firstChild).toHaveAttribute('data-is-loaded', 'true');
      expect(container.firstChild).toHaveAttribute(
        'data-icon-type',
        'accessibility'
      );
    });

    it('does not re-trigger onIconLoad when only onIconLoad prop changes', () => {
      appendIconComponentCache({
        videoPlayer: EuiIconVideoPlayer,
      });

      const onIconLoad1 = jest.fn();
      const onIconLoad2 = jest.fn();

      const { rerender } = render(
        <EuiIcon
          type="videoPlayer"
          onIconLoad={onIconLoad1}
          aria-hidden={true}
        />
      );
      expect(onIconLoad1).toHaveBeenCalledTimes(1);

      rerender(
        <EuiIcon
          type="videoPlayer"
          onIconLoad={onIconLoad2}
          aria-hidden={true}
        />
      );
      expect(onIconLoad1).toHaveBeenCalledTimes(1);
      expect(onIconLoad2).not.toHaveBeenCalled();
    });

    it('invokes onIconLoad once after the new uncached icon renders when switching from a loaded icon', async () => {
      const accessibilityDeferred = createDeferred<{
        icon: typeof EuiIconAccessibility;
      }>();
      jest
        .spyOn(typeToPathMap, 'accessibility')
        .mockReturnValue(accessibilityDeferred.promise);

      appendIconComponentCache({
        videoPlayer: EuiIconVideoPlayer,
      });

      let iconTypeAtCallback: string | null = null;
      const onIconLoad = jest.fn(() => {
        iconTypeAtCallback =
          document.querySelector('.euiIcon')?.getAttribute('data-icon-type') ??
          null;
      });

      const { rerender } = render(
        <EuiIcon
          type="videoPlayer"
          onIconLoad={onIconLoad}
          aria-hidden={true}
        />
      );
      expect(onIconLoad).toHaveBeenCalledTimes(1);
      onIconLoad.mockClear();

      rerender(
        <EuiIcon
          type="accessibility"
          onIconLoad={onIconLoad}
          aria-hidden={true}
        />
      );

      // Must not fire prematurely before the new icon finishes loading
      expect(onIconLoad).not.toHaveBeenCalled();

      await act(async () => {
        accessibilityDeferred.resolve({ icon: EuiIconAccessibility });
        await accessibilityDeferred.promise;
        await new Promise((resolve) => setTimeout(resolve, 0));
      });

      expect(onIconLoad).toHaveBeenCalledTimes(1);
      expect(iconTypeAtCallback).toBe('accessibility');
    });
  });
});
