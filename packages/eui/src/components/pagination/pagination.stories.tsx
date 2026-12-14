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

export const Documentation: Story = {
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
