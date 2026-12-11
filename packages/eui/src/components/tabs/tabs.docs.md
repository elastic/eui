---
title: Tabs
description: 'Switch between related content in the same place on a page.'
docs_path: tabs
---

# Tabs

`EuiTabs` wraps `EuiTab` children to organize related but unique content for one subject. Tabs show and hide content with in-page navigation. You control the content and state with `isSelected` and `onClick` on each `EuiTab`. For tabs that manage their own content, use [Tabbed content](/docs/components/tabbed-content/).

<!-- eui-story id="navigation-euitabs-euitabs--documentation" label="EuiTabs" height="68" -->

## Usage

- `EuiTabs` needs `EuiTab` components as direct children.
- Use `prepend` and `append` on `EuiTab` to add content before and after the label.
- Use the default (medium) `size` in most cases. Use `s` inside popovers or small containers. Use `l` for primary page navigation, such as in `EuiPageHeader`.
- Use `expand` to stretch tabs evenly across the width.
- `bottomBorder` is on by default. Set `bottomBorder={false}` when the container already has a border, such as a flyout header.
- Add a spacer between the tabs and the content, the same size as the surrounding padding.

## Guidelines

- Use tabs to organize in-page content. Each tab holds a segment of information for the current subject.
- Don't use tabs to change global navigation. Breadcrumbs and main navigation should not change. Only the URL hash should.
- For primary page content, set `href` on `EuiTab` to change the URL hash. This keeps the selection in the browser history and works with the back button.
- When a page loads with a URL hash for a tab, show that tab by setting `isSelected` from it.
- Don't set `href` when a page has more than one set of tabs, or for non-primary content.

## API

<!-- eui-api definitions="EuiTabs:tabs/tabs,EuiTab:tabs/tab" -->

## Related guidance

- [Tabbed content](/docs/components/tabbed-content/)
