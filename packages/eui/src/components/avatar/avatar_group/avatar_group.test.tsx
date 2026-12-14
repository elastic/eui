/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React from 'react';
import { fireEvent } from '@testing-library/react';
import { shouldRenderCustomStyles } from '../../../test/internal';
import { requiredProps } from '../../../test/required_props';
import { render } from '../../../test/rtl';

import { EuiAvatar } from '../avatar';
import { EuiAvatarGroup } from './avatar_group';

const avatars = (
  <>
    <EuiAvatar name="Raphael" />
    <EuiAvatar name="Donatello" />
    <EuiAvatar name="Leonardo" />
    <EuiAvatar name="Michelangelo" />
  </>
);

const overflowingAvatars = (
  <>
    {avatars}
    <EuiAvatar name="April O'Neil" />
  </>
);

describe('EuiAvatarGroup', () => {
  shouldRenderCustomStyles(
    <EuiAvatarGroup legend="People">{avatars}</EuiAvatarGroup>
  );

  test('is rendered', () => {
    const { container } = render(
      <EuiAvatarGroup legend="People" {...requiredProps}>
        {avatars}
      </EuiAvatarGroup>
    );

    expect(container.firstChild).toMatchSnapshot();
  });

  it('labels the group with `legend`', () => {
    const { getByRole } = render(
      <EuiAvatarGroup legend="Assignees">{avatars}</EuiAvatarGroup>
    );

    expect(getByRole('group')).toHaveAccessibleName('Assignees');
  });

  describe('size', () => {
    it('is inherited by child avatars', () => {
      const { container } = render(
        <EuiAvatarGroup legend="People" size="s">
          <EuiAvatar name="Raphael" />
        </EuiAvatarGroup>
      );

      expect(container.querySelector('.euiAvatar--s')).toBeTruthy();
    });

    it.each([
      { groupSize: 's' as const, expectedSize: 's' },
      { groupSize: undefined, expectedSize: 'm' },
    ])(
      'uses the group size ($expectedSize) for an avatar with its own size and the surplus',
      ({ groupSize, expectedSize }) => {
        const { getByRole } = render(
          <EuiAvatarGroup legend="People" size={groupSize} total={2}>
            <EuiAvatar name="Raphael" size="l" />
          </EuiAvatarGroup>
        );

        expect(getByRole('img', { name: 'Raphael' })).toHaveClass(
          `euiAvatar--${expectedSize}`
        );
        expect(getByRole('img', { name: '1 more' })).toHaveClass(
          `euiAvatar--${expectedSize}`
        );
      }
    );
  });

  describe('type', () => {
    it('is inherited by child avatars', () => {
      const { container } = render(
        <EuiAvatarGroup legend="Spaces" type="space">
          <EuiAvatar name="Kibana" />
        </EuiAvatarGroup>
      );

      expect(container.querySelector('.euiAvatar--space')).toBeTruthy();
    });
  });

  describe('overflow', () => {
    it('shows 3 avatars and a +N surplus when there are more than 4 avatars', () => {
      const { getAllByRole, getByTestSubject } = render(
        <EuiAvatarGroup legend="People">{overflowingAvatars}</EuiAvatarGroup>
      );

      // 3 visible avatars + surplus
      expect(getAllByRole('img')).toHaveLength(4);
      expect(getByTestSubject('euiAvatarGroup-surplus')).toHaveTextContent(
        '+2'
      );
    });

    it('does not render a surplus when 4 or fewer avatars fit', () => {
      const { queryByTestSubject } = render(
        <EuiAvatarGroup legend="People">{avatars}</EuiAvatarGroup>
      );

      expect(
        queryByTestSubject('euiAvatarGroup-surplus')
      ).not.toBeInTheDocument();
    });
  });

  describe('disableExpand', () => {
    it('spreads the stack on hover by default, including small groups', () => {
      const { getByRole } = render(
        <EuiAvatarGroup legend="People">
          <EuiAvatar name="Raphael" />
          <EuiAvatar name="Donatello" />
        </EuiAvatarGroup>
      );

      expect(getByRole('group')).toHaveClass('euiAvatarGroup-expandOnHover');
    });

    it('keeps the stack collapsed when `disableExpand` is set', () => {
      const { getByRole } = render(
        <EuiAvatarGroup legend="People" disableExpand>
          {overflowingAvatars}
        </EuiAvatarGroup>
      );

      expect(getByRole('group')).not.toHaveClass(
        'euiAvatarGroup-expandOnHover'
      );
    });
  });

  describe('total', () => {
    it('renders only the surplus when a group without children has a positive total', () => {
      const { container, getByRole, rerender } = render(
        <EuiAvatarGroup legend="People" />
      );

      expect(container).toBeEmptyDOMElement();

      rerender(<EuiAvatarGroup legend="People" total={3} />);

      expect(getByRole('img', { name: '3 more' })).toHaveTextContent('+3');
    });

    it('adds extra avatars to the surplus beyond the rendered children', () => {
      const { getByTestSubject } = render(
        <EuiAvatarGroup legend="People" total={10}>
          {avatars}
        </EuiAvatarGroup>
      );

      expect(getByTestSubject('euiAvatarGroup-surplus')).toHaveTextContent(
        '+7'
      );
    });
  });

  describe('max', () => {
    it('sets the number of slots, including the surplus', () => {
      const { getAllByRole, getByTestSubject } = render(
        <EuiAvatarGroup legend="People" max={3}>
          {overflowingAvatars}
        </EuiAvatarGroup>
      );

      // 2 visible avatars + surplus
      expect(getAllByRole('img')).toHaveLength(3);
      expect(getByTestSubject('euiAvatarGroup-surplus')).toHaveTextContent(
        '+3'
      );
    });

    it('shows every avatar without a surplus when they all fit', () => {
      const { getAllByRole, queryByTestSubject } = render(
        <EuiAvatarGroup legend="People" max={5}>
          {overflowingAvatars}
        </EuiAvatarGroup>
      );

      expect(getAllByRole('img')).toHaveLength(5);
      expect(
        queryByTestSubject('euiAvatarGroup-surplus')
      ).not.toBeInTheDocument();
    });

    it('treats values below 2 as 2', () => {
      const { getAllByRole, getByTestSubject } = render(
        <EuiAvatarGroup legend="People" max={0}>
          {overflowingAvatars}
        </EuiAvatarGroup>
      );

      // 1 visible avatar + surplus
      expect(getAllByRole('img')).toHaveLength(2);
      expect(getByTestSubject('euiAvatarGroup-surplus')).toHaveTextContent(
        '+4'
      );
    });
  });

  describe('surplus', () => {
    it('caps the visible count at +99', () => {
      const { getByTestSubject } = render(
        <EuiAvatarGroup legend="People" total={150}>
          <EuiAvatar name="Raphael" />
        </EuiAvatarGroup>
      );

      expect(getByTestSubject('euiAvatarGroup-surplus')).toHaveTextContent(
        '+99'
      );
      expect(getByTestSubject('euiAvatarGroup-surplus')).toHaveAccessibleName(
        '149 more'
      );
    });

    it('exposes the remaining count to assistive technology', () => {
      const { getByTestSubject } = render(
        <EuiAvatarGroup legend="People">{overflowingAvatars}</EuiAvatarGroup>
      );

      expect(getByTestSubject('euiAvatarGroup-surplus')).toHaveAccessibleName(
        '2 more'
      );
    });

    it('shows a tooltip with the remaining count on hover', () => {
      const { getByTestSubject, getByRole, queryByRole } = render(
        <EuiAvatarGroup legend="People">{overflowingAvatars}</EuiAvatarGroup>
      );

      expect(queryByRole('tooltip')).not.toBeInTheDocument();

      fireEvent.mouseOver(getByTestSubject('euiAvatarGroup-surplus'));

      expect(getByRole('tooltip')).toHaveTextContent('2 more');
    });
  });
});
