---
title: Empty prompt
description: 'A placeholder for pages or sections with no content, also used for loading and error states.'
docs_path: empty-prompt
---

# Empty prompt

`EuiEmptyPrompt` builds an empty state. Use it to replace a whole page or part of a product that has no content.

<!-- eui-story id="display-euiemptyprompt--documentation" label="EuiEmptyPrompt" height="360" -->

## Usage

- Give it a `title` wrapped in a heading element, a `body`, or both.
- Pass `actions` for the primary calls to action. Use an array for several. List primary actions first, then secondary ones as `EuiButtonEmpty`.
- Use `footer` to point users to more help.
- Use `iconType`, or `icon` for a custom icon, illustration or loading component.
- For a loading state, pass a loading component as `icon`.
- For an error state, set `color="danger"`.
- It is wrapped in `EuiPanel`. The panel is `transparent` by default. `color`, `hasBorder` and `paddingSize` are passed to it. Changing `color` also adjusts `iconColor` and the footer.
- Set `iconColor="default"` to keep the multi-tone colors of an app or solution logo.
- Inside `EuiPageTemplate`, use `EuiPageTemplate.EmptyPrompt` so the template can pick how to show it.

## Guidelines

- Answer three things: what is happening (title), why (body) and what to do next (actions).
- Use `layout="vertical"` (default) for short content, 1 to 2 sentences.
- Use `layout="horizontal"` for long text, several actions and a footer. Provide an illustration as `icon`, as an `EuiImage` with `size="fullWidth"`.
- Icons and illustrations must carry meaning. Use one illustration per page.
- Put a "Learn more" link after the body when there is no action. Put it in the footer when there is an action.
- With several empty states on one page, use secondary actions and no icons or illustrations. Be consistent across them.

## API

<!-- eui-api definitions="EuiEmptyPrompt:empty_prompt/empty_prompt" -->

## Related guidance

- [Panel](/docs/components/panel/)
- [Page template](/docs/components/page-template/)
- [Error page](/docs/patterns/error-messages/error-page/)
