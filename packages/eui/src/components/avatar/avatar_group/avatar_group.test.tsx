/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React from 'react';
import { act, fireEvent } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { shouldRenderCustomStyles } from '../../../test/internal';
import { requiredProps } from '../../../test/required_props';
import { render, waitForEuiPopoverOpen } from '../../../test/rtl';

import { EuiFlyout } from '../../flyout';
import { EuiLink } from '../../link';
import { EuiModal } from '../../modal';
import { EuiPopover } from '../../popover';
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
    it('enables expansion by default', () => {
      const { getByRole } = render(
        <EuiAvatarGroup legend="People">
          <EuiAvatar name="Raphael" />
          <EuiAvatar name="Donatello" />
        </EuiAvatarGroup>
      );

      expect(getByRole('group')).toHaveClass('euiAvatarGroup-isExpandable');
    });

    it('keeps the stack collapsed when `disableExpand` is set', () => {
      const { getByRole } = render(
        <EuiAvatarGroup legend="People" disableExpand>
          {overflowingAvatars}
        </EuiAvatarGroup>
      );

      expect(getByRole('group')).not.toHaveClass('euiAvatarGroup-isExpandable');
    });
  });

  describe('keyboard', () => {
    it('is a single Tab stop', async () => {
      const { getByRole } = render(
        <>
          <EuiAvatarGroup legend="People">{overflowingAvatars}</EuiAvatarGroup>
          <button>After</button>
        </>
      );

      await act(() => userEvent.tab());
      expect(getByRole('group')).toHaveFocus();

      await act(() => userEvent.tab());
      expect(getByRole('button', { name: 'After' })).toHaveFocus();
    });

    it('skips a surplus-only group in the tab order', async () => {
      const { getByRole } = render(
        <>
          <EuiAvatarGroup legend="People" total={1} />
          <button>After</button>
        </>
      );

      await act(() => userEvent.tab());
      expect(getByRole('button', { name: 'After' })).toHaveFocus();
    });

    it('is not focusable when `disableExpand` is set', () => {
      const { getByRole } = render(
        <EuiAvatarGroup legend="People" disableExpand>
          {avatars}
        </EuiAvatarGroup>
      );

      expect(getByRole('group')).not.toHaveAttribute('tabindex');
    });

    it('is not focusable when a child is already focusable', async () => {
      const { getByRole } = render(
        <EuiAvatarGroup legend="People">
          <EuiLink href="#">
            <EuiAvatar name="Raphael" />
          </EuiLink>
          <EuiAvatar name="Donatello" />
        </EuiAvatarGroup>
      );

      expect(getByRole('group')).not.toHaveAttribute('tabindex');

      await act(() => userEvent.tab());
      expect(getByRole('link')).toHaveFocus();
    });
  });

  describe('Escape', () => {
    const expandRule = [
      'z-index',
      expect.any(String),
      { target: ':hover' },
    ] as const;

    it('collapses the focused stack until focus leaves', async () => {
      const { getByRole } = render(
        <>
          <EuiAvatarGroup legend="People">{overflowingAvatars}</EuiAvatarGroup>
          <button>After</button>
        </>
      );
      const group = getByRole('group');

      await act(() => userEvent.tab());
      expect(group).toHaveStyleRule(...expandRule);

      await act(() => userEvent.keyboard('{Escape}'));
      expect(group).toHaveFocus();
      expect(group).not.toHaveStyleRule(...expandRule);

      await act(() => userEvent.tab());
      await act(() => userEvent.tab({ shift: true }));
      expect(group).toHaveFocus();
      expect(group).toHaveStyleRule(...expandRule);
    });

    it('collapses the focused stack before Escape closes the flyout', async () => {
      const onClose = jest.fn();
      const { getByRole } = render(
        <EuiFlyout aria-label="Details" onClose={onClose}>
          <EuiAvatarGroup legend="People">{avatars}</EuiAvatarGroup>
        </EuiFlyout>
      );
      const group = getByRole('group', { name: 'People' });

      act(() => group.focus());
      await act(() => userEvent.keyboard('{Escape}'));

      expect(group).toHaveFocus();
      expect(group).not.toHaveStyleRule(...expandRule);
      expect(onClose).not.toHaveBeenCalled();

      await act(() => userEvent.keyboard('{Escape}'));

      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it('lets the first Escape close the flyout when there is only one item', async () => {
      const onClose = jest.fn();
      const { getByRole } = render(
        <EuiFlyout aria-label="Details" onClose={onClose}>
          <EuiAvatarGroup legend="People">
            <EuiLink href="#">
              <EuiAvatar name="Raphael" />
            </EuiLink>
          </EuiAvatarGroup>
        </EuiFlyout>
      );
      const link = getByRole('link', { name: 'Raphael' });

      act(() => link.focus());
      expect(link).toHaveFocus();
      await act(() => userEvent.keyboard('{Escape}'));

      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it('collapses the focused stack before Escape closes the modal', async () => {
      const onClose = jest.fn();
      const { getByRole } = render(
        <EuiModal aria-label="Details" onClose={onClose}>
          <EuiAvatarGroup legend="People">{avatars}</EuiAvatarGroup>
        </EuiModal>
      );
      const group = getByRole('group', { name: 'People' });

      act(() => group.focus());
      await act(() => userEvent.keyboard('{Escape}'));

      expect(group).toHaveFocus();
      expect(group).not.toHaveStyleRule(...expandRule);
      expect(onClose).not.toHaveBeenCalled();

      await act(() => userEvent.keyboard('{Escape}'));

      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it('collapses the focused stack before Escape closes the popover', async () => {
      const closePopover = jest.fn();
      const { getByRole } = render(
        <EuiPopover
          aria-label="Details"
          button={<button>Toggle</button>}
          isOpen
          closePopover={closePopover}
        >
          <EuiAvatarGroup legend="People">{avatars}</EuiAvatarGroup>
        </EuiPopover>
      );
      await waitForEuiPopoverOpen();
      const group = getByRole('group', { name: 'People' });

      act(() => group.focus());
      await act(() => userEvent.keyboard('{Escape}'));

      expect(group).not.toHaveStyleRule(...expandRule);
      expect(closePopover).not.toHaveBeenCalled();

      await act(() => userEvent.keyboard('{Escape}'));

      expect(closePopover).toHaveBeenCalledTimes(1);
    });

    it('still calls `onKeyDown` and `onBlur`', async () => {
      const onKeyDown = jest.fn();
      const onBlur = jest.fn();
      const { getByRole } = render(
        <EuiAvatarGroup legend="People" onKeyDown={onKeyDown} onBlur={onBlur}>
          {avatars}
        </EuiAvatarGroup>
      );

      await act(() => userEvent.tab());
      await act(() => userEvent.keyboard('{Escape}'));
      await act(() => userEvent.tab());

      expect(onKeyDown).toHaveBeenCalledWith(
        expect.objectContaining({ key: 'Escape' })
      );
      expect(onBlur).toHaveBeenCalledTimes(1);
      expect(getByRole('group')).toHaveStyleRule(...expandRule);
    });
  });

  describe('accessible names', () => {
    it('gives each avatar its own name, including disabled ones', () => {
      const { getAllByRole } = render(
        <EuiAvatarGroup legend="People" max={3} total={10}>
          <EuiAvatar name="Raphael" />
          <EuiAvatar name="Donatello" isDisabled />
        </EuiAvatarGroup>
      );

      expect(
        getAllByRole('img').map((img) => img.getAttribute('aria-label'))
      ).toEqual(['Raphael', 'Donatello', '8 more']);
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

    it('ignores a total lower than the number of child avatars', () => {
      const { getByRole } = render(
        <EuiAvatarGroup legend="People" max={2} total={1}>
          {avatars}
        </EuiAvatarGroup>
      );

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
    it.each([
      [99, '+99'],
      [100, '99+'],
    ])(
      'formats the overflow badge for %i remaining avatars',
      (count, label) => {
        const { getByTestSubject } = render(
          <EuiAvatarGroup legend="People" total={count + 1}>
            <EuiAvatar name="Raphael" />
          </EuiAvatarGroup>
        );
        const badge = getByTestSubject('euiAvatarGroup-surplus');

        expect(badge).toHaveTextContent(label);
        expect(badge).toHaveAccessibleName(`${count} more`);
      }
    );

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
