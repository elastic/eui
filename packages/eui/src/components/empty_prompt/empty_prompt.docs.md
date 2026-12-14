---
title: Empty prompt
description: 'A placeholder for pages or sections with no content, also used for loading and error states.'
docs_path: empty-prompt
---

# Empty prompt

`EuiEmptyPrompt` builds an empty state. Use it to replace a whole page or part of a product that has no content. It also covers loading and error states.

<!-- eui-story id="display-euiemptyprompt--documentation" label="EuiEmptyPrompt" height="360" controls="color,layout" -->

## Types

`EuiEmptyPrompt` is more than an empty page placeholder. These are the most common empty states, with the goal of each and the recommended page template usage.

| Type | When | Goal | Action |
| --- | --- | --- | --- |
| First time use | The user opens a feature for the first time. | Help users understand how to start using the product. | Actions specific to first use, for example "Add cases", "Create job" or "Add workpad". |
| No privileges | The user has no privileges to access a feature. | Help users understand why they have no privileges and what to do to get access. | Request permission. |
| No results | No results matched the search. | Help users understand why the search matched nothing and what to do to get better results. | Refresh, try again, reformat the data or another action specific to the error. |
| Error loading data | An error happened when loading the data. | Help users understand why they face an error and what they can do to solve it. | Not specified. |
| Error pages (4xx and 5xx) | Client and server errors, the 4xx and 5xx status code classes. | Help users understand there is a client or server error. | Go home or go back. |
| License upgrade | The license does not include the feature. | Help users understand they do not have the required license and what to do to upgrade. | Start a trial or upgrade the license. |
| Loading | The page or content is loading. | Help users understand that the data is loading. | Not specified. |

For no data use cases, consider an [EuiCard](/docs/components/card/). In Kibana, pass a no data configuration to your `KibanaPageTemplate` to show a UI that guides users to add data.

## Usage

### Content and actions

No single piece of content is required, but each prompt should have at least a `title` (wrapped in an HTML heading element) and/or a `body`. Most prompts also have one or more `actions` that promote the primary calls to action. Provide a `footer` to direct users to make informed decisions.

### Less content, more actions

Remove parts of the prompt to simplify it. Pass an array to `actions` for several. List primary actions first, then secondary actions as `EuiButtonEmpty`.

### Icons and illustrations

Use `iconType`, or `icon` for a custom icon, illustration or loading component.

### Title sizes and icon colors

Change `titleSize` to any of the [EuiTitle sizes](/docs/components/title/) and `iconColor` to adjust the look. When you use an application or solution logo as the `iconType`, reset it to its multi-tone colors with `iconColor="default"`.

### Panel options

The empty prompt is wrapped in [EuiPanel](/docs/components/panel/), which is `transparent` by default. `color`, `hasBorder` and `paddingSize` are passed to the panel. Changing `color` also tries to adjust the `iconColor` and the `footer` color. See [Panel color](#panel-color) for when to use which color.

### Loading and error prompts

An empty prompt can show loading and error states with the same patterns.

For a loading state, pass a loading component such as [EuiLoadingLogo](/docs/components/loading-logo/), instead of an `iconType`. For an error state, set `color="danger"`.

### Layout

`layout` is `vertical` (default) or `horizontal`. Empty states should be short and to the point, so `vertical` is enough most of the time. It center aligns all the content, and that alignment only works with small content.

Use `horizontal` for long body text with several calls to action. It works best with a larger graphic, such as an illustration, as the `icon`. For consistency, provide the illustration with `EuiImage` and `size="fullWidth"`.

### Using in a page template

Inside [EuiPageTemplate](/docs/components/page-template/), use the namespaced `EuiPageTemplate.EmptyPrompt` so the template decides how to show the prompt, based on the rest of the template configuration.

<!-- eui-story id="display-euiemptyprompt--documentation-page-template" label="EuiEmptyPrompt page template" height="320" -->

You can tie several types of empty states together in a page template for a seamless loading to empty or loading to error experience. Set a fixed height on the container to avoid jumps on the page as the state changes.

## Guidelines

### Anatomy

A useful empty state lets the user know what is happening, why it is happening and what to do about it. Follow this pattern:

1. **Icon or illustration (optional):** a meaningful representation of the solution or context.
2. **Title:** answers "What is happening?". Is it an error? Is it loading?
3. **Body:** why is it happening? Explain why the space is empty and guide users through the required actions.
4. **Actions:** answer "What will solve the issue?". Lead users to take action or guide them to the next steps.
5. **Footer (optional):** reference documentation or link to an area where users can learn more about the issue.

### Vertical and horizontal layouts

Use the vertical layout when the content is small: a title and two paragraphs at most, or 1 to 2 sentences. It works with an icon, an illustration or no icon.

Use the horizontal layout when you have a long body, several actions and a footer, and you can provide an illustration. An illustration is required for this layout.

### Icons and illustrations

Icons and illustrations must first communicate meaning. They are also a chance to delight users and show the Elastic brand.

Illustrations stand out, so use one illustration per page. Several illustrations can make the page too crowded. An illustration works better in a horizontal layout. Avoid icons and illustrations that mean nothing or do not relate to the content.

### Panel color

Pick the panel `color` for the page template. If the empty prompt sits inside another component, consider `transparent`.

- Centered content with a sidebar: `color="subdued"`, so users do not get distracted and focus on the content.
- Centered body without a sidebar: `color="plain"`, so users focus on the content.
- Several panels on the page: `color="plain"` and `hasBorder`. The other panels should also have borders for consistency.
- Error: `color="danger"`, to emphasize that an error happened.

### Learn more links

"Learn more" links are optional. Use them to link to documentation with more detailed help.

Put the link after the body when the prompt has no call to action. When there is a call to action, put the link in the footer.

### Multiple empty states

When a page has several empty states, avoid several primary actions and several icons or illustrations. Use secondary actions and no icons or illustrations to reduce visual noise. To make one empty state stand out, consider an illustration or a primary action for it. Do not mix different types of empty states. Be consistent.

## API

<!-- eui-api definitions="EuiEmptyPrompt:empty_prompt/empty_prompt" -->

## Related guidance

- [Panel](/docs/components/panel/)
- [Page template](/docs/components/page-template/)
- [Error page](/docs/patterns/error-messages/error-page/)
