/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { EuiFlexGroup, EuiFlexItem } from '../flex';
import { EuiContextMenuItem, EuiContextMenuPanel } from '../context_menu';
import { EuiFieldPassword, EuiFieldText } from '../form';
import { EuiIcon } from '../icon';
import { EuiLink } from '../link';
import { EuiPanel } from '../panel';
import { EuiPopover } from '../popover';
import { EuiSpacer } from '../spacer';
import { EuiText } from '../text';
import { EuiTitle } from '../title';
import { EuiToolTip } from '../tool_tip';

import {
  disableStorybookControls,
  enableFunctionToggleControls,
} from '../../../.storybook/utils';

import { EXTENDED_BUTTON_COLORS } from '../../global_styling';
import { EuiButton, Props as EuiButtonProps } from './button';
import { EuiButtonEmpty } from './button_empty';
import { EuiButtonIcon } from './button_icon';

const meta: Meta<EuiButtonProps> = {
  title: 'Navigation/EuiButton',
  component: EuiButton,
  argTypes: {
    iconType: { control: 'text' },
    color: { control: 'select', options: EXTENDED_BUTTON_COLORS },
    size: { control: 'select', options: ['xs', 's', 'm'] },
    fill: { control: 'boolean' },
    isLoading: { control: 'boolean' },
    // TODO: the `minWidth` prop takes many different types (bool, string, number)
    // - we should consider adding our own custom control
  },
  args: {
    // Component defaults
    element: 'button',
    type: 'button',
    color: 'primary',
    size: 'm',
    fill: false,
    iconSize: 'm',
    iconSide: 'left',
    fullWidth: false,
    isDisabled: false,
    hasAriaDisabled: false,
    isLoading: false,
    isSelected: false,
  },
};
enableFunctionToggleControls(meta, ['onClick']);

export default meta;
type Story = StoryObj<EuiButtonProps>;

export const Playground: Story = {
  args: {
    children: 'Button',
  },
};
disableStorybookControls(Playground, ['buttonRef']);

/* VRT only */

export const KitchenSink: Story = {
  tags: ['vrt-only'],
  render: () => (
    <EuiFlexGroup direction="row" gutterSize="s" wrap responsive={false}>
      {renderButtons(<EuiButton>Button</EuiButton>)}
      {renderButtons(<EuiButton fill>Button</EuiButton>)}
      {renderButtons(<EuiButton iconType="faceHappy">Button</EuiButton>)}
      {renderButtons(
        <EuiButton iconType="faceHappy" iconSide="right">
          Button
        </EuiButton>
      )}
      {renderButtons(<EuiButton isLoading>Button</EuiButton>)}
      {renderButtons(<EuiButton isDisabled>Button</EuiButton>)}
    </EuiFlexGroup>
  ),
};

export const KitchenSinkDark: Story = {
  ...KitchenSink,
  tags: ['vrt-only'],
  globals: { colorMode: 'dark' },
};

export const KitchenSinkHighContrast: Story = {
  ...KitchenSink,
  tags: ['vrt-only'],
  globals: { highContrastMode: true },
};

export const KitchenSinkHighContrastDark: Story = {
  ...KitchenSinkDark,
  tags: ['vrt-only'],
  globals: { colorMode: 'dark', highContrastMode: true },
};

const renderButtons = (button: React.JSX.Element) => {
  return (
    <>
      <EuiFlexItem grow={false}>
        <EuiFlexGroup direction="column" gutterSize="s">
          {EXTENDED_BUTTON_COLORS.map((color) =>
            React.cloneElement(button, { key: color, size: 'm', color })
          )}
        </EuiFlexGroup>
      </EuiFlexItem>
      <EuiFlexItem grow={false}>
        <EuiFlexGroup direction="column" gutterSize="s">
          {EXTENDED_BUTTON_COLORS.map((color) =>
            React.cloneElement(button, { key: color, size: 's', color })
          )}
        </EuiFlexGroup>
      </EuiFlexItem>
      <EuiFlexItem grow={false}>
        <EuiFlexGroup direction="column" gutterSize="s">
          {EXTENDED_BUTTON_COLORS.map((color) =>
            React.cloneElement(button, { key: color, size: 'xs', color })
          )}
        </EuiFlexGroup>
      </EuiFlexItem>
    </>
  );
};

export const AriaDisabled: Story = {
  render: function Render(_args: EuiButtonProps) {
    return (
      <EuiFlexGroup gutterSize="s" responsive={false} wrap>
        <EuiFlexItem grow={false}>
          <EuiButton fill isDisabled>
            Natively disabled
          </EuiButton>
        </EuiFlexItem>
        <EuiFlexItem grow={false}>
          <EuiButton fill hasAriaDisabled isDisabled>
            With hasAriaDisabled
          </EuiButton>
        </EuiFlexItem>
      </EuiFlexGroup>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const Toggle: Story = {
  render: function Render(_args: EuiButtonProps) {
    const [textToggle, setTextToggle] = useState(false);
    const [visualToggle, setVisualToggle] = useState(true);

    return (
      <EuiFlexGroup gutterSize="s" responsive={false} wrap>
        <EuiFlexItem grow={false}>
          <EuiButton onClick={() => setTextToggle((isOn) => !isOn)}>
            {textToggle ? 'Toggled' : 'Toggle me'}
          </EuiButton>
        </EuiFlexItem>
        <EuiFlexItem grow={false}>
          <EuiButton
            fill={visualToggle}
            iconType={visualToggle ? 'starFill' : 'star'}
            isSelected={visualToggle}
            onClick={() => setVisualToggle((isOn) => !isOn)}
          >
            Autosave
          </EuiButton>
        </EuiFlexItem>
      </EuiFlexGroup>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const PrimaryAndSecondary: Story = {
  render: function Render(_args: EuiButtonProps) {
    return (
      <EuiFlexGroup gutterSize="s" responsive={false} wrap>
        <EuiFlexItem grow={false}>
          <EuiButton fill>Create dashboard</EuiButton>
        </EuiFlexItem>
        <EuiFlexItem grow={false}>
          <EuiButton>Import</EuiButton>
        </EuiFlexItem>
      </EuiFlexGroup>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const Colors: Story = {
  render: function Render(_args: EuiButtonProps) {
    return (
      <EuiFlexGroup gutterSize="s" responsive={false} wrap>
        <EuiFlexItem grow={false}>
          <EuiButton color="primary">Primary</EuiButton>
        </EuiFlexItem>
        <EuiFlexItem grow={false}>
          <EuiButton color="text">Text</EuiButton>
        </EuiFlexItem>
        <EuiFlexItem grow={false}>
          <EuiButton color="danger">Danger</EuiButton>
        </EuiFlexItem>
        <EuiFlexItem grow={false}>
          <EuiButton color="success">Success</EuiButton>
        </EuiFlexItem>
        <EuiFlexItem grow={false}>
          <EuiButton color="warning">Warning</EuiButton>
        </EuiFlexItem>
      </EuiFlexGroup>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const TextColor: Story = {
  render: function Render(_args: EuiButtonProps) {
    return (
      <EuiFlexGroup gutterSize="s" responsive={false} wrap>
        <EuiFlexItem grow={false}>
          <EuiButton color="text" size="s">
            Filter
          </EuiButton>
        </EuiFlexItem>
        <EuiFlexItem grow={false}>
          <EuiButton color="text" size="s">
            Sort
          </EuiButton>
        </EuiFlexItem>
      </EuiFlexGroup>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const Sizes: Story = {
  render: function Render(_args: EuiButtonProps) {
    return (
      <EuiFlexGroup gutterSize="s" responsive={false} wrap alignItems="center">
        <EuiFlexItem grow={false}>
          <EuiButton size="m">Medium</EuiButton>
        </EuiFlexItem>
        <EuiFlexItem grow={false}>
          <EuiButton size="s">Small</EuiButton>
        </EuiFlexItem>
        <EuiFlexItem grow={false}>
          <EuiButton size="xs">Extra small</EuiButton>
        </EuiFlexItem>
      </EuiFlexGroup>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const FullWidth: Story = {
  args: { children: 'Save dashboard', fullWidth: true },
  parameters: { vrt: { skip: true } },
};

export const Disabled: Story = {
  args: { children: 'Delete dashboard', isDisabled: true },
  parameters: { vrt: { skip: true } },
};

export const Loading: Story = {
  args: { children: 'Loading...', isLoading: true },
  parameters: { vrt: { skip: true } },
};

export const WithIcon: Story = {
  render: function Render(_args: EuiButtonProps) {
    return (
      <EuiFlexGroup gutterSize="s" responsive={false} wrap>
        <EuiFlexItem grow={false}>
          <EuiButton iconSide="right" iconType="chevronSingleRight">
            Continue
          </EuiButton>
        </EuiFlexItem>
        <EuiFlexItem grow={false}>
          <EuiButton fill iconType="check">
            Save and complete
          </EuiButton>
        </EuiFlexItem>
      </EuiFlexGroup>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const SaveAndCancel: Story = {
  render: function Render(_args: EuiButtonProps) {
    return (
      <EuiFlexGroup gutterSize="s" responsive={false} wrap>
        <EuiFlexItem grow={false}>
          <EuiButtonEmpty>Cancel</EuiButtonEmpty>
        </EuiFlexItem>
        <EuiFlexItem grow={false}>
          <EuiButton fill>Save dashboard</EuiButton>
        </EuiFlexItem>
      </EuiFlexGroup>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const IconButtonsForUniversalActions: Story = {
  render: function Render(_args: EuiButtonProps) {
    return (
      <EuiFlexGroup gutterSize="s" responsive={false}>
        <EuiFlexItem grow={false}>
          <EuiToolTip content="Edit" disableScreenReaderOutput>
            <EuiButtonIcon size="m" iconType="pencil" aria-label="Edit" />
          </EuiToolTip>
        </EuiFlexItem>
        <EuiFlexItem grow={false}>
          <EuiToolTip content="Expand" disableScreenReaderOutput>
            <EuiButtonIcon size="m" iconType="maximize" aria-label="Expand" />
          </EuiToolTip>
        </EuiFlexItem>
      </EuiFlexGroup>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const IconOnlyStandardButtons: Story = {
  render: function Render(_args: EuiButtonProps) {
    return (
      <EuiFlexGroup gutterSize="s" responsive={false}>
        <EuiFlexItem grow={false}>
          <EuiButton>
            <EuiIcon type="pencil" aria-label="Edit" />
          </EuiButton>
        </EuiFlexItem>
        <EuiFlexItem grow={false}>
          <EuiButton>
            <EuiIcon type="maximize" aria-label="Expand" />
          </EuiButton>
        </EuiFlexItem>
      </EuiFlexGroup>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const ButtonWithMatchingIconButton: Story = {
  render: function Render(_args: EuiButtonProps) {
    return (
      <EuiFlexGroup gutterSize="xs" responsive={false}>
        <EuiFlexItem grow={false}>
          <EuiButton size="m">Button</EuiButton>
        </EuiFlexItem>
        <EuiFlexItem grow={false}>
          <EuiToolTip content="Settings" disableScreenReaderOutput>
            <EuiButtonIcon
              iconType="gear"
              color="primary"
              size="m"
              aria-label="Settings"
            />
          </EuiToolTip>
        </EuiFlexItem>
      </EuiFlexGroup>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const MixedColorsAndSizes: Story = {
  render: function Render(_args: EuiButtonProps) {
    return (
      <EuiFlexGroup gutterSize="xs" responsive={false}>
        <EuiFlexItem grow={false}>
          <EuiButton size="m">Button</EuiButton>
        </EuiFlexItem>
        <EuiFlexItem grow={false}>
          <EuiToolTip content="Delete" disableScreenReaderOutput>
            <EuiButtonIcon
              iconType="trash"
              color="danger"
              size="xs"
              aria-label="Delete"
            />
          </EuiToolTip>
        </EuiFlexItem>
      </EuiFlexGroup>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const FullWidthLoginForm: Story = {
  render: function Render(_args: EuiButtonProps) {
    return (
      <EuiPanel paddingSize="l" style={{ maxWidth: 320 }}>
        <EuiTitle size="xs">
          <h3>Log in to your account</h3>
        </EuiTitle>
        <EuiSpacer size="m" />
        <EuiFieldText fullWidth placeholder="Username" aria-label="Username" />
        <EuiSpacer size="s" />
        <EuiFieldPassword
          fullWidth
          placeholder="Password"
          aria-label="Password"
        />
        <EuiSpacer size="m" />
        <EuiButton fill fullWidth>
          Log in
        </EuiButton>
        <EuiSpacer size="s" />
        <EuiText size="s" textAlign="center">
          <EuiLink href="#">Forgot password</EuiLink>
        </EuiText>
      </EuiPanel>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const FullWidthInLargeForm: Story = {
  render: function Render(_args: EuiButtonProps) {
    return (
      <EuiPanel paddingSize="l">
        <EuiTitle size="xs">
          <h3>Dashboard settings</h3>
        </EuiTitle>
        <EuiSpacer size="s" />
        <EuiText size="s">
          <p>Name the dashboard and choose who can see it.</p>
        </EuiText>
        <EuiSpacer size="m" />
        <EuiFlexGroup gutterSize="m" responsive={false} alignItems="center">
          <EuiFlexItem>
            <EuiButton fill fullWidth>
              Save
            </EuiButton>
          </EuiFlexItem>
          <EuiFlexItem grow={false}>
            <EuiButtonEmpty>Cancel</EuiButtonEmpty>
          </EuiFlexItem>
        </EuiFlexGroup>
      </EuiPanel>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const ContinueAndSaveWithIcons: Story = {
  render: function Render(_args: EuiButtonProps) {
    return (
      <EuiFlexGroup gutterSize="s" responsive={false} wrap>
        <EuiFlexItem grow={false}>
          <EuiButton fill iconType="chevronSingleRight" iconSide="right">
            Continue
          </EuiButton>
        </EuiFlexItem>
        <EuiFlexItem grow={false}>
          <EuiButton fill color="success" iconType="check">
            Save and complete
          </EuiButton>
        </EuiFlexItem>
      </EuiFlexGroup>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const UnnecessaryIcon: Story = {
  render: function Render(_args: EuiButtonProps) {
    return (
      <EuiButton fill iconType="tablePlus" iconSide="right">
        Create index pattern
      </EuiButton>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const OnePrimaryButtonPerLayout: Story = {
  render: function Render(_args: EuiButtonProps) {
    return (
      <EuiPanel paddingSize="l" style={{ maxWidth: 420 }}>
        <EuiFlexGroup
          responsive={false}
          justifyContent="spaceBetween"
          alignItems="flexStart"
        >
          <EuiFlexItem grow={false}>
            <EuiTitle size="s">
              <h3>Dashboard settings</h3>
            </EuiTitle>
          </EuiFlexItem>
          <EuiFlexItem grow={false}>
            <EuiButton>Import</EuiButton>
          </EuiFlexItem>
        </EuiFlexGroup>
        <EuiSpacer size="m" />
        <EuiText size="s">
          <p>Review the settings before you save the dashboard.</p>
        </EuiText>
        <EuiSpacer size="m" />
        <EuiFlexGroup gutterSize="s" responsive={false}>
          <EuiFlexItem grow={false}>
            <EuiButton fill>Save</EuiButton>
          </EuiFlexItem>
          <EuiFlexItem grow={false}>
            <EuiButtonEmpty color="danger">Delete</EuiButtonEmpty>
          </EuiFlexItem>
        </EuiFlexGroup>
      </EuiPanel>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const ManyPrimaryButtons: Story = {
  render: function Render(_args: EuiButtonProps) {
    return (
      <EuiPanel paddingSize="l" style={{ maxWidth: 420 }}>
        <EuiFlexGroup
          responsive={false}
          justifyContent="spaceBetween"
          alignItems="flexStart"
        >
          <EuiFlexItem grow={false}>
            <EuiTitle size="s">
              <h3>Dashboard settings</h3>
            </EuiTitle>
          </EuiFlexItem>
          <EuiFlexItem grow={false}>
            <EuiButton fill>Import</EuiButton>
          </EuiFlexItem>
        </EuiFlexGroup>
        <EuiSpacer size="m" />
        <EuiText size="s">
          <p>Review the settings before you save the dashboard.</p>
        </EuiText>
        <EuiSpacer size="m" />
        <EuiFlexGroup gutterSize="s" responsive={false}>
          <EuiFlexItem grow={false}>
            <EuiButton fill>Save</EuiButton>
          </EuiFlexItem>
          <EuiFlexItem grow={false}>
            <EuiButton fill color="danger">
              Delete
            </EuiButton>
          </EuiFlexItem>
        </EuiFlexGroup>
      </EuiPanel>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const PrimaryWithEmptyButton: Story = {
  render: function Render(_args: EuiButtonProps) {
    return (
      <EuiFlexGroup gutterSize="s" responsive={false}>
        <EuiFlexItem grow={false}>
          <EuiButton fill>Save</EuiButton>
        </EuiFlexItem>
        <EuiFlexItem grow={false}>
          <EuiButtonEmpty>Cancel</EuiButtonEmpty>
        </EuiFlexItem>
      </EuiFlexGroup>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const MixedButtonStyles: Story = {
  render: function Render(_args: EuiButtonProps) {
    return (
      <EuiFlexGroup gutterSize="s" responsive={false}>
        <EuiFlexItem grow={false}>
          <EuiButton fill>Save</EuiButton>
        </EuiFlexItem>
        <EuiFlexItem grow={false}>
          <EuiButton>Cancel</EuiButton>
        </EuiFlexItem>
        <EuiFlexItem grow={false}>
          <EuiButton color="danger" size="s" fill>
            Delete
          </EuiButton>
        </EuiFlexItem>
      </EuiFlexGroup>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const TextButtonsInToolbar: Story = {
  render: function Render(_args: EuiButtonProps) {
    return (
      <EuiPanel paddingSize="s">
        <EuiFlexGroup gutterSize="s" responsive={false} alignItems="center">
          <EuiFlexItem grow={false}>
            <EuiButton
              color="text"
              size="s"
              iconType="chevronSingleDown"
              iconSide="right"
            >
              Action one
            </EuiButton>
          </EuiFlexItem>
          <EuiFlexItem grow={false}>
            <EuiButton
              color="text"
              size="s"
              iconType="chevronSingleDown"
              iconSide="right"
            >
              Action two
            </EuiButton>
          </EuiFlexItem>
          <EuiFlexItem grow={false}>
            <EuiButton color="text" size="s" iconType="magnify">
              Search
            </EuiButton>
          </EuiFlexItem>
          <EuiFlexItem grow={false}>
            <EuiButton fill size="s">
              Primary action
            </EuiButton>
          </EuiFlexItem>
        </EuiFlexGroup>
      </EuiPanel>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const ActionsInModalFooter: Story = {
  render: function Render(_args: EuiButtonProps) {
    return (
      <EuiPanel hasShadow paddingSize="l" style={{ maxWidth: 360 }}>
        <EuiTitle size="xs">
          <h3>Rename dashboard</h3>
        </EuiTitle>
        <EuiSpacer size="s" />
        <EuiText size="s">
          <p>The new name is visible to everyone who can open the dashboard.</p>
        </EuiText>
        <EuiSpacer size="m" />
        <EuiFlexGroup
          gutterSize="s"
          responsive={false}
          justifyContent="flexEnd"
        >
          <EuiFlexItem grow={false}>
            <EuiButtonEmpty>Cancel</EuiButtonEmpty>
          </EuiFlexItem>
          <EuiFlexItem grow={false}>
            <EuiButton fill>Rename</EuiButton>
          </EuiFlexItem>
        </EuiFlexGroup>
      </EuiPanel>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const ActionsInPopoverFooter: Story = {
  render: function Render(_args: EuiButtonProps) {
    return (
      <EuiPanel hasShadow paddingSize="m" style={{ maxWidth: 300 }}>
        <EuiTitle size="xxs">
          <h3>Filter by owner</h3>
        </EuiTitle>
        <EuiSpacer size="s" />
        <EuiText size="s">
          <p>Show only dashboards you own.</p>
        </EuiText>
        <EuiSpacer size="m" />
        <EuiFlexGroup
          gutterSize="s"
          responsive={false}
          justifyContent="flexEnd"
        >
          <EuiFlexItem grow={false}>
            <EuiButtonEmpty size="s">Clear</EuiButtonEmpty>
          </EuiFlexItem>
          <EuiFlexItem grow={false}>
            <EuiButton fill size="s">
              Apply
            </EuiButton>
          </EuiFlexItem>
        </EuiFlexGroup>
      </EuiPanel>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const ActionsOnLeftInPageForm: Story = {
  render: function Render(_args: EuiButtonProps) {
    return (
      <EuiPanel paddingSize="l">
        <EuiTitle size="s">
          <h3>Create pipeline</h3>
        </EuiTitle>
        <EuiSpacer size="m" />
        <EuiFieldText fullWidth aria-label="Pipeline name" placeholder="Name" />
        <EuiSpacer size="m" />
        <EuiFlexGroup gutterSize="s" responsive={false}>
          <EuiFlexItem grow={false}>
            <EuiButton fill>Save</EuiButton>
          </EuiFlexItem>
          <EuiFlexItem grow={false}>
            <EuiButtonEmpty>Cancel</EuiButtonEmpty>
          </EuiFlexItem>
        </EuiFlexGroup>
      </EuiPanel>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const ActionsOnRightInPageForm: Story = {
  render: function Render(_args: EuiButtonProps) {
    return (
      <EuiPanel paddingSize="l">
        <EuiTitle size="s">
          <h3>Create pipeline</h3>
        </EuiTitle>
        <EuiSpacer size="m" />
        <EuiFieldText fullWidth aria-label="Pipeline name" placeholder="Name" />
        <EuiSpacer size="m" />
        <EuiFlexGroup
          gutterSize="s"
          responsive={false}
          justifyContent="flexEnd"
        >
          <EuiFlexItem grow={false}>
            <EuiButtonEmpty>Cancel</EuiButtonEmpty>
          </EuiFlexItem>
          <EuiFlexItem grow={false}>
            <EuiButton fill>Save</EuiButton>
          </EuiFlexItem>
        </EuiFlexGroup>
      </EuiPanel>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const ActionNextToPageTitle: Story = {
  render: function Render(_args: EuiButtonProps) {
    return (
      <EuiPanel paddingSize="l">
        <EuiFlexGroup
          responsive={false}
          justifyContent="spaceBetween"
          alignItems="flexStart"
        >
          <EuiFlexItem grow={false}>
            <EuiTitle size="s">
              <h3>Pipelines</h3>
            </EuiTitle>
            <EuiText size="s" color="subdued">
              <p>Manage how data is processed.</p>
            </EuiText>
          </EuiFlexItem>
          <EuiFlexItem grow={false}>
            <EuiButton fill>Create pipeline</EuiButton>
          </EuiFlexItem>
        </EuiFlexGroup>
        <EuiSpacer size="m" />
        <EuiText size="s">
          <p>logs-default, metrics-default, traces-default</p>
        </EuiText>
      </EuiPanel>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const CenteredActionInEmptyState: Story = {
  render: function Render(_args: EuiButtonProps) {
    return (
      <EuiPanel paddingSize="l">
        <EuiText textAlign="center">
          <h3>No pipelines yet</h3>
          <p>Create a pipeline to start processing data.</p>
          <EuiButton fill>Create pipeline</EuiButton>
        </EuiText>
      </EuiPanel>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const ActionsInContextMenu: Story = {
  render: function Render(_args: EuiButtonProps) {
    const [isOpen, setIsOpen] = useState(false);
    const closePopover = () => setIsOpen(false);

    return (
      <EuiPopover
        id="actionsContextMenuPopover"
        aria-label="Actions"
        button={
          <EuiButton
            iconType="chevronSingleDown"
            iconSide="right"
            onClick={() => setIsOpen(!isOpen)}
          >
            Actions
          </EuiButton>
        }
        isOpen={isOpen}
        closePopover={closePopover}
        panelPaddingSize="none"
        anchorPosition="downLeft"
      >
        <EuiContextMenuPanel
          items={[
            <EuiContextMenuItem key="copy" icon="copy" onClick={closePopover}>
              Copy
            </EuiContextMenuItem>,
            <EuiContextMenuItem key="edit" icon="pencil" onClick={closePopover}>
              Edit
            </EuiContextMenuItem>,
            <EuiContextMenuItem key="share" icon="share" onClick={closePopover}>
              Share
            </EuiContextMenuItem>,
          ]}
        />
      </EuiPopover>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const ManySeparateActionButtons: Story = {
  render: function Render(_args: EuiButtonProps) {
    return (
      <EuiFlexGroup gutterSize="s" responsive={false} wrap>
        <EuiFlexItem grow={false}>
          <EuiButton iconType="copy">Copy</EuiButton>
        </EuiFlexItem>
        <EuiFlexItem grow={false}>
          <EuiButton iconType="pencil">Edit</EuiButton>
        </EuiFlexItem>
        <EuiFlexItem grow={false}>
          <EuiButton iconType="share">Share</EuiButton>
        </EuiFlexItem>
      </EuiFlexGroup>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const SaveActionInModal: Story = {
  render: function Render(_args: EuiButtonProps) {
    return (
      <EuiPanel hasShadow paddingSize="l" style={{ maxWidth: 360 }}>
        <EuiTitle size="xs">
          <h3>Create dashboard</h3>
        </EuiTitle>
        <EuiSpacer size="m" />
        <EuiFieldText
          fullWidth
          aria-label="Dashboard name"
          placeholder="Name"
        />
        <EuiSpacer size="m" />
        <EuiFlexGroup
          gutterSize="s"
          responsive={false}
          justifyContent="flexEnd"
        >
          <EuiFlexItem grow={false}>
            <EuiButtonEmpty>Cancel</EuiButtonEmpty>
          </EuiFlexItem>
          <EuiFlexItem grow={false}>
            <EuiButton fill>Save dashboard</EuiButton>
          </EuiFlexItem>
        </EuiFlexGroup>
      </EuiPanel>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const ApplyActionInFilterPopover: Story = {
  render: function Render(_args: EuiButtonProps) {
    return (
      <EuiPanel hasShadow paddingSize="m" style={{ maxWidth: 300 }}>
        <EuiTitle size="xxs">
          <h3>Filter</h3>
        </EuiTitle>
        <EuiSpacer size="s" />
        <EuiFieldText fullWidth aria-label="Owner" placeholder="Owner" />
        <EuiSpacer size="m" />
        <EuiFlexGroup
          gutterSize="s"
          responsive={false}
          justifyContent="flexEnd"
        >
          <EuiFlexItem grow={false}>
            <EuiButton fill size="s">
              Apply
            </EuiButton>
          </EuiFlexItem>
        </EuiFlexGroup>
      </EuiPanel>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const SaveAsDominantAction: Story = {
  render: function Render(_args: EuiButtonProps) {
    return (
      <EuiFlexGroup gutterSize="s" responsive={false} justifyContent="flexEnd">
        <EuiFlexItem grow={false}>
          <EuiButtonEmpty>Tertiary</EuiButtonEmpty>
        </EuiFlexItem>
        <EuiFlexItem grow={false}>
          <EuiButton>Secondary</EuiButton>
        </EuiFlexItem>
        <EuiFlexItem grow={false}>
          <EuiButton fill>Save</EuiButton>
        </EuiFlexItem>
      </EuiFlexGroup>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const ApplyInsteadOfSave: Story = {
  render: function Render(_args: EuiButtonProps) {
    return (
      <EuiFlexGroup gutterSize="s" responsive={false} justifyContent="flexEnd">
        <EuiFlexItem grow={false}>
          <EuiButtonEmpty>Cancel</EuiButtonEmpty>
        </EuiFlexItem>
        <EuiFlexItem grow={false}>
          <EuiButton>Apply</EuiButton>
        </EuiFlexItem>
      </EuiFlexGroup>
    );
  },
  parameters: { vrt: { skip: true } },
};
