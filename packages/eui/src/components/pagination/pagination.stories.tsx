/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { FunctionComponent, useEffect, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { enableFunctionToggleControls } from '../../../.storybook/utils';
import { EuiPagination, EuiPaginationProps } from './pagination';
import { EuiButtonEmpty } from '../button';
import { EuiBasicTable } from '../basic_table';
import { EuiContextMenuItem, EuiContextMenuPanel } from '../context_menu';
import { EuiFlexGroup, EuiFlexItem } from '../flex';
import { EuiLoadingSpinner } from '../loading';
import { EuiPanel } from '../panel';
import { EuiPopover } from '../popover';
import { EuiText } from '../text';

const meta: Meta<EuiPaginationProps> = {
  title: 'Navigation/EuiPagination/EuiPagination',
  component: EuiPagination,
  args: {
    activePage: 0,
    pageCount: 1,
    responsive: ['xs', 's'],
    compressed: false,
  },
};
enableFunctionToggleControls(meta, ['onPageClick']);

export default meta;
type Story = StoryObj<EuiPaginationProps>;

export const Playground: Story = {
  args: {
    activePage: 5,
    pageCount: 10,
  },
  render: (args) => <StatefulPagination {...args} />,
};

const StatefulPagination: FunctionComponent<EuiPaginationProps> = ({
  activePage: _activePage,
  onPageClick,
  ...args
}) => {
  const [activePage, setActivePage] = useState(_activePage);

  useEffect(() => {
    setActivePage(_activePage);
  }, [_activePage]);

  return (
    <EuiPagination
      {...args}
      activePage={activePage}
      onPageClick={(page) => {
        setActivePage(page);
        onPageClick?.(page);
      }}
    />
  );
};

export const Basic: Story = {
  args: { compressed: false, pageCount: 22 },
  argTypes: {
    compressed: { control: 'boolean' },
    pageCount: { control: 'number' },
  },
  render: function Render({ compressed, pageCount }: EuiPaginationProps) {
    const [activePage, setActivePage] = useState(0);

    return (
      <EuiPagination
        activePage={activePage}
        aria-label="Many pages example"
        compressed={compressed}
        onPageClick={setActivePage}
        pageCount={pageCount}
      />
    );
  },
  parameters: { vrt: { skip: true } },
};

export const FewPages: Story = {
  render: function Render() {
    const [activePage, setActivePage] = useState(0);

    return (
      <EuiPagination
        activePage={activePage}
        aria-label="Few pages example"
        onPageClick={setActivePage}
        pageCount={3}
      />
    );
  },
  parameters: { vrt: { skip: true } },
};

export const Centered: Story = {
  render: function Render() {
    const [activePage, setActivePage] = useState(0);

    return (
      <EuiFlexGroup justifyContent="spaceAround">
        <EuiFlexItem grow={false}>
          <EuiPagination
            activePage={activePage}
            aria-label="Centered pagination example"
            onPageClick={setActivePage}
            pageCount={10}
          />
        </EuiFlexItem>
      </EuiFlexGroup>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const Compressed: Story = {
  render: function Render() {
    const [activePage, setActivePage] = useState(0);

    return (
      <EuiPagination
        activePage={activePage}
        aria-label="Compressed pagination example"
        compressed
        onPageClick={setActivePage}
        pageCount={22}
      />
    );
  },
  parameters: { vrt: { skip: true } },
};

export const IndeterminatePageCount: Story = {
  render: function Render() {
    const [activePage, setActivePage] = useState(0);

    return (
      <EuiPagination
        activePage={activePage}
        aria-label="Indeterminate pagination example"
        onPageClick={setActivePage}
        pageCount={0}
      />
    );
  },
  parameters: { vrt: { skip: true } },
};

export const RowsPerPage: Story = {
  render: function Render() {
    const [isPopoverOpen, setIsPopoverOpen] = useState(false);
    const [activePage, setActivePage] = useState(0);
    const [rowSize, setRowSize] = useState(50);

    const closePopover = () => setIsPopoverOpen(false);

    const items = [10, 20, 50].map((size) => (
      <EuiContextMenuItem
        key={size}
        icon={size === rowSize ? 'check' : 'empty'}
        onClick={() => {
          closePopover();
          setRowSize(size);
        }}
      >
        {size} rows
      </EuiContextMenuItem>
    ));

    return (
      <EuiFlexGroup
        alignItems="center"
        justifyContent="spaceBetween"
        responsive={false}
        wrap
      >
        <EuiFlexItem grow={false}>
          <EuiPopover
            aria-label="Rows per page"
            button={
              <EuiButtonEmpty
                color="text"
                iconSide="right"
                iconType="chevronSingleDown"
                onClick={() => setIsPopoverOpen((isOpen) => !isOpen)}
                size="xs"
              >
                Rows per page: {rowSize}
              </EuiButtonEmpty>
            }
            closePopover={closePopover}
            isOpen={isPopoverOpen}
            panelPaddingSize="none"
          >
            <EuiContextMenuPanel items={items} />
          </EuiPopover>
        </EuiFlexItem>
        <EuiFlexItem grow={false}>
          <EuiPagination
            activePage={activePage}
            aria-label="Custom pagination example"
            onPageClick={setActivePage}
            pageCount={10}
          />
        </EuiFlexItem>
      </EuiFlexGroup>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const RowsPerPageWithShowAll: Story = {
  render: (_args: EuiPaginationProps) => (
    <EuiFlexGroup alignItems="flexStart" direction="column" gutterSize="s">
      <EuiButtonEmpty
        color="text"
        iconSide="right"
        iconType="chevronSingleDown"
        size="xs"
      >
        Rows per page: 10
      </EuiButtonEmpty>
      <EuiPanel hasShadow paddingSize="none">
        <EuiContextMenuItem icon="check">10 rows</EuiContextMenuItem>
        <EuiContextMenuItem icon="empty">20 rows</EuiContextMenuItem>
        <EuiContextMenuItem icon="empty">All rows</EuiContextMenuItem>
      </EuiPanel>
    </EuiFlexGroup>
  ),
  parameters: { vrt: { skip: true } },
};

export const RowsPerPageTooManyOptions: Story = {
  render: (_args: EuiPaginationProps) => (
    <EuiFlexGroup alignItems="flexStart" direction="column" gutterSize="s">
      <EuiButtonEmpty
        color="text"
        iconSide="right"
        iconType="chevronSingleDown"
        size="xs"
      >
        Rows per page: 10
      </EuiButtonEmpty>
      <EuiPanel hasShadow paddingSize="none">
        <EuiContextMenuItem icon="check">10 rows</EuiContextMenuItem>
        <EuiContextMenuItem icon="empty">15 rows</EuiContextMenuItem>
        <EuiContextMenuItem icon="empty">20 rows</EuiContextMenuItem>
        <EuiContextMenuItem icon="empty">30 rows</EuiContextMenuItem>
        <EuiContextMenuItem icon="empty">50 rows</EuiContextMenuItem>
      </EuiPanel>
    </EuiFlexGroup>
  ),
  parameters: { vrt: { skip: true } },
};

export const LoadMoreAction: Story = {
  render: (_args: EuiPaginationProps) => (
    <EuiFlexGroup alignItems="flexStart" direction="column" gutterSize="s">
      <EuiBasicTable
        columns={[
          { field: 'name', name: 'Name' },
          { field: 'size', name: 'Size' },
        ]}
        items={[
          { name: 'access.log', size: '2 MB' },
          { name: 'error.log', size: '340 KB' },
          { name: 'audit.log', size: '1 MB' },
          { name: 'slow.log', size: '96 KB' },
        ]}
        tableCaption="Log files"
      />
      <EuiButtonEmpty iconType="refresh" size="s">
        Load more
      </EuiButtonEmpty>
    </EuiFlexGroup>
  ),
  parameters: { vrt: { skip: true } },
};

export const InfiniteScroll: Story = {
  render: (_args: EuiPaginationProps) => (
    <EuiFlexGroup alignItems="flexStart" direction="column" gutterSize="s">
      <EuiBasicTable
        columns={[
          { field: 'name', name: 'Name' },
          { field: 'size', name: 'Size' },
        ]}
        items={[
          { name: 'access.log', size: '2 MB' },
          { name: 'error.log', size: '340 KB' },
          { name: 'audit.log', size: '1 MB' },
          { name: 'slow.log', size: '96 KB' },
        ]}
        tableCaption="Log files"
      />
      <EuiText color="subdued" size="s">
        <EuiLoadingSpinner size="m" /> Loading more
      </EuiText>
    </EuiFlexGroup>
  ),
  parameters: { vrt: { skip: true } },
};
