---
title: Tabbed content
description: 'Tabs that show the content of the selected tab, with selection handled for you.'
docs_path: tabbed-content
---

# Tabbed content

`EuiTabbedContent` pairs tabs with their content and shows the content of the selected tab. Use it instead of [Tabs](/docs/components/tabs/) when you don't need to manage the content yourself.

<!-- eui-story id="navigation-euitabbedcontent--documentation" label="EuiTabbedContent" height="88" -->

## Usage

- Pass `tabs` as objects with a unique `id`, a `name` and `content`. Tabs also accept `prepend`, `append` and `disabled`.
- Set `initialSelectedTab` to choose the first tab and let the component keep the selection.
- To control selection yourself, set `selectedTab` and update it in `onTabClick`. This helps when other UI changes the tab.
- `autoFocus="selected"` focuses the selected tab when tabbing in. It suits popovers and flyouts. The default `initial` focuses the first tab.
- `size` and `expand` work as on `EuiTabs`.
- Add a spacer at the top of each tab's `content` to separate it from the tabs.

## Guidelines

- The guidelines for [Tabs](/docs/components/tabs/) apply here too.

## API

<!-- eui-api definitions="EuiTabbedContent:tabs/tabbed_content/tabbed_content" -->

## Related guidance

- [Tabs](/docs/components/tabs/)
