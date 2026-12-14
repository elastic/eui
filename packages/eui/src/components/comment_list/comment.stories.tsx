/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { EuiAvatar } from '../avatar';
import { EuiButtonIcon } from '../button';
import { EuiContextMenu, EuiContextMenuProps } from '../context_menu';
import { EuiPopover } from '../popover';
import { EuiToolTip } from '../tool_tip';

import { EuiComment, EuiCommentProps } from './comment';
import { EuiCommentList } from './comment_list';

/**
 * Shared comment story utils/arg types
 */

export const _eventColorArgType = {
  options: [
    undefined,
    'subdued',
    'transparent',
    'plain',
    'highlighted',
    'warning',
    'danger',
    'success',
    'primary',
    'accent',
  ],
  control: { type: 'radio' },
} as const;
export const _actionsExampleArgType = {
  control: 'radio',
  options: ['Example action', 'No actions'],
  mapping: {
    'Example action': (
      <EuiButtonIcon
        title="Custom action"
        aria-label="Custom action"
        color="text"
        iconType="copy"
      />
    ),
    'No actions': null,
  },
  defaultValue: 'Example action',
} as const;

/**
 * Rendered stories
 */

const meta: Meta<EuiCommentProps> = {
  title: 'Display/EuiComment/EuiComment',
  component: EuiComment,
  argTypes: {
    eventColor: _eventColorArgType,
    actions: _actionsExampleArgType,
  },
  excludeStories: /^_/, // Do not render the shared argTypes as stories
};

export default meta;
type Story = StoryObj<EuiCommentProps>;

export const Playground: Story = {
  args: {
    username: 'User',
    timelineAvatar: 'user',
    event: 'posted',
    eventIcon: 'pencil',
    timestamp: 'on Jan 1, 2020',
    actions: 'Example action',
    children: 'A user message or any custom component',
  },
};

export const Documentation: Story = {
  args: { eventColor: 'subdued' },
  argTypes: {
    eventColor: {
      control: 'select',
      options: [
        'subdued',
        'transparent',
        'plain',
        'highlighted',
        'warning',
        'danger',
        'success',
        'primary',
        'accent',
      ],
    },
  },
  render: ({ eventColor }: EuiCommentProps) => (
    <EuiCommentList aria-label="Comment example">
      <EuiComment
        event="added a comment"
        eventColor={eventColor}
        timelineAvatarAriaLabel="Jane Doe"
        timestamp="on Jan 1, 2020"
        username="janed"
      >
        Phishing emails have been on the rise since February
      </EuiComment>
    </EuiCommentList>
  ),
  parameters: { vrt: { skip: true } },
};

export const DocumentationActions: Story = {
  render: function Render(_args: EuiCommentProps) {
    const [isPopoverOpen, setIsPopoverOpen] = useState(false);

    const panels: EuiContextMenuProps['panels'] = [
      {
        id: 0,
        items: [
          {
            name: 'Edit',
            icon: 'pencil',
            onClick: () => setIsPopoverOpen(false),
          },
          {
            name: 'Delete',
            icon: 'trash',
            color: 'danger',
            onClick: () => setIsPopoverOpen(false),
          },
        ],
      },
    ];

    return (
      <EuiCommentList aria-label="Comment example">
        <EuiComment
          actions={
            <EuiPopover
              aria-label="Comment actions"
              button={
                <EuiToolTip content="Comment actions" disableScreenReaderOutput>
                  <EuiButtonIcon
                    aria-label="Comment actions"
                    iconType="ellipsis"
                    onClick={() => setIsPopoverOpen(!isPopoverOpen)}
                  />
                </EuiToolTip>
              }
              isOpen={isPopoverOpen}
              closePopover={() => setIsPopoverOpen(false)}
              panelPaddingSize="none"
            >
              <EuiContextMenu initialPanelId={0} panels={panels} />
            </EuiPopover>
          }
          event="added a comment"
          timelineAvatarAriaLabel="Jane Doe"
          timestamp="on Jan 1, 2020"
          username="janed"
        >
          Phishing emails have been on the rise since February
        </EuiComment>
      </EuiCommentList>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const CommentTypes: Story = {
  render: (_args: EuiCommentProps) => (
    <EuiCommentList aria-label="Comment types">
      <EuiComment
        event="added a comment"
        timelineAvatarAriaLabel="Jane Doe"
        timestamp="on Jan 1, 2020"
        username="janed"
      >
        A regular comment has children.
      </EuiComment>
      <EuiComment
        event="pushed incident X0Z235"
        eventColor="danger"
        timelineAvatar="dot"
        timelineAvatarAriaLabel="System"
        timestamp="on Jan 3, 2020"
        username="system"
      />
      <EuiComment timelineAvatarAriaLabel="Pancho Pérez" username="pancho1">
        A custom comment has only a username and children.
      </EuiComment>
    </EuiCommentList>
  ),
  parameters: { vrt: { skip: true } },
};

export const TimelineAvatars: Story = {
  render: (_args: EuiCommentProps) => (
    <EuiCommentList aria-label="Timeline avatars">
      <EuiComment
        event="is using the default avatar"
        timelineAvatarAriaLabel="Andre Diaz"
        username="andred"
      />
      <EuiComment
        event="is using an icon type"
        timelineAvatar="dot"
        timelineAvatarAriaLabel="System"
        username="system"
      />
      <EuiComment
        event="is using a custom avatar"
        timelineAvatar={<EuiAvatar name="Cat" />}
        timelineAvatarAriaLabel="Cat"
        username="cat"
      />
    </EuiCommentList>
  ),
  parameters: { vrt: { skip: true } },
};
