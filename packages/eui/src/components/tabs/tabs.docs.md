---
title: Tabs
description: 'Switch between related content in the same place on a page.'
docs_path: tabs
---

# Tabs

`EuiTabs` wraps `EuiTab` children to organize related but unique content for one subject. Tabs show and hide content with in-page navigation.

<!-- eui-story id="navigation-euitabs-euitabs--documentation" label="EuiTabs" height="68" controls="bottomBorder,expand,size" -->

## Types

Use `EuiTabs` when you control the content and state yourself, with `isSelected` and `onClick` on each `EuiTab`. Use [Tabbed content](/docs/components/tabbed-content/) when you want the component to show each tab's content for you.

## Usage

### Tabs and content

`EuiTabs` is a wrapper that needs `EuiTab` components as direct children. You control the displayed content and the current state with props on `EuiTab`, such as `isSelected` and `onClick`.

### Prepend and append

Use `prepend` and `append` on `EuiTab` to add content before and after the label, such as an icon or a notification badge. This content is excluded from the tab's interactive effects. A tab can also be `disabled`.

<!-- eui-story id="navigation-euitabs-euitabs--tabs-with-icon-and-badge" label="EuiTabs prepend and append" height="68" -->

### Tab sizes

Use the default (medium) `size` in most cases. The small size (`s`) is best inside popovers or other small containers. Reserve the large size (`l`) for primary page navigation, such as inside `EuiPageHeader`.

### Expand

Set `expand` to stretch each tab evenly across the horizontal space. It works well with small tabs in a narrow container, such as a popover.

### Bottom border

`bottomBorder` separates the tab group from the content below and is on by default. Some components, such as flyouts, already provide a border that acts as the divider. In that case set `bottomBorder={false}`.

### Spacing

Add a spacer between the tabs and the content. Use the same size as the surrounding padding.

## Guidelines

### Use tabs to organize in-page content

Each tab should hold a segment of information relevant to the current subject. For more tips, see the Nielsen Norman Group article ["Tabs, Used Right"](https://www.nngroup.com/articles/tabs-used-right/).

### Do not use tabs to update global navigation

Tabs keep users on the same page, visually, and do not change the higher-level navigation, logically. Users stay at the same place in the application. Breadcrumbs and main navigation should not change. Only the URL hash should change.

### Sync the selected tab with the URL

When a page loads with a URL hash for a tab, as set by the `href` prop, show that tab. Set `isSelected` from the hash. With [Tabbed content](/docs/components/tabbed-content/), use `selectedTab`.

### Use `href` for primary page content

For tabs that show primary page content, set `href` on `EuiTab` to change the URL hash. This keeps the selection in the browser history and makes it work with the back button.

### Do not update the URL with multiple sets of tabs

Do not set `href` when a page has more than one set of `EuiTabs`, or for non-primary content.

## API

<!-- eui-api definitions="EuiTabs:tabs/tabs,EuiTab:tabs/tab" -->

## Related guidance

- [Tabbed content](/docs/components/tabbed-content/)
