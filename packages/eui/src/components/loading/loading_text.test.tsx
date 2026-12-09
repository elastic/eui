/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React from 'react';
import { act } from '@testing-library/react';
import { requiredProps } from '../../test/required_props';
import { render } from '../../test/rtl';

import { COMPONENTS, EuiLoadingText } from './loading_text';

describe('EuiLoadingText', () => {
  test('is rendered', () => {
    const { container, getByText } = render(
      <EuiLoadingText {...requiredProps}>2 tools running…</EuiLoadingText>
    );

    const text = getByText('2 tools running…');

    expect(text.tagName).toBe('SPAN');
    expect(text).not.toHaveAttribute('role');
    expect(text).not.toHaveAttribute('style');
    expect(text).toHaveClass('euiLoadingText-isLoading');
    expect(container.firstChild).toMatchSnapshot();
  });

  test('only sweeps while isLoading is true', () => {
    const canAnimate = {
      media: 'screen and (prefers-reduced-motion: no-preference)',
    };
    const { getByText } = render(
      <>
        <EuiLoadingText>2 tools running</EuiLoadingText>
        <EuiLoadingText isLoading={false}>2 tools ran</EuiLoadingText>
      </>
    );

    expect(getByText('2 tools running')).toHaveStyleRule(
      'animation',
      expect.stringContaining('infinite'),
      canAnimate
    );

    const finished = getByText('2 tools ran');
    expect(finished).not.toHaveClass('euiLoadingText-isLoading');
    expect(finished).not.toHaveStyleRule(
      'animation',
      expect.anything(),
      canAnimate
    );
  });

  describe('component', () => {
    COMPONENTS.forEach((component) => {
      test(`renders a ${component}`, () => {
        const { getByText } = render(
          <EuiLoadingText component={component}>Reading files</EuiLoadingText>
        );

        expect(getByText('Reading files').tagName).toBe(
          component.toUpperCase()
        );
      });
    });
  });

  describe('announcements', () => {
    beforeEach(() => jest.useFakeTimers());
    afterEach(() => jest.useRealTimers());

    const advance = (ms: number) =>
      act(() => void jest.advanceTimersByTime(ms));
    const liveText = (container: HTMLElement) =>
      container.querySelector('[role="status"]')?.textContent;

    test('announces that it is loading, with its text', () => {
      const { container } = render(
        <EuiLoadingText>Reading files</EuiLoadingText>
      );
      expect(liveText(container)).toBe('');

      advance(100);
      expect(liveText(container)).toBe('Loading: Reading files');
    });

    test('announces only the new text when the text changes while loading', () => {
      const { container, rerender } = render(
        <EuiLoadingText>Reading files</EuiLoadingText>
      );
      advance(100);

      rerender(<EuiLoadingText>Writing the changes</EuiLoadingText>);
      advance(100);
      expect(liveText(container)).toBe('Writing the changes');
    });

    test('announces when loading ends, with the text if it changed', () => {
      const { container, rerender } = render(
        <EuiLoadingText>Reading files</EuiLoadingText>
      );
      advance(100);

      rerender(<EuiLoadingText isLoading={false}>Read files</EuiLoadingText>);
      advance(100);
      expect(liveText(container)).toBe('Loading finished: Read files');
    });

    test('announces only that loading ended when the text did not change', () => {
      const { container, rerender } = render(
        <EuiLoadingText>Reading files</EuiLoadingText>
      );
      advance(100);

      rerender(
        <EuiLoadingText isLoading={false}>Reading files</EuiLoadingText>
      );
      advance(100);
      expect(liveText(container)).toBe('Loading finished');
    });

    test('announces that loading ended when the text is removed', () => {
      const { container, rerender } = render(
        <EuiLoadingText>Reading files</EuiLoadingText>
      );
      advance(100);

      rerender(<EuiLoadingText isLoading={false} />);
      advance(100);
      expect(liveText(container)).toBe('Loading finished');
    });

    test('announcementLabel names every announcement', () => {
      const { container, rerender } = render(
        <EuiLoadingText announcementLabel="Search agent">
          Reading files
        </EuiLoadingText>
      );
      advance(100);
      expect(liveText(container)).toBe('Search agent: Reading files');

      rerender(
        <EuiLoadingText announcementLabel="Search agent">
          Writing the changes
        </EuiLoadingText>
      );
      advance(100);
      expect(liveText(container)).toBe('Search agent: Writing the changes');

      rerender(
        <EuiLoadingText announcementLabel="Search agent" isLoading={false}>
          Writing the changes
        </EuiLoadingText>
      );
      advance(100);
      expect(liveText(container)).toBe('Search agent finished');
    });

    test('does not announce when disableScreenReaderOutput is set', () => {
      const { container, rerender } = render(
        <EuiLoadingText disableScreenReaderOutput>Reading files</EuiLoadingText>
      );
      advance(100);

      rerender(
        <EuiLoadingText disableScreenReaderOutput isLoading={false}>
          Read files
        </EuiLoadingText>
      );
      advance(100);
      expect(liveText(container)).toBeUndefined();
    });

    test('announces again when loading restarts after it finished', () => {
      const { container, rerender } = render(
        <EuiLoadingText isLoading={false}>Read files</EuiLoadingText>
      );
      advance(100);

      rerender(<EuiLoadingText isLoading>Read files</EuiLoadingText>);
      advance(100);
      expect(liveText(container)).toBe('Loading: Read files');
    });

    test('announces the rendered text when children is not a string', () => {
      const { container } = render(
        <EuiLoadingText>
          Reading <strong>3</strong> files
        </EuiLoadingText>
      );
      advance(100);

      expect(liveText(container)).toBe('Loading: Reading 3 files');
    });

    test('does not announce when it mounts finished', () => {
      const { container } = render(
        <EuiLoadingText isLoading={false}>Read files</EuiLoadingText>
      );

      advance(100);
      expect(liveText(container)).toBe('');
    });
  });
});
