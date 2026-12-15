/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { userEvent, waitFor, within, expect } from 'storybook/test';

import { VRT_SELECTORS, playDecorator } from '../../../.storybook/vrt';
import {
  EuiAvatar,
  EuiBadge,
  EuiButton,
  EuiCollapsibleNav,
  EuiCollapsibleNavGroup,
  EuiFlexItem,
  EuiFlyout,
  EuiFlyoutBody,
  EuiFlyoutHeader,
  EuiHeaderLink,
  EuiHeaderLinks,
  EuiHeaderLogo,
  EuiHeaderSectionItemButton,
  EuiIcon,
  EuiLink,
  EuiListGroupItem,
  EuiPageTemplate,
  EuiPopover,
  EuiPortal,
  EuiSelectableMessage,
  EuiSelectableTemplateSitewide,
  EuiShowFor,
  EuiText,
  EuiTitle,
  EuiFlexGroup,
} from '../../components';
import { useEuiTheme, useGeneratedHtmlId } from '../../services';
import { EuiHeader, EuiHeaderProps } from './header';

const meta: Meta<EuiHeaderProps> = {
  title: 'Layout/EuiHeader/EuiHeader',
  component: EuiHeader,
  args: {
    // Component defaults
    position: 'static',
    theme: 'default',
  },
};

export default meta;
type Story = StoryObj<EuiHeaderProps>;

export const Playground: Story = {};

export const Sections: Story = {
  args: {
    position: 'fixed',
    sections: [
      {
        items: [
          <EuiHeaderLogo href="#" aria-label="Go to home page" />,
          <EuiHeaderSectionItemButton aria-label="Spaces menu">
            <EuiAvatar type="space" name="Sales Team" size="s" />
          </EuiHeaderSectionItemButton>,
        ],
        breadcrumbs: [
          { text: 'Management', href: '#' },
          { text: 'Users', href: '#' },
          { text: 'Create' },
        ],
        breadcrumbProps: {
          'aria-label': 'Header sections breadcrumbs',
        },
      },
      {
        items: [
          <EuiHeaderLinks aria-label="App navigation dark theme example">
            <EuiHeaderLink isActive>Docs</EuiHeaderLink>
            <EuiHeaderLink>Code</EuiHeaderLink>
            <EuiHeaderLink iconType="help"> Help</EuiHeaderLink>
          </EuiHeaderLinks>,
          <EuiHeaderSectionItemButton aria-label="Account menu">
            <EuiAvatar name="John Username" size="s" />
          </EuiHeaderSectionItemButton>,
          <EuiHeaderSectionItemButton
            notification="1"
            aria-label="Apps menu with 1 new app"
          >
            <EuiIcon type="apps" size="m" aria-hidden={true} />
          </EuiHeaderSectionItemButton>,
        ],
      },
    ],
  },
};

export const DarkThemeWithSitewideSearch: Story = {
  parameters: {
    layout: 'fullscreen',
    controls: { include: ['theme'] },
    vrt: { selector: VRT_SELECTORS.portal },
  },
  play: playDecorator(async ({ bodyElement }) => {
    await waitFor(() =>
      expect(bodyElement.querySelector('[data-popover-open]')).toBeVisible()
    );
  }),
  args: {
    theme: 'dark',
    position: 'fixed',
    sections: [
      {
        items: [<EuiHeaderLogo logoType="horizontal" href="" />],
      },
      {
        items: [
          <EuiSelectableTemplateSitewide
            options={[
              {
                label: 'Welcome dashboards',
                icon: {
                  type: 'clock',
                  color: 'subdued',
                },
                avatar: { name: 'Default Space' },
                meta: [
                  {
                    text: 'Dashboard',
                    type: 'application',
                    highlightSearchString: true,
                  },
                ],
              },
            ]}
            searchProps={{
              append: '⌘K',
              compressed: true,
            }}
            popoverButton={
              <EuiHeaderSectionItemButton aria-label="Sitewide search">
                <EuiIcon type="magnify" size="m" aria-hidden={true} />
              </EuiHeaderSectionItemButton>
            }
            popoverButtonBreakpoints={['xs', 's']}
            popoverProps={{
              isOpen: true,
              repositionOnScroll: true, // Necessary when placing search in a fixed component
            }}
            colorModes={{
              search: 'dark',
              popover: 'global',
            }}
          />,
        ],
      },
      {
        items: [
          <EuiHeaderSectionItemButton
            notification={true}
            aria-label="Notifications: Updates available"
          >
            <EuiIcon type="popper" size="m" aria-hidden={true} />
          </EuiHeaderSectionItemButton>,
        ],
      },
    ],
  },
};

const MultipleFixedHeadersExample = () => {
  const [fixedHeadersCount, setFixedHeadersCount] = useState(3);
  const [isFlyoutOpen, setIsFlyoutOpen] = useState(false);

  const sections = [
    {
      items: [<EuiHeaderLogo href="#" aria-label="Go to home page" />],
    },
    {
      items: [
        <EuiButton size="s" onClick={() => setIsFlyoutOpen(!isFlyoutOpen)}>
          Toggle flyout
        </EuiButton>,
      ],
    },
  ];

  return (
    <EuiPageTemplate>
      <EuiPageTemplate.Section>
        The page template and flyout should automatically adjust dynamically to
        the number of fixed headers on the page.
        {isFlyoutOpen && (
          <EuiFlyout onClose={() => setIsFlyoutOpen(false)}>
            The flyout position and mask should automatically adjust dynamically
            to the number of fixed headers on the page.
          </EuiFlyout>
        )}
        <br />
        <br />
        <EuiButton
          iconType="minusCircle"
          disabled={fixedHeadersCount <= 0}
          onClick={() => setFixedHeadersCount((count) => count - 1)}
        >
          Remove a fixed header
        </EuiButton>
        &emsp;
        <EuiButton
          fill
          iconType="plusCircle"
          onClick={() => setFixedHeadersCount((count) => count + 1)}
        >
          Add a fixed header
        </EuiButton>
        <br />
        <br />
        {/* Always render at least one static header so we can toggle/test the flyout */}
        <EuiHeader
          position={fixedHeadersCount ? 'fixed' : 'static'}
          sections={sections}
        />
        {/* Conditionally render additional fixed headers */}
        {Array.from({ length: fixedHeadersCount - 1 }).map((_, i) => (
          <EuiHeader key={i} position="fixed" sections={sections} />
        ))}
      </EuiPageTemplate.Section>
    </EuiPageTemplate>
  );
};

export const MultipleFixedHeaders: Story = {
  parameters: {
    layout: 'fullscreen',
    codeSnippet: {
      resolveChildren: true,
    },
    vrt: { selector: VRT_SELECTORS.portal },
  },
  render: (args) => <MultipleFixedHeadersExample {...args} />,
  play: playDecorator(async ({ bodyElement }) => {
    const body = within(bodyElement);
    await userEvent.click(
      body.getAllByRole('button', { name: 'Toggle flyout' })[0]
    );
    await waitFor(() => expect(body.getByRole('dialog')).toBeVisible());
    await waitFor(() =>
      expect(
        body.getByText(/flyout position and mask should automatically adjust/i)
      ).toBeVisible()
    );
  }),
};

/**
 * Docs fullscreen examples
 */

const ElasticNavigationPatternExample = () => {
  const { euiTheme } = useEuiTheme();

  const guideHeaderCollapsibleNavId = useGeneratedHtmlId({
    prefix: 'guideHeaderCollapsibleNav',
  });
  const guideHeaderAlertFlyoutId = useGeneratedHtmlId({
    prefix: 'guideHeaderAlertFlyout',
  });
  const guideHeaderAlertFlyoutTitleId = useGeneratedHtmlId({
    prefix: 'guideHeaderAlertFlyoutTitle',
  });
  const guideHeaderUserPopoverId = useGeneratedHtmlId({
    prefix: 'guideHeaderUserPopover',
  });
  const guideHeaderSpacesPopoverId = useGeneratedHtmlId({
    prefix: 'guideHeaderSpacesPopover',
  });
  const guideHeaderDeploymentPopoverId = useGeneratedHtmlId({
    prefix: 'guideHeaderDeploymentPopover',
  });

  /**
   * Collapsible Nav
   */
  const [navIsOpen, setNavIsOpen] = useState(
    JSON.parse(String(localStorage.getItem('navIsDocked'))) || false
  );
  const [navIsDocked, setNavIsDocked] = useState(
    JSON.parse(String(localStorage.getItem('navIsDocked'))) || false
  );
  const collapsibleNav = (
    <EuiCollapsibleNav
      id={guideHeaderCollapsibleNavId}
      aria-label="Main navigation"
      isOpen={navIsOpen}
      isDocked={navIsDocked}
      button={
        <EuiHeaderSectionItemButton
          aria-label="Toggle main navigation"
          onClick={() => setNavIsOpen(!navIsOpen)}
        >
          <EuiIcon type={'menu'} size="m" aria-hidden="true" />
        </EuiHeaderSectionItemButton>
      }
      onClose={() => setNavIsOpen(false)}
    >
      <EuiFlexItem className="eui-yScroll">
        {/* Docs callout */}
        <EuiCollapsibleNavGroup background="none" title="EuiCollapsibleNav">
          <EuiText size="s" color="subdued" style={{ padding: '0 8px 8px' }}>
            <p>
              Please see the component page for{' '}
              <EuiLink href="https://eui.elastic.co/docs/components/navigation/collapsible-nav/">
                <strong>EuiCollapsibleNav</strong>
              </EuiLink>{' '}
              on how to configure your navigation.
            </p>
          </EuiText>
        </EuiCollapsibleNavGroup>
      </EuiFlexItem>
      <EuiFlexItem grow={false}>
        {/* Docking button only for larger screens that can support it*/}
        <EuiShowFor sizes={['l', 'xl']}>
          <EuiCollapsibleNavGroup>
            <EuiListGroupItem
              color="subdued"
              label={`${navIsDocked ? 'Undock' : 'Dock'} navigation`}
              onClick={() => {
                setNavIsDocked(!navIsDocked);
                localStorage.setItem(
                  'navIsDocked',
                  JSON.stringify(!navIsDocked)
                );
              }}
              iconType={navIsDocked ? 'lock' : 'lockOpen'}
            />
          </EuiCollapsibleNavGroup>
        </EuiShowFor>
      </EuiFlexItem>
    </EuiCollapsibleNav>
  );

  /**
   * Header Alerts
   */
  const [isAlertFlyoutVisible, setIsAlertFlyoutVisible] = useState(false);
  const headerAlerts = (
    <EuiPortal>
      <EuiFlyout
        onClose={() => setIsAlertFlyoutVisible(false)}
        size="s"
        id={guideHeaderAlertFlyoutId}
        aria-labelledby={guideHeaderAlertFlyoutTitleId}
      >
        <EuiFlyoutHeader hasBorder>
          <EuiTitle size="s">
            <h2 id={guideHeaderAlertFlyoutTitleId}>EuiHeaderAlert</h2>
          </EuiTitle>
        </EuiFlyoutHeader>
        <EuiFlyoutBody>
          <EuiText size="s" color="subdued">
            <p>
              Please see the component page for{' '}
              <EuiLink href="https://eui.elastic.co/docs/components/layout/header#header-notifications">
                <strong>EuiHeaderAlert</strong>
              </EuiLink>{' '}
              on how to configure your alerts.
            </p>
          </EuiText>
        </EuiFlyoutBody>
      </EuiFlyout>
    </EuiPortal>
  );

  /**
   * User Menu
   */
  const [isUserMenuVisible, setIsUserMenuVisible] = useState(false);
  const userMenu = (
    <EuiPopover
      id={guideHeaderUserPopoverId}
      repositionOnScroll
      button={
        <EuiHeaderSectionItemButton
          aria-controls={guideHeaderUserPopoverId}
          aria-expanded={isUserMenuVisible}
          aria-haspopup="true"
          aria-label="User menu"
          onClick={() => setIsUserMenuVisible(!isUserMenuVisible)}
        >
          <EuiAvatar name="John Username" size="s" />
        </EuiHeaderSectionItemButton>
      }
      isOpen={isUserMenuVisible}
      anchorPosition="downRight"
      closePopover={() => setIsUserMenuVisible(false)}
    >
      <div style={{ width: 320 }}>
        <EuiText size="s" color="subdued">
          <p>
            Please see the component page for{' '}
            <EuiLink href="https://eui.elastic.co/docs/components/layout/header">
              <strong>EuiHeader</strong>
            </EuiLink>{' '}
            on how to configure your user menu.
          </p>
        </EuiText>
      </div>
    </EuiPopover>
  );

  /**
   * Spaces Menu
   */
  const [isSpacesMenuVisible, setIsSpacesMenuVisible] = useState(false);
  const spacesMenu = (
    <EuiPopover
      id={guideHeaderSpacesPopoverId}
      repositionOnScroll
      button={
        <EuiHeaderSectionItemButton
          aria-controls={guideHeaderSpacesPopoverId}
          aria-expanded={isSpacesMenuVisible}
          aria-haspopup="true"
          aria-label="Spaces menu"
          onClick={() => setIsSpacesMenuVisible(!isSpacesMenuVisible)}
        >
          <EuiAvatar type="space" name="Default Space" size="s" />
        </EuiHeaderSectionItemButton>
      }
      isOpen={isSpacesMenuVisible}
      anchorPosition="downRight"
      closePopover={() => setIsSpacesMenuVisible(false)}
    >
      <div style={{ width: 320 }}>
        <EuiText size="s" color="subdued">
          <p>
            Please see the component page for{' '}
            <EuiLink href="https://eui.elastic.co/docs/components/layout/header">
              <strong>EuiHeader</strong>
            </EuiLink>{' '}
            on how to configure your spaces menu.
          </p>
        </EuiText>
      </div>
    </EuiPopover>
  );

  /**
   * Deployment Menu
   */
  const [isDeploymentMenuVisible, setIsDeploymentMenuVisible] = useState(false);
  const deploymentMenu = (
    <EuiPopover
      id={guideHeaderDeploymentPopoverId}
      repositionOnScroll
      button={
        <EuiBadge
          color={euiTheme.colors.darkestShade}
          iconType="chevronSingleDown"
          iconSide="right"
          aria-controls={guideHeaderDeploymentPopoverId}
          aria-expanded={isDeploymentMenuVisible}
          aria-haspopup="true"
          onClickAriaLabel="Current deployment: Production logs. Click to open deployment menu."
          onClick={() => setIsDeploymentMenuVisible(!isDeploymentMenuVisible)}
        >
          Production logs
        </EuiBadge>
      }
      isOpen={isDeploymentMenuVisible}
      anchorPosition="downRight"
      closePopover={() => setIsDeploymentMenuVisible(false)}
    >
      <EuiText size="s" color="subdued">
        <p>Deployment menu pattern TBD</p>
      </EuiText>
    </EuiPopover>
  );

  /**
   * Sitewide search
   */
  const search = (
    <EuiSelectableTemplateSitewide
      options={[]}
      colorModes={{
        search: 'dark',
        popover: 'global',
      }}
      searchProps={{
        append: '⌘K',
        compressed: true,
      }}
      popoverButton={
        <EuiHeaderSectionItemButton aria-label="Sitewide search">
          <EuiIcon type="magnify" size="m" aria-hidden={true} />
        </EuiHeaderSectionItemButton>
      }
      popoverButtonBreakpoints={['xs', 's']}
      popoverProps={{
        repositionOnScroll: true, // Necessary when placing search in a fixed component
      }}
      emptyMessage={
        <EuiSelectableMessage style={{ minHeight: 300 }}>
          <p>
            Please see the component page for{' '}
            <EuiLink href="https://eui.elastic.co/docs/components/forms/selection/selectable/">
              <strong>EuiSelectableTemplateSitewide</strong>
            </EuiLink>{' '}
            on how to configure your sitewide search.
          </p>
        </EuiSelectableMessage>
      }
    />
  );

  return (
    <>
      <EuiHeader
        theme="dark"
        position="fixed"
        sections={[
          {
            items: [
              <EuiHeaderLogo logoType="horizontal" href="" />,
              deploymentMenu,
            ],
          },
          {
            items: [<EuiShowFor sizes={['m', 'l', 'xl']}>{search}</EuiShowFor>],
          },
          {
            items: [
              <EuiShowFor sizes={['xs', 's']}>{search}</EuiShowFor>,
              <EuiHeaderSectionItemButton
                notification={true}
                aria-label="Notifications: Updates available"
                onClick={() => setIsAlertFlyoutVisible(!isAlertFlyoutVisible)}
              >
                <EuiIcon type="popper" size="m" aria-hidden={true} />
              </EuiHeaderSectionItemButton>,
              userMenu,
            ],
          },
        ]}
      />
      <EuiHeader
        position="fixed"
        sections={[
          {
            items: [collapsibleNav, spacesMenu],
            breadcrumbs: [
              {
                text: 'Management',
                onClick: () => {},
              },
              {
                text: 'Users',
              },
            ],
          },
          {
            items: [
              <EuiHeaderLinks
                popoverProps={{
                  repositionOnScroll: true, // Necessary when placing search in a fixed component
                }}
              >
                <EuiHeaderLink color="primary">Share</EuiHeaderLink>
                <EuiHeaderLink color="primary">Clone</EuiHeaderLink>
              </EuiHeaderLinks>,
            ],
          },
        ]}
      />

      {isAlertFlyoutVisible ? headerAlerts : null}
    </>
  );
};

export const ElasticNavigationPattern: Story = {
  parameters: {
    layout: 'fullscreen',
    codeSnippet: {
      resolveChildren: true,
    },
    vrt: { selector: VRT_SELECTORS.portal },
  },
  render: (args) => <ElasticNavigationPatternExample {...args} />,
  play: playDecorator(async ({ bodyElement }) => {
    const body = within(bodyElement);
    await userEvent.click(
      body.getByRole('button', { name: /Notifications: Updates available/i })
    );
    await waitFor(() => expect(body.getByRole('dialog')).toBeVisible());
    await waitFor(() =>
      expect(
        body.getByRole('heading', { name: 'EuiHeaderAlert' })
      ).toBeVisible()
    );
  }),
};

export const Basic: Story = {
  args: { theme: 'default' },
  argTypes: {
    theme: { control: 'select', options: ['default', 'dark'] },
  },
  render: ({ theme }: EuiHeaderProps) => (
    <EuiHeader
      sections={[
        {
          items: [<EuiHeaderLogo href="#" aria-label="Go to home page" />],
          breadcrumbs: [{ text: 'Management', href: '#' }, { text: 'Users' }],
        },
        {
          items: [
            <EuiHeaderLinks>
              <EuiHeaderLink>Docs</EuiHeaderLink>
              <EuiHeaderLink>Support</EuiHeaderLink>
            </EuiHeaderLinks>,
          ],
        },
      ]}
      theme={theme}
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const Stacked: Story = {
  render: (_args: EuiHeaderProps) => (
    <EuiFlexGroup direction="column" gutterSize="none">
      <EuiFlexItem grow={false}>
        <EuiHeader
          theme="dark"
          sections={[
            {
              items: [<EuiHeaderLogo href="#" aria-label="Go to home page" />],
            },
            {
              items: [
                <EuiHeaderSectionItemButton aria-label="Account menu">
                  <EuiAvatar name="John Username" size="s" />
                </EuiHeaderSectionItemButton>,
              ],
            },
          ]}
        />
      </EuiFlexItem>
      <EuiFlexItem grow={false}>
        <EuiHeader
          sections={[
            {
              items: [
                <EuiHeaderSectionItemButton aria-label="Space menu">
                  <EuiAvatar type="space" name="Default Space" size="s" />
                </EuiHeaderSectionItemButton>,
              ],
              breadcrumbs: [
                { text: 'Management', href: '#' },
                { text: 'Users' },
              ],
            },
          ]}
        />
      </EuiFlexItem>
    </EuiFlexGroup>
  ),
  parameters: { vrt: { skip: true } },
};

export const Notification: Story = {
  render: (_args: EuiHeaderProps) => (
    <EuiHeader
      sections={[
        {
          items: [<EuiHeaderLogo href="#" aria-label="Go to home page" />],
        },
        {
          items: [
            <EuiHeaderSectionItemButton
              aria-label="Updates menu with 3 new updates"
              notification="3"
            >
              <EuiIcon type="cheer" size="m" aria-hidden={true} />
            </EuiHeaderSectionItemButton>,
            <EuiHeaderSectionItemButton
              aria-label="Alerts menu with new alerts"
              notification={true}
            >
              <EuiIcon type="bell" size="m" aria-hidden={true} />
            </EuiHeaderSectionItemButton>,
          ],
        },
      ]}
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const LinksInPopover: Story = {
  render: (_args: EuiHeaderProps) => (
    <EuiHeader
      sections={[
        {
          items: [<EuiHeaderLogo href="#" aria-label="Go to home page" />],
        },
        {
          items: [
            <EuiHeaderLinks
              aria-label="App navigation"
              popoverBreakpoints="all"
            >
              <EuiHeaderLink isActive>Docs</EuiHeaderLink>
              <EuiHeaderLink>Code</EuiHeaderLink>
              <EuiHeaderLink iconType="question">Help</EuiHeaderLink>
            </EuiHeaderLinks>,
          ],
        },
      ]}
    />
  ),
  parameters: { vrt: { skip: true } },
};
