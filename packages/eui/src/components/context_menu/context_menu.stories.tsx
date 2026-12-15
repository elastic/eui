/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { css } from '@emotion/react';

import { VRT_SELECTORS, playDecorator } from '../../../.storybook/vrt';
import { within } from '../../../.storybook/test';
import { logicalCSS, useEuiScrollBar } from '../../global_styling';
import { EuiPopover } from '../popover';
import { EuiButton, EuiButtonEmpty } from '../button';
import { EuiIcon } from '../icon';
import { EuiSpacer } from '../spacer';

import { EuiContextMenu, EuiContextMenuProps } from './context_menu';
import { EuiContextMenuPanelTitle } from './context_menu_panel_title';
import { EuiPanel } from '../panel';
import { EuiHorizontalRule } from '../horizontal_rule';
import { EuiText } from '../text';
import { EuiContextMenuPanel } from './context_menu_panel';
import { EuiContextMenuItem } from './context_menu_item';

const meta: Meta<EuiContextMenuProps> = {
  title: 'Navigation/EuiContextMenu/EuiContextMenu',
  component: EuiContextMenu,
};

export default meta;
type Story = StoryObj<EuiContextMenuProps>;

const noop = () => {};

const panels: EuiContextMenuProps['panels'] = [
  {
    id: 0,
    title: 'This is a context menu',
    items: [
      {
        name: 'Handle an onClick',
        icon: 'magnify',
        onClick: noop,
      },
      {
        name: 'Go to a link',
        icon: 'user',
        href: 'http://elastic.co',
        target: '_blank',
      },
      {
        name: 'Nest panels',
        icon: 'wrench',
        panel: 1,
      },
      {
        name: 'Add a tooltip',
        icon: 'document',
        toolTipContent: 'Optional content for a tooltip',
        toolTipProps: {
          title: 'Optional tooltip title',
          position: 'right',
        },
        onClick: noop,
      },
      {
        name: 'Use an app icon',
        icon: 'visualizeApp',
        onClick: noop,
      },
      {
        name: 'Pass an icon as a component to customize it',
        icon: (
          <EuiIcon type="trash" size="m" color="danger" aria-hidden={true} />
        ),
        onClick: noop,
      },
      {
        name: 'Disabled option',
        icon: 'user',
        toolTipContent: 'For reasons, this item is disabled',
        toolTipProps: { position: 'right' },
        disabled: true,
        onClick: noop,
      },
    ],
  },
  {
    id: 1,
    initialFocusedItemIndex: 1,
    title: 'Nest panels',
    items: [
      {
        name: 'PDF reports',
        icon: 'user',
        onClick: noop,
      },
      {
        name: 'Embed code',
        icon: 'user',
        panel: 2,
      },
      {
        isSeparator: true,
      },
      {
        renderItem: () => (
          <EuiContextMenuPanelTitle
            component="h3"
            title="Custom rendered subtitle"
          />
        ),
      },
      {
        name: 'Permalinks',
        icon: 'user',
        onClick: noop,
      },
    ],
  },
  {
    id: 2,
    title: 'Embed code',
    content: (
      <div style={{ padding: 16 }}>
        <EuiButton fill>I'm custom content!</EuiButton>
      </div>
    ),
  },
];

export const Playground: Story = {
  args: {
    initialPanelId: 0,
    panels,
  },
};

export const InPopover: Story = {
  play: playDecorator(async ({ canvasElement }) => {
    await within(canvasElement).waitForEuiPopoverVisible();
  }),
  parameters: {
    vrt: {
      selector: VRT_SELECTORS.portal,
    },
  },
  args: {
    initialPanelId: 0,
    panels,
  },
  render: function Render(args) {
    const [isPopoverOpen, setIsPopoverOpen] = useState(true);

    return (
      <EuiPopover
        button={
          <EuiButton onClick={() => setIsPopoverOpen(!isPopoverOpen)}>
            Toggle context menu in popover
          </EuiButton>
        }
        isOpen={isPopoverOpen}
        closePopover={() => {
          setIsPopoverOpen(false);
        }}
        panelPaddingSize="none"
        anchorPosition="downLeft"
      >
        <EuiContextMenu {...args} />
      </EuiPopover>
    );
  },
};

export const ScrollableList: Story = {
  play: playDecorator(async ({ canvasElement }) => {
    await within(canvasElement).waitForEuiPopoverVisible();
  }),
  parameters: {
    vrt: {
      selector: VRT_SELECTORS.portal,
    },
  },
  args: {
    initialPanelId: 0,
    panels,
    height: 200,
  },
  render: function Render(args) {
    const [isPopoverOpen, setIsPopoverOpen] = useState(true);

    return (
      <>
        <EuiContextMenu {...args} />
        <EuiSpacer size="xl" />
        <EuiPopover
          button={
            <EuiButton onClick={() => setIsPopoverOpen(!isPopoverOpen)}>
              Toggle popover
            </EuiButton>
          }
          isOpen={isPopoverOpen}
          closePopover={() => {
            setIsPopoverOpen(false);
          }}
          panelPaddingSize="none"
          anchorPosition="downCenter"
        >
          <EuiContextMenu {...args} />
        </EuiPopover>
      </>
    );
  },
};

export const InScrollablePopover: Story = {
  play: playDecorator(async ({ canvasElement }) => {
    await within(canvasElement).waitForEuiPopoverVisible();
  }),
  parameters: {
    vrt: {
      selector: VRT_SELECTORS.portal,
    },
  },
  globals: {
    colorMode: 'dark',
  },
  args: {
    initialPanelId: 0,
    panels,
  },
  render: function Render(args) {
    const [isPopoverOpen, setIsPopoverOpen] = useState(true);

    return (
      <EuiPopover
        button={
          <EuiButton onClick={() => setIsPopoverOpen(!isPopoverOpen)}>
            Toggle context menu in popover
          </EuiButton>
        }
        isOpen={isPopoverOpen}
        closePopover={() => {
          setIsPopoverOpen(false);
        }}
        panelPaddingSize="none"
        anchorPosition="downLeft"
      >
        <div
          css={css`
            ${logicalCSS('max-height', '250px')}
            ${useEuiScrollBar()};
            ${/* eslint-disable-next-line local/css-logical-properties */ ''}
            overflow-y: auto;
          `}
        >
          <EuiContextMenu {...args} />
        </div>
      </EuiPopover>
    );
  },
};

export const Basic: Story = {
  parameters: {
    codeSnippet: {
      snippet: `const [isPopoverOpen, setIsPopoverOpen] = useState(false);
const closePopover = () => setIsPopoverOpen(false);

const panels = [
  {
    id: 0,
    title: 'Actions',
    items: [
      { name: 'Edit', icon: 'pencil', onClick: closePopover },
      { name: 'Share', icon: 'share', panel: 1 },
    ],
  },
  {
    id: 1,
    title: 'Share',
    items: [
      { name: 'Copy link', icon: 'copy', onClick: closePopover },
      { name: 'Embed code', icon: 'document', onClick: closePopover },
    ],
  },
];

<EuiPopover
  aria-label="Actions"
  button={
    <EuiButton onClick={() => setIsPopoverOpen(!isPopoverOpen)}>
      Actions
    </EuiButton>
  }
  isOpen={isPopoverOpen}
  closePopover={closePopover}
  panelPaddingSize="none"
  anchorPosition="downLeft"
>
  <EuiContextMenu initialPanelId={0} panels={panels} />
</EuiPopover>`,
    },
    vrt: { skip: true },
  },
  render: function Render(_args: EuiContextMenuProps) {
    const [isPopoverOpen, setIsPopoverOpen] = useState(false);
    const closePopover = () => setIsPopoverOpen(false);

    const panels: EuiContextMenuProps['panels'] = [
      {
        id: 0,
        title: 'Actions',
        items: [
          { name: 'Edit', icon: 'pencil', onClick: closePopover },
          { name: 'Share', icon: 'share', panel: 1 },
        ],
      },
      {
        id: 1,
        title: 'Share',
        items: [
          { name: 'Copy link', icon: 'copy', onClick: closePopover },
          { name: 'Embed code', icon: 'document', onClick: closePopover },
        ],
      },
    ];

    return (
      <EuiPopover
        aria-label="Actions"
        button={
          <EuiButton onClick={() => setIsPopoverOpen(!isPopoverOpen)}>
            Actions
          </EuiButton>
        }
        isOpen={isPopoverOpen}
        closePopover={closePopover}
        panelPaddingSize="none"
        anchorPosition="downLeft"
      >
        <EuiContextMenu initialPanelId={0} panels={panels} />
      </EuiPopover>
    );
  },
};

export const CustomContent: Story = {
  render: function Render(_args: EuiContextMenuProps) {
    const [isPopoverOpen, setIsPopoverOpen] = useState(false);
    const closePopover = () => setIsPopoverOpen(false);

    const panels: EuiContextMenuProps['panels'] = [
      {
        id: 0,
        title: 'Share',
        content: (
          <EuiPanel color="transparent" paddingSize="m">
            <EuiText size="s">
              <p>Copy the link to share this page.</p>
            </EuiText>
            <EuiSpacer size="s" />
            <EuiButton fill size="s" onClick={closePopover}>
              Copy link
            </EuiButton>
          </EuiPanel>
        ),
      },
    ];

    return (
      <EuiPopover
        aria-label="Share"
        button={
          <EuiButton onClick={() => setIsPopoverOpen(!isPopoverOpen)}>
            Share
          </EuiButton>
        }
        isOpen={isPopoverOpen}
        closePopover={closePopover}
        panelPaddingSize="none"
        anchorPosition="downLeft"
      >
        <EuiContextMenu initialPanelId={0} panels={panels} />
      </EuiPopover>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const SinglePanel: Story = {
  render: function Render(_args: EuiContextMenuProps) {
    const [isPopoverOpen, setIsPopoverOpen] = useState(false);
    const [rowSize, setRowSize] = useState(50);
    const closePopover = () => setIsPopoverOpen(false);

    const items = [10, 20, 50, 100].map((size) => (
      <EuiContextMenuItem
        key={size}
        icon={size === rowSize ? 'check' : 'empty'}
        aria-current={size === rowSize ? 'true' : undefined}
        onClick={() => {
          closePopover();
          setRowSize(size);
        }}
      >
        {size} rows
      </EuiContextMenuItem>
    ));

    return (
      <EuiPopover
        aria-label="Rows per page"
        button={
          <EuiButtonEmpty
            size="s"
            iconType="chevronSingleDown"
            iconSide="right"
            onClick={() => setIsPopoverOpen(!isPopoverOpen)}
          >
            Rows per page: {rowSize}
          </EuiButtonEmpty>
        }
        isOpen={isPopoverOpen}
        closePopover={closePopover}
        panelPaddingSize="none"
        anchorPosition="downLeft"
      >
        <EuiContextMenuPanel items={items} />
      </EuiPopover>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const ItemOptions: Story = {
  render: function Render(_args: EuiContextMenuProps) {
    const [isPopoverOpen, setIsPopoverOpen] = useState(false);
    const closePopover = () => setIsPopoverOpen(false);

    const panels: EuiContextMenuProps['panels'] = [
      {
        id: 0,
        items: [
          { name: 'Edit', icon: 'pencil', onClick: closePopover },
          {
            name: 'Documentation',
            icon: 'documentation',
            href: 'https://elastic.co',
            target: '_blank',
          },
          {
            name: 'Copy link',
            icon: 'copy',
            toolTipContent: 'Copies the link to your clipboard',
            toolTipProps: { position: 'right' },
            onClick: closePopover,
          },
          {
            name: 'Delete',
            icon: <EuiIcon type="trash" color="danger" aria-hidden={true} />,
            disabled: true,
            toolTipContent: 'You need permission to delete this',
            toolTipProps: { position: 'right' },
          },
        ],
      },
    ];

    return (
      <EuiPopover
        aria-label="Actions"
        button={
          <EuiButton onClick={() => setIsPopoverOpen(!isPopoverOpen)}>
            Actions
          </EuiButton>
        }
        isOpen={isPopoverOpen}
        closePopover={closePopover}
        panelPaddingSize="none"
        anchorPosition="downLeft"
      >
        <EuiContextMenu initialPanelId={0} panels={panels} />
      </EuiPopover>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const Scrollable: Story = {
  render: function Render(_args: EuiContextMenuProps) {
    const [isPopoverOpen, setIsPopoverOpen] = useState(false);
    const closePopover = () => setIsPopoverOpen(false);

    const panels: EuiContextMenuProps['panels'] = [
      {
        id: 0,
        title: 'Move to space',
        items: [
          'Default',
          'Marketing',
          'Operations',
          'Platform',
          'Security',
          'Support',
          'Finance',
          'Legal',
        ].map((name) => ({ name, icon: 'spaces', onClick: closePopover })),
      },
    ];

    return (
      <EuiPopover
        aria-label="Move to space"
        button={
          <EuiButton onClick={() => setIsPopoverOpen(!isPopoverOpen)}>
            Move to space
          </EuiButton>
        }
        isOpen={isPopoverOpen}
        closePopover={closePopover}
        panelPaddingSize="none"
        anchorPosition="downLeft"
      >
        <EuiContextMenu height={200} initialPanelId={0} panels={panels} />
      </EuiPopover>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const CustomElements: Story = {
  render: function Render(_args: EuiContextMenuProps) {
    const [isPopoverOpen, setIsPopoverOpen] = useState(false);
    const closePopover = () => setIsPopoverOpen(false);

    return (
      <EuiPopover
        aria-label="Filters"
        button={
          <EuiButton onClick={() => setIsPopoverOpen(!isPopoverOpen)}>
            Filters
          </EuiButton>
        }
        isOpen={isPopoverOpen}
        closePopover={closePopover}
        panelPaddingSize="none"
        anchorPosition="downLeft"
      >
        <EuiContextMenuPanel>
          <EuiContextMenuItem icon="filter" onClick={closePopover}>
            Add filter
          </EuiContextMenuItem>
          <EuiContextMenuItem icon="cross" onClick={closePopover}>
            Clear all filters
          </EuiContextMenuItem>
          <EuiHorizontalRule margin="none" />
          <EuiPanel color="transparent" paddingSize="m">
            <EuiText size="s">
              <p>Filters apply to every panel on this dashboard.</p>
            </EuiText>
          </EuiPanel>
        </EuiContextMenuPanel>
      </EuiPopover>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const CustomItems: Story = {
  render: function Render(_args: EuiContextMenuProps) {
    const [isPopoverOpen, setIsPopoverOpen] = useState(false);
    const closePopover = () => setIsPopoverOpen(false);

    const panels: EuiContextMenuProps['panels'] = [
      {
        id: 0,
        items: [
          { name: 'Rename', icon: 'pencil', onClick: closePopover },
          { name: 'Duplicate', icon: 'copy', onClick: closePopover },
          { isSeparator: true, margin: 'none' },
          {
            renderItem: () => <EuiContextMenuPanelTitle title="Danger zone" />,
          },
          { name: 'Delete', icon: 'trash', onClick: closePopover },
        ],
      },
    ];

    return (
      <EuiPopover
        aria-label="Actions"
        button={
          <EuiButton onClick={() => setIsPopoverOpen(!isPopoverOpen)}>
            Actions
          </EuiButton>
        }
        isOpen={isPopoverOpen}
        closePopover={closePopover}
        panelPaddingSize="none"
        anchorPosition="downLeft"
      >
        <EuiContextMenu initialPanelId={0} panels={panels} />
      </EuiPopover>
    );
  },
  parameters: { vrt: { skip: true } },
};
