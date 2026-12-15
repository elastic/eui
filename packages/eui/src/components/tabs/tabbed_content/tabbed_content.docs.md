---
title: Tabbed content
description: 'Tabs that show the content of the selected tab, with selection handled for you.'
docs_path: tabbed-content
---

# Tabbed content

`EuiTabbedContent` pairs tabs with their content and shows the content of the selected tab. Use it instead of [Tabs](/docs/components/tabs/) when you don't need to manage the content yourself.

<!-- eui-story id="navigation-euitabbedcontent--basic" label="EuiTabbedContent" height="88" controls="expand,size" -->

## Types

`EuiTabbedContent` associates tabs with content based on the selected tab. To manage the selected tab and the content yourself, use [Tabs](/docs/components/tabs/).

## Usage

### Tabs and content

Pass `tabs` as objects with a unique `id`, a `name` and `content`. Tabs also accept `prepend`, `append` and `disabled`, as on `EuiTab`. Add a spacer at the top of each tab's `content` to separate it from the tabs.

<!-- eui-story id="navigation-euitabbedcontent--tab-options" label="EuiTabbedContent tab options" height="104" -->

### Initial selection

Set `initialSelectedTab` to choose the first selected tab. The component then keeps the selection state itself. Use `onTabClick` to react to a click.

<!-- eui-story id="navigation-euitabbedcontent--initial-selected-tab" label="EuiTabbedContent initial selection" height="88" -->

### Controlled tabbed content

Set `selectedTab` and update it in `onTabClick` to take complete control of tab selection. This helps when you want to change tabs based on user interaction with another part of the UI. The example below changes the tab from a button outside the component.

<!-- eui-story id="navigation-euitabbedcontent--controlled" label="EuiTabbedContent controlled" height="144" -->

### Focus

`autoFocus="selected"` focuses the selected tab when tabbing in. It suits overlay content such as popovers and flyouts. The default `initial` focuses the first tab.

### Size and width

`size` and `expand` work as on `EuiTabs`: use `s` in small containers, `l` for primary page navigation, and `expand` to stretch the tabs evenly.

## Guidelines

The guidelines for [Tabs](/docs/components/tabs/#guidelines) apply here too: use tabs to organize in-page content, do not use them for global navigation, and use `href` and a synced selection for primary page content.

## API

<!-- eui-api definitions="EuiTabbedContent:tabs/tabbed_content/tabbed_content" -->

## Related guidance

- [Tabs](/docs/components/tabs/)
