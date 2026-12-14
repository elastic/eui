/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { action } from 'storybook/actions';

import { EuiKeyPadMenu, EuiKeyPadMenuProps } from './key_pad_menu';
import { EuiKeyPadMenuItem, EuiKeyPadMenuItemProps } from './key_pad_menu_item';
import { EuiIcon } from '../icon';

const meta: Meta<EuiKeyPadMenuProps> = {
  title: 'Navigation/EuiKeyPadMenu/EuiKeyPadMenu',
  component: EuiKeyPadMenu,
};

export default meta;
type Story = StoryObj<EuiKeyPadMenuProps>;

const onChange = action('onChange');

const StatefulKeyPadMenu = (
  props: EuiKeyPadMenuProps & { checkableType: 'single' | 'multi' }
) => {
  const { children, checkableType, ...rest } = props;
  const firstItem = Array.isArray(children) ? children[0] : children;
  const firstItemId: string = firstItem.props?.id ?? '';

  const [selectedItem, setSelectedItem] = useState(firstItemId);
  const [selectedItems, setSelectedItems] = useState([firstItemId]);

  const handleOnChange = (id: string) => {
    if (checkableType === 'single') {
      setSelectedItem(id);
    } else {
      setSelectedItems((selectedItems): string[] => {
        if (selectedItems.includes(id)) {
          return selectedItems.filter((itemId) => itemId !== id);
        }

        return [...selectedItems, id];
      });
    }
  };

  return (
    <EuiKeyPadMenu {...rest}>
      {React.Children.map(children, (child) => {
        if (!child) return null;

        return (
          React.isValidElement(child) &&
          React.cloneElement(child, {
            onChange: (args: any) => {
              handleOnChange(child.props.id);
              onChange(args);
            },
            isSelected:
              checkableType === 'single'
                ? selectedItem === child.props.id
                : selectedItems.includes(child.props.id),
          } as Partial<EuiKeyPadMenuItemProps>)
        );
      })}
    </EuiKeyPadMenu>
  );
};

export const Playground: Story = {
  args: {
    children: [
      <EuiKeyPadMenuItem label="Dashboard">
        <EuiIcon type="dashboardApp" size="l" aria-hidden={true} />
      </EuiKeyPadMenuItem>,
      <EuiKeyPadMenuItem label="Canvas">
        <EuiIcon type="canvasApp" size="l" aria-hidden={true} />
      </EuiKeyPadMenuItem>,
      <EuiKeyPadMenuItem label="Lens">
        <EuiIcon type="lensApp" size="l" aria-hidden={true} />
      </EuiKeyPadMenuItem>,
      <EuiKeyPadMenuItem label="Visualize">
        <EuiIcon type="visualizeApp" size="l" aria-hidden={true} />
      </EuiKeyPadMenuItem>,
      <EuiKeyPadMenuItem label="Graph">
        <EuiIcon type="graphApp" size="l" aria-hidden={true} />
      </EuiKeyPadMenuItem>,
      <EuiKeyPadMenuItem label="Advanced Settings">
        <EuiIcon type="advancedSettingsApp" size="l" aria-hidden={true} />
      </EuiKeyPadMenuItem>,
    ],
  },
};

export const Documentation: Story = {
  render: (_args: EuiKeyPadMenuProps) => (
    <EuiKeyPadMenu>
      <EuiKeyPadMenuItem label="Dashboard">
        <EuiIcon type="dashboardApp" size="l" aria-hidden={true} />
      </EuiKeyPadMenuItem>
      <EuiKeyPadMenuItem label="Canvas">
        <EuiIcon type="canvasApp" size="l" aria-hidden={true} />
      </EuiKeyPadMenuItem>
      <EuiKeyPadMenuItem label="Lens" isSelected>
        <EuiIcon type="lensApp" size="l" aria-hidden={true} />
      </EuiKeyPadMenuItem>
      <EuiKeyPadMenuItem label="Graph">
        <EuiIcon type="graphApp" size="l" aria-hidden={true} />
      </EuiKeyPadMenuItem>
    </EuiKeyPadMenu>
  ),
  parameters: { vrt: { skip: true } },
};

export const DocumentationItems: Story = {
  render: function Render(_args: EuiKeyPadMenuProps) {
    const [selected, setSelected] = useState('lens');

    return (
      <EuiKeyPadMenu>
        <EuiKeyPadMenuItem
          label="Dashboard"
          isSelected={selected === 'dashboard'}
          onClick={() => setSelected('dashboard')}
        >
          <EuiIcon type="dashboardApp" size="l" aria-hidden={true} />
        </EuiKeyPadMenuItem>
        <EuiKeyPadMenuItem
          label="Lens"
          isSelected={selected === 'lens'}
          onClick={() => setSelected('lens')}
        >
          <EuiIcon type="lensApp" size="l" aria-hidden={true} />
        </EuiKeyPadMenuItem>
        <EuiKeyPadMenuItem label="Elastic" href="https://www.elastic.co">
          <EuiIcon type="logoElastic" size="l" aria-hidden={true} />
        </EuiKeyPadMenuItem>
        <EuiKeyPadMenuItem label="Graph" isDisabled>
          <EuiIcon type="graphApp" size="l" aria-hidden={true} />
        </EuiKeyPadMenuItem>
      </EuiKeyPadMenu>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const DocumentationBeta: Story = {
  render: (_args: EuiKeyPadMenuProps) => (
    <EuiKeyPadMenu>
      <EuiKeyPadMenuItem label="No beta">
        <EuiIcon type="textStrike" size="l" aria-hidden={true} />
      </EuiKeyPadMenuItem>
      <EuiKeyPadMenuItem
        label="Beta"
        betaBadgeLabel="Beta"
        betaBadgeTooltipContent="This module is not GA. Please help us by reporting any bugs."
        betaBadgeIconType="beta"
      >
        <EuiIcon type="textBold" size="l" aria-hidden={true} />
      </EuiKeyPadMenuItem>
      <EuiKeyPadMenuItem
        label="External"
        betaBadgeLabel="External"
        betaBadgeTooltipContent="This module is an external app."
        betaBadgeIconType="external"
      >
        <EuiIcon type="code" size="l" aria-hidden={true} />
      </EuiKeyPadMenuItem>
    </EuiKeyPadMenu>
  ),
  parameters: { vrt: { skip: true } },
};

export const DocumentationCheckable: Story = {
  render: function Render(_args: EuiKeyPadMenuProps) {
    const [selected, setSelected] = useState('lens');

    return (
      <EuiKeyPadMenu checkable={{ legend: 'Choose an app' }}>
        <EuiKeyPadMenuItem
          id="dashboard"
          label="Dashboard"
          checkable="single"
          name="app"
          isSelected={selected === 'dashboard'}
          onChange={setSelected}
        >
          <EuiIcon type="dashboardApp" size="l" aria-hidden={true} />
        </EuiKeyPadMenuItem>
        <EuiKeyPadMenuItem
          id="lens"
          label="Lens"
          checkable="single"
          name="app"
          isSelected={selected === 'lens'}
          onChange={setSelected}
        >
          <EuiIcon type="lensApp" size="l" aria-hidden={true} />
        </EuiKeyPadMenuItem>
        <EuiKeyPadMenuItem
          id="graph"
          label="Graph"
          checkable="single"
          name="app"
          isSelected={selected === 'graph'}
          onChange={setSelected}
        >
          <EuiIcon type="graphApp" size="l" aria-hidden={true} />
        </EuiKeyPadMenuItem>
      </EuiKeyPadMenu>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const CheckableSingle: Story = {
  args: {
    children: [
      <EuiKeyPadMenuItem
        id="keyPadMenuItem-0"
        label="Dashboard"
        checkable="single"
        name="single-checkable-radio"
        onChange={onChange}
      >
        <EuiIcon type="dashboardApp" size="l" aria-hidden={true} />
      </EuiKeyPadMenuItem>,
      <EuiKeyPadMenuItem
        id="keyPadMenuItem-1"
        label="Canvas"
        checkable="single"
        name="single-checkable-radio"
        onChange={onChange}
        isSelected
      >
        <EuiIcon type="canvasApp" size="l" aria-hidden={true} />
      </EuiKeyPadMenuItem>,
      <EuiKeyPadMenuItem
        id="keyPadMenuItem-2"
        label="Lens"
        checkable="single"
        name="single-checkable-radio"
        onChange={onChange}
      >
        <EuiIcon type="lensApp" size="l" aria-hidden={true} />
      </EuiKeyPadMenuItem>,
      <EuiKeyPadMenuItem
        id="keyPadMenuItem-3"
        label="Visualize"
        checkable="single"
        name="single-checkable-radio"
        isDisabled
        onChange={onChange}
      >
        <EuiIcon type="visualizeApp" size="l" aria-hidden={true} />
      </EuiKeyPadMenuItem>,
      <EuiKeyPadMenuItem
        id="keyPadMenuItem-4"
        label="Graph"
        checkable="single"
        name="single-checkable-radio"
        onChange={onChange}
      >
        <EuiIcon type="graphApp" size="l" aria-hidden={true} />
      </EuiKeyPadMenuItem>,
      <EuiKeyPadMenuItem
        id="keyPadMenuItem-5"
        label="Advanced Settings"
        checkable="single"
        name="single-checkable-radio"
        onChange={onChange}
      >
        <EuiIcon type="advancedSettingsApp" size="l" aria-hidden={true} />
      </EuiKeyPadMenuItem>,
    ],
    checkable: {
      legend: 'Single checkable EuiKeyPadMenu',
    },
  },
  render: (args) => <StatefulKeyPadMenu {...args} checkableType="single" />,
};

export const CheckableMulti: Story = {
  args: {
    children: [
      <EuiKeyPadMenuItem
        id="keyPadMenuItem-0"
        label="Dashboard"
        checkable="multi"
        onChange={onChange}
      >
        <EuiIcon type="dashboardApp" size="l" aria-hidden={true} />
      </EuiKeyPadMenuItem>,
      <EuiKeyPadMenuItem
        id="keyPadMenuItem-1"
        label="Canvas"
        checkable="multi"
        onChange={onChange}
        isSelected
      >
        <EuiIcon type="canvasApp" size="l" aria-hidden={true} />
      </EuiKeyPadMenuItem>,
      <EuiKeyPadMenuItem
        id="keyPadMenuItem-2"
        label="Lens"
        checkable="multi"
        onChange={onChange}
      >
        <EuiIcon type="lensApp" size="l" aria-hidden={true} />
      </EuiKeyPadMenuItem>,
      <EuiKeyPadMenuItem
        id="keyPadMenuItem-3"
        label="Visualize"
        checkable="multi"
        isDisabled
        onChange={onChange}
      >
        <EuiIcon type="visualizeApp" size="l" aria-hidden={true} />
      </EuiKeyPadMenuItem>,
      <EuiKeyPadMenuItem
        id="keyPadMenuItem-4"
        label="Graph"
        checkable="multi"
        onChange={onChange}
      >
        <EuiIcon type="graphApp" size="l" aria-hidden={true} />
      </EuiKeyPadMenuItem>,
      <EuiKeyPadMenuItem
        id="keyPadMenuItem-5"
        label="Advanced Settings"
        checkable="multi"
        onChange={onChange}
      >
        <EuiIcon type="advancedSettingsApp" size="l" aria-hidden={true} />
      </EuiKeyPadMenuItem>,
    ],
    checkable: {
      legend: 'Multi checkable EuiKeyPadMenu',
    },
  },
  render: (args) => <StatefulKeyPadMenu {...args} checkableType="multi" />,
};

export const HighContrast: Story = {
  tags: ['vrt-only'],
  globals: { highContrastMode: true },
  args: {
    children: [
      <EuiKeyPadMenuItem label="Button" autoFocus>
        <EuiIcon type="grid" size="l" aria-hidden={true} />
      </EuiKeyPadMenuItem>,
      <EuiKeyPadMenuItem label="Link" href="#">
        <EuiIcon type="link" size="l" aria-hidden={true} />
      </EuiKeyPadMenuItem>,
      <EuiKeyPadMenuItem
        label="Badge"
        betaBadgeLabel="External"
        betaBadgeTooltipContent="This module is an external app."
        betaBadgeIconType="external"
      >
        <EuiIcon type="beta" size="l" aria-hidden={true} />
      </EuiKeyPadMenuItem>,
      <EuiKeyPadMenuItem label="Selected" isSelected>
        <EuiIcon type="faceHappy" size="l" aria-hidden={true} />
      </EuiKeyPadMenuItem>,
      <EuiKeyPadMenuItem label="Disabled" isDisabled>
        <EuiIcon type="faceSad" size="l" aria-hidden={true} />
      </EuiKeyPadMenuItem>,
      <EuiKeyPadMenuItem
        label="Selected and disabled"
        isSelected
        isDisabled
        href="#"
      >
        <EuiIcon type="faceNeutral" size="l" aria-hidden={true} />
      </EuiKeyPadMenuItem>,
    ],
  },
};
