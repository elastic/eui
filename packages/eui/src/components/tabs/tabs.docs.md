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

`EuiTabs` needs `EuiTab` components as direct children. Use `prepend` and `append` on `EuiTab` to add content before and after the label.

### Size

Use the default (medium) `size` in most cases. Use `s` inside popovers or small containers. Use `l` for primary page navigation, such as in `EuiPageHeader`.

### Width and border

Use `expand` to stretch tabs evenly across the width. `bottomBorder` is on by default. Set `bottomBorder={false}` when the container already has a border, such as a flyout header.

### Spacing

Add a spacer between the tabs and the content, the same size as the surrounding padding.

## Guidelines

### Scope

Use tabs to organize in-page content. Each tab holds a segment of information for the current subject.

Don't use tabs to change global navigation. Breadcrumbs and main navigation should not change. Only the URL hash should change.

### URL hash

For primary page content, set `href` on `EuiTab` to change the URL hash. This keeps the selection in the browser history and works with the back button. When a page loads with a URL hash for a tab, show that tab by setting `isSelected` from it.

Don't set `href` when a page has more than one set of tabs, or for non-primary content.

## API

<!-- eui-api definitions="EuiTabs:tabs/tabs,EuiTab:tabs/tab" -->

## Related guidance

- [Tabbed content](/docs/components/tabbed-content/)
