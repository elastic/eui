/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { useRef, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { action } from 'storybook/actions';

import { EuiButton, EuiCallOut, EuiSpacer, EuiText, EuiTitle } from '../index';

import {
  EuiFlyout,
  EuiFlyoutProps,
  EuiFlyoutBody,
  EuiFlyoutHeader,
  EuiFlyoutFooter,
} from './index';
import { VRT_SELECTORS } from '../../../.storybook/vrt';
import { DEFAULT_MENU_DISPLAY_MODE, FLYOUT_MENU_DISPLAY_MODES } from './const';
import { useGeneratedHtmlId } from '../../services';

interface FlyoutStoryArgs extends EuiFlyoutProps {
  onToggle?: (open: boolean) => void;
  showTrailingActions?: boolean;
}

const meta: Meta<FlyoutStoryArgs> = {
  title: 'Layout/EuiFlyout/EuiFlyout',
  component: EuiFlyout,
  argTypes: {
    as: { control: 'text' },
    // TODO: maxWidth has multiple types
    flyoutMenuDisplayMode: {
      options: FLYOUT_MENU_DISPLAY_MODES,
      control: { type: 'radio' },
      description: 'The display mode of the flyout menu.',
    },
    showTrailingActions: { control: 'boolean' },
  },
  args: {
    // Component defaults
    as: 'div',
    type: 'overlay',
    side: 'right',
    size: 'm',
    paddingSize: 'l',
    hasAnimation: true,
    pushMinBreakpoint: 'l',
    closeButtonPosition: 'inside',
    hideCloseButton: false,
    ownFocus: true,
    flyoutMenuDisplayMode: DEFAULT_MENU_DISPLAY_MODE,
    showTrailingActions: true,
  },
  parameters: {
    vrt: {
      // Flyout content is rendered in a portal
      selector: VRT_SELECTORS.portal,
    },
  },
};

export default meta;
type Story = StoryObj<EuiFlyoutProps>;

const onClose = action('onClose');

const trailingActions = [
  {
    iconType: 'gear',
    onClick: () => action('Settings clicked')(),
    'aria-label': 'Settings',
    toolTipContent: 'Settings',
  },
];

const StatefulFlyout = (props: Partial<FlyoutStoryArgs>) => {
  const { onToggle, flyoutMenuDisplayMode, showTrailingActions, ...rest } =
    props;
  const [_isOpen, setIsOpen] = useState(true);

  const handleToggle = (open: boolean) => {
    setIsOpen(open);
    onToggle?.(open);
  };

  return (
    <>
      <EuiButton size="s" onClick={() => handleToggle(!_isOpen)}>
        Toggle flyout
      </EuiButton>
      {_isOpen && (
        <EuiFlyout
          flyoutMenuDisplayMode={flyoutMenuDisplayMode}
          flyoutMenuProps={{
            trailingActions: showTrailingActions ? trailingActions : undefined,
          }}
          {...rest}
          onClose={() => {
            handleToggle(false);
            onClose();
          }}
        />
      )}
    </>
  );
};

export const Playground: Story = {
  args: {
    children: (
      <>
        <EuiFlyoutHeader hasBorder>
          <EuiTitle size="m">
            <h2>Flyout header</h2>
          </EuiTitle>
        </EuiFlyoutHeader>
        <EuiFlyoutBody>Flyout body</EuiFlyoutBody>
        <EuiFlyoutFooter>
          <EuiButton fill>Flyout footer</EuiButton>
        </EuiFlyoutFooter>
      </>
    ),
  },
  render: ({ ...args }) => <StatefulFlyout {...args} />,
};

export const WithBanner: Story = {
  parameters: {
    controls: {
      include: ['paddingSize', 'size', 'side', 'type'],
    },
  },
  args: {
    children: (
      <>
        <EuiFlyoutHeader hasBorder>
          <EuiTitle size="m">
            <h2>Flyout header</h2>
          </EuiTitle>
        </EuiFlyoutHeader>
        <EuiFlyoutBody
          banner={
            <EuiCallOut
              title="Flyout banner title."
              size="s"
              text="Flyout banner text"
            />
          }
        >
          Flyout body
        </EuiFlyoutBody>
        <EuiFlyoutFooter>
          <EuiButton fill>Flyout footer</EuiButton>
        </EuiFlyoutFooter>
      </>
    ),
  },
  render: ({ ...args }) => <StatefulFlyout {...args} />,
};

export const PushFlyouts: Story = {
  parameters: {
    controls: {
      include: ['hasAnimation', 'pushMinBreakpoint', 'side', 'size', 'type'],
    },
  },
  args: {
    type: 'push',
    hasAnimation: false,
    pushMinBreakpoint: 'xs',
    'aria-label': 'Push flyout',
  },
  render: ({ ...args }) => {
    const fillerText = (
      <EuiText>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed eu
          condimentum ipsum, nec ornare metus. Sed egestas elit nec placerat
          suscipit. Cras pulvinar nisi eget enim sodales fringilla. Aliquam
          lobortis lorem at ornare aliquet. Mauris laoreet laoreet mollis.
          Pellentesque aliquet tortor dui, non luctus turpis pulvinar vitae.
          Nunc ultrices scelerisque erat eu rutrum. Nam at ligula enim. Ut nec
          nisl faucibus, euismod neque ut, aliquam nisl. Donec eu ante ut arcu
          rutrum blandit nec ac nisl. In elementum id enim vitae aliquam. In
          sagittis, neque vitae ultricies interdum, sapien justo efficitur
          ligula, sit amet fermentum nisl magna sit amet turpis. Nulla facilisi.
          Proin nec viverra mi. Morbi dolor arcu, ornare non consequat et,
          viverra dapibus tellus.
        </p>
      </EuiText>
    );
    return (
      <>
        <StatefulFlyout {...args}>
          <EuiFlyoutBody>{fillerText}</EuiFlyoutBody>
        </StatefulFlyout>
        {fillerText}
      </>
    );
  },
};

export const ManualReturnFocus: Story = {
  parameters: {
    controls: {
      include: ['focusTrapProps'],
    },
    // This story is visually identical to the default; it's purely behavioral.
    vrt: { skip: true },
  },
  args: {
    children: (
      <>
        <EuiFlyoutHeader hasBorder>
          <EuiTitle size="m">
            <h2>Flyout header</h2>
          </EuiTitle>
        </EuiFlyoutHeader>
        <EuiFlyoutBody>Flyout body</EuiFlyoutBody>
        <EuiFlyoutFooter>
          <EuiButton fill>Flyout footer</EuiButton>
        </EuiFlyoutFooter>
      </>
    ),
  },
  render: function Render({ ...args }) {
    const manualTriggerRef = useRef<HTMLButtonElement>(null);

    return (
      <>
        <EuiButton size="s" buttonRef={manualTriggerRef}>
          Manual trigger
        </EuiButton>
        <EuiSpacer size="s" />
        <StatefulFlyout
          {...args}
          focusTrapProps={{
            ...args.focusTrapProps,
            returnFocus: (returnTo: Element) => {
              if (manualTriggerRef.current) {
                manualTriggerRef.current?.focus();
                return false;
              }

              if (returnTo && returnTo !== document.body) {
                return true;
              }

              return false;
            },
          }}
        />
      </>
    );
  },
};

export const WithBannerNoHeader: Story = {
  tags: ['vrt-only'],
  parameters: {
    controls: {
      include: ['paddingSize', 'size', 'side', 'type'],
    },
  },
  args: {
    children: (
      <EuiFlyoutBody
        banner={
          <EuiCallOut
            title="Flyout banner title."
            size="s"
            text="Flyout banner text"
          />
        }
      >
        Flyout body
      </EuiFlyoutBody>
    ),
  },
  render: ({ ...args }) => <StatefulFlyout {...args} />,
};

export const WithBannerNoMenu: Story = {
  tags: ['vrt-only'],
  parameters: {
    controls: {
      include: ['paddingSize', 'size', 'side', 'type'],
    },
  },
  args: {
    children: (
      <EuiFlyoutBody
        banner={
          <EuiCallOut
            title="Flyout banner title."
            size="s"
            text="Flyout banner text"
          />
        }
      >
        Flyout body
      </EuiFlyoutBody>
    ),
    flyoutMenuProps: {},
  },
  render: ({ ...args }) => <StatefulFlyout {...args} />,
};

export const HighContrast: Story = {
  tags: ['vrt-only'],
  globals: { highContrastMode: true },
  args: {
    children: (
      <>
        <EuiFlyoutHeader hasBorder>
          <EuiTitle size="m">
            <h2>Flyout header</h2>
          </EuiTitle>
        </EuiFlyoutHeader>
        <EuiFlyoutBody
          banner={
            <EuiCallOut
              title="Flyout banner title."
              size="s"
              text="Flyout banner text"
            />
          }
        >
          Flyout body
        </EuiFlyoutBody>
        <EuiFlyoutFooter>
          <EuiButton fill>Flyout footer</EuiButton>
        </EuiFlyoutFooter>
      </>
    ),
  },
};

export const Basic: Story = {
  args: { side: 'right', size: 'm', type: 'overlay' },
  argTypes: {
    side: { control: 'select', options: ['left', 'right'] },
    size: { control: 'select', options: ['s', 'm', 'l', 'fill'] },
    type: { control: 'select', options: ['push', 'overlay'] },
  },
  render: function Render({ side, size, type }: EuiFlyoutProps) {
    const [isOpen, setIsOpen] = useState(false);
    const titleId = useGeneratedHtmlId({ prefix: 'flyoutTitle' });

    return (
      <>
        <EuiButton onClick={() => setIsOpen(true)}>Show flyout</EuiButton>
        {isOpen && (
          <EuiFlyout
            aria-labelledby={titleId}
            onClose={() => setIsOpen(false)}
            side={side}
            size={size}
            type={type}
          >
            <EuiFlyoutHeader hasBorder>
              <EuiTitle size="m">
                <h2 id={titleId}>Flyout title</h2>
              </EuiTitle>
            </EuiFlyoutHeader>
            <EuiFlyoutBody>Flyout body</EuiFlyoutBody>
            <EuiFlyoutFooter>
              <EuiButton onClick={() => setIsOpen(false)}>Close</EuiButton>
            </EuiFlyoutFooter>
          </EuiFlyout>
        )}
      </>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const Resizable: Story = {
  render: function Render(_args: EuiFlyoutProps) {
    const [isOpen, setIsOpen] = useState(false);
    const titleId = useGeneratedHtmlId({
      prefix: 'resizableFlyoutTitle',
    });

    return (
      <>
        <EuiButton onClick={() => setIsOpen(true)}>Show flyout</EuiButton>
        {isOpen && (
          <EuiFlyout
            aria-labelledby={titleId}
            maxWidth={800}
            minWidth={300}
            onClose={() => setIsOpen(false)}
            resizable
          >
            <EuiFlyoutHeader hasBorder>
              <EuiTitle size="m">
                <h2 id={titleId}>Resizable flyout</h2>
              </EuiTitle>
            </EuiFlyoutHeader>
            <EuiFlyoutBody>
              Drag the edge, or focus it and use the arrow keys, to resize.
            </EuiFlyoutBody>
            <EuiFlyoutFooter>
              <EuiButton onClick={() => setIsOpen(false)}>Close</EuiButton>
            </EuiFlyoutFooter>
          </EuiFlyout>
        )}
      </>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const SessionWithChildFlyout: Story = {
  render: function Render(_args: EuiFlyoutProps) {
    const [isMainOpen, setIsMainOpen] = useState(false);
    const [isChildOpen, setIsChildOpen] = useState(false);
    const titleId = useGeneratedHtmlId({ prefix: 'sessionFlyoutTitle' });

    return (
      <>
        <EuiButton onClick={() => setIsMainOpen(true)}>Show session</EuiButton>
        {isMainOpen && (
          <EuiFlyout
            aria-labelledby={titleId}
            flyoutMenuProps={{ title: 'Alert overview' }}
            onClose={() => setIsMainOpen(false)}
            session="start"
            size="m"
          >
            <EuiFlyoutHeader hasBorder>
              <EuiTitle size="m">
                <h2 id={titleId}>Alert overview</h2>
              </EuiTitle>
            </EuiFlyoutHeader>
            <EuiFlyoutBody>
              <EuiButton onClick={() => setIsChildOpen(true)}>
                Show details
              </EuiButton>
            </EuiFlyoutBody>
            {isChildOpen && (
              <EuiFlyout
                aria-label="Alert details"
                flyoutMenuProps={{ title: 'Alert details' }}
                onClose={() => setIsChildOpen(false)}
                size="s"
              >
                <EuiFlyoutBody>Details of the alert</EuiFlyoutBody>
              </EuiFlyout>
            )}
          </EuiFlyout>
        )}
      </>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const MenuWithPaginationAndMaximize: Story = {
  render: function Render(_args: EuiFlyoutProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [currentIndex, setCurrentIndex] = useState(0);
    const titleId = useGeneratedHtmlId({ prefix: 'menuFlyoutTitle' });
    const items = ['First alert', 'Second alert', 'Third alert'];

    return (
      <>
        <EuiButton onClick={() => setIsOpen(true)}>Show flyout</EuiButton>
        {isOpen && (
          <EuiFlyout
            aria-labelledby={titleId}
            flyoutMenuProps={{
              pagination: {
                currentIndex,
                total: items.length,
                onPrevious: () => setCurrentIndex(currentIndex - 1),
                onNext: () => setCurrentIndex(currentIndex + 1),
              },
              showMaximizeButton: true,
            }}
            onClose={() => setIsOpen(false)}
          >
            <EuiFlyoutHeader hasBorder>
              <EuiTitle size="m">
                <h2 id={titleId}>{items[currentIndex]}</h2>
              </EuiTitle>
            </EuiFlyoutHeader>
            <EuiFlyoutBody>Details of the selected item</EuiFlyoutBody>
          </EuiFlyout>
        )}
      </>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const PaddingSize: Story = {
  args: { paddingSize: 'l' },
  argTypes: {
    paddingSize: { control: 'select', options: ['none', 's', 'm', 'l'] },
  },
  render: function Render({ paddingSize }: EuiFlyoutProps) {
    const [isOpen, setIsOpen] = useState(false);
    const titleId = useGeneratedHtmlId({ prefix: 'paddingFlyoutTitle' });

    return (
      <>
        <EuiButton onClick={() => setIsOpen(true)}>Show flyout</EuiButton>
        {isOpen && (
          <EuiFlyout
            aria-labelledby={titleId}
            onClose={() => setIsOpen(false)}
            paddingSize={paddingSize}
          >
            <EuiFlyoutHeader hasBorder>
              <EuiTitle size="m">
                <h2 id={titleId}>Flyout title</h2>
              </EuiTitle>
            </EuiFlyoutHeader>
            <EuiFlyoutBody>Flyout body</EuiFlyoutBody>
            <EuiFlyoutFooter>
              <EuiButton onClick={() => setIsOpen(false)}>Close</EuiButton>
            </EuiFlyoutFooter>
          </EuiFlyout>
        )}
      </>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const WithCallOutBanner: Story = {
  render: function Render(_args: EuiFlyoutProps) {
    const [isOpen, setIsOpen] = useState(false);
    const titleId = useGeneratedHtmlId({ prefix: 'bannerFlyoutTitle' });

    return (
      <>
        <EuiButton onClick={() => setIsOpen(true)}>Show flyout</EuiButton>
        {isOpen && (
          <EuiFlyout aria-labelledby={titleId} onClose={() => setIsOpen(false)}>
            <EuiFlyoutHeader hasBorder>
              <EuiTitle size="m">
                <h2 id={titleId}>Flyout title</h2>
              </EuiTitle>
            </EuiFlyoutHeader>
            <EuiFlyoutBody
              banner={
                <EuiCallOut
                  announceOnMount={false}
                  size="s"
                  text="This flyout shows unsaved changes."
                  title="Heads up"
                />
              }
            >
              Flyout body
            </EuiFlyoutBody>
          </EuiFlyout>
        )}
      </>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const WithoutOwnFocus: Story = {
  render: function Render(_args: EuiFlyoutProps) {
    const [isOpen, setIsOpen] = useState(false);
    const titleId = useGeneratedHtmlId({ prefix: 'noFocusFlyoutTitle' });

    return (
      <>
        <EuiButton onClick={() => setIsOpen(!isOpen)}>Toggle flyout</EuiButton>
        {isOpen && (
          <EuiFlyout
            aria-labelledby={titleId}
            onClose={() => setIsOpen(false)}
            ownFocus={false}
          >
            <EuiFlyoutHeader hasBorder>
              <EuiTitle size="m">
                <h2 id={titleId}>Flyout title</h2>
              </EuiTitle>
            </EuiFlyoutHeader>
            <EuiFlyoutBody>The page stays visible and clickable.</EuiFlyoutBody>
          </EuiFlyout>
        )}
      </>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const MaxWidth: Story = {
  render: function Render(_args: EuiFlyoutProps) {
    const [isOpen, setIsOpen] = useState(false);
    const titleId = useGeneratedHtmlId({ prefix: 'maxWidthFlyoutTitle' });

    return (
      <>
        <EuiButton onClick={() => setIsOpen(true)}>Show flyout</EuiButton>
        {isOpen && (
          <EuiFlyout
            aria-labelledby={titleId}
            maxWidth={480}
            onClose={() => setIsOpen(false)}
            size="l"
          >
            <EuiFlyoutHeader hasBorder>
              <EuiTitle size="m">
                <h2 id={titleId}>Flyout title</h2>
              </EuiTitle>
            </EuiFlyoutHeader>
            <EuiFlyoutBody>The flyout stops growing at 480px.</EuiFlyoutBody>
          </EuiFlyout>
        )}
      </>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const Push: Story = {
  render: function Render(_args: EuiFlyoutProps) {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <>
        <EuiButton onClick={() => setIsOpen(!isOpen)}>Toggle flyout</EuiButton>
        {isOpen && (
          <EuiFlyout
            aria-label="Push flyout"
            onClose={() => setIsOpen(false)}
            pushMinBreakpoint="xs"
            type="push"
          >
            <EuiFlyoutBody>The page content moves aside.</EuiFlyoutBody>
          </EuiFlyout>
        )}
      </>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const ContainerPositioning: Story = {
  render: function Render(_args: EuiFlyoutProps) {
    const [containerEl, setContainerEl] = useState<HTMLElement | null>(null);
    const [isOpen, setIsOpen] = useState(false);
    const titleId = useGeneratedHtmlId({ prefix: 'containerFlyoutTitle' });

    return (
      <main ref={setContainerEl} style={{ border: '1px dashed currentColor' }}>
        <EuiButton onClick={() => setIsOpen(true)}>Show flyout</EuiButton>
        {isOpen && (
          <EuiFlyout
            aria-labelledby={titleId}
            container={containerEl}
            onClose={() => setIsOpen(false)}
          >
            <EuiFlyoutHeader hasBorder>
              <EuiTitle size="m">
                <h2 id={titleId}>Flyout title</h2>
              </EuiTitle>
            </EuiFlyoutHeader>
            <EuiFlyoutBody>
              The flyout stays inside the container.
            </EuiFlyoutBody>
          </EuiFlyout>
        )}
      </main>
    );
  },
  parameters: {
    vrt: { skip: true },
    codeSnippet: {
      snippet: `const [containerEl, setContainerEl] = useState<HTMLElement | null>(null);

<main ref={setContainerEl}>
  {isFlyoutVisible && (
    <EuiFlyout container={containerEl} onClose={closeFlyout}>
      <EuiFlyoutBody>The flyout stays inside the container.</EuiFlyoutBody>
    </EuiFlyout>
  )}
</main>`,
    },
  },
};

export const MenuActions: Story = {
  render: function Render(_args: EuiFlyoutProps) {
    const [isOpen, setIsOpen] = useState(false);
    const titleId = useGeneratedHtmlId({ prefix: 'actionsFlyoutTitle' });

    return (
      <>
        <EuiButton onClick={() => setIsOpen(true)}>Show flyout</EuiButton>
        {isOpen && (
          <EuiFlyout
            aria-labelledby={titleId}
            flyoutMenuProps={{
              leadingActions: [
                {
                  'aria-label': 'Share',
                  iconType: 'share',
                  toolTipContent: 'Share',
                },
              ],
              trailingActions: [
                {
                  'aria-label': 'Settings',
                  iconType: 'gear',
                  toolTipContent: 'Settings',
                },
                {
                  'aria-label': 'Delete',
                  hasAriaDisabled: true,
                  iconType: 'trash',
                  isDisabled: true,
                  toolTipContent: 'You need permission to delete',
                },
              ],
            }}
            onClose={() => setIsOpen(false)}
          >
            <EuiFlyoutHeader hasBorder>
              <EuiTitle size="m">
                <h2 id={titleId}>Flyout title</h2>
              </EuiTitle>
            </EuiFlyoutHeader>
            <EuiFlyoutBody>Flyout body</EuiFlyoutBody>
          </EuiFlyout>
        )}
      </>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const MenuDisplayMode: Story = {
  args: { flyoutMenuDisplayMode: 'always' },
  argTypes: {
    flyoutMenuDisplayMode: {
      control: 'select',
      options: FLYOUT_MENU_DISPLAY_MODES,
    },
  },
  render: function Render({ flyoutMenuDisplayMode }: EuiFlyoutProps) {
    const [isOpen, setIsOpen] = useState(false);
    const titleId = useGeneratedHtmlId({ prefix: 'displayModeFlyoutTitle' });

    return (
      <>
        <EuiButton onClick={() => setIsOpen(true)}>Show flyout</EuiButton>
        {isOpen && (
          <EuiFlyout
            aria-labelledby={titleId}
            flyoutMenuDisplayMode={flyoutMenuDisplayMode}
            onClose={() => setIsOpen(false)}
          >
            <EuiFlyoutHeader hasBorder>
              <EuiTitle size="m">
                <h2 id={titleId}>Flyout title</h2>
              </EuiTitle>
            </EuiFlyoutHeader>
            <EuiFlyoutBody>Flyout body</EuiFlyoutBody>
          </EuiFlyout>
        )}
      </>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const SessionIcon: Story = {
  render: function Render(_args: EuiFlyoutProps) {
    const [isFirstOpen, setIsFirstOpen] = useState(false);
    const [isSecondOpen, setIsSecondOpen] = useState(false);

    return (
      <>
        <EuiButton onClick={() => setIsFirstOpen(true)}>Show session</EuiButton>
        {isFirstOpen && (
          <EuiFlyout
            aria-label="Alert overview"
            flyoutMenuProps={{ title: 'Alert overview', iconType: 'bell' }}
            onClose={() => setIsFirstOpen(false)}
            session="start"
          >
            <EuiFlyoutBody>
              <EuiButton onClick={() => setIsSecondOpen(true)}>
                Open another session
              </EuiButton>
            </EuiFlyoutBody>
          </EuiFlyout>
        )}
        {isSecondOpen && (
          <EuiFlyout
            aria-label="Rule details"
            flyoutMenuProps={{ title: 'Rule details', iconType: 'gear' }}
            onClose={() => setIsSecondOpen(false)}
            session="start"
          >
            <EuiFlyoutBody>
              Use Back or the history menu to return to the first session.
            </EuiFlyoutBody>
          </EuiFlyout>
        )}
      </>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const ChildBackground: Story = {
  render: function Render(_args: EuiFlyoutProps) {
    const [isMainOpen, setIsMainOpen] = useState(false);
    const [isChildOpen, setIsChildOpen] = useState(false);
    const titleId = useGeneratedHtmlId({ prefix: 'childBgFlyoutTitle' });

    return (
      <>
        <EuiButton onClick={() => setIsMainOpen(true)}>Show session</EuiButton>
        {isMainOpen && (
          <EuiFlyout
            aria-labelledby={titleId}
            onClose={() => setIsMainOpen(false)}
            session="start"
            size="m"
          >
            <EuiFlyoutHeader hasBorder>
              <EuiTitle size="m">
                <h2 id={titleId}>Alert overview</h2>
              </EuiTitle>
            </EuiFlyoutHeader>
            <EuiFlyoutBody>
              <EuiButton onClick={() => setIsChildOpen(true)}>
                Show details
              </EuiButton>
            </EuiFlyoutBody>
            {isChildOpen && (
              <EuiFlyout
                aria-label="Alert details"
                flyoutMenuProps={{ title: 'Alert details' }}
                hasChildBackground
                onClose={() => setIsChildOpen(false)}
                size="s"
              >
                <EuiFlyoutBody>Details of the alert</EuiFlyoutBody>
              </EuiFlyout>
            )}
          </EuiFlyout>
        )}
      </>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const ResizableSession: Story = {
  render: function Render(_args: EuiFlyoutProps) {
    const [isMainOpen, setIsMainOpen] = useState(false);
    const [isChildOpen, setIsChildOpen] = useState(false);
    const titleId = useGeneratedHtmlId({ prefix: 'resizableSessionTitle' });

    return (
      <>
        <EuiButton onClick={() => setIsMainOpen(true)}>Show session</EuiButton>
        {isMainOpen && (
          <EuiFlyout
            aria-labelledby={titleId}
            maxWidth={800}
            minWidth={300}
            onClose={() => setIsMainOpen(false)}
            resizable
            session="start"
          >
            <EuiFlyoutHeader hasBorder>
              <EuiTitle size="m">
                <h2 id={titleId}>Alert overview</h2>
              </EuiTitle>
            </EuiFlyoutHeader>
            <EuiFlyoutBody>
              <EuiButton onClick={() => setIsChildOpen(true)}>
                Show details
              </EuiButton>
            </EuiFlyoutBody>
            {isChildOpen && (
              <EuiFlyout
                aria-label="Alert details"
                flyoutMenuProps={{ title: 'Alert details' }}
                minWidth={250}
                onClose={() => setIsChildOpen(false)}
                resizable
                size="s"
              >
                <EuiFlyoutBody>Details of the alert</EuiFlyoutBody>
              </EuiFlyout>
            )}
          </EuiFlyout>
        )}
      </>
    );
  },
  parameters: { vrt: { skip: true } },
};
