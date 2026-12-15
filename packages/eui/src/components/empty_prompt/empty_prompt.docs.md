---
title: Empty prompt
description: 'A placeholder for pages or sections with no content, also used for loading and error states.'
docs_path: empty-prompt
---

# Empty prompt

`EuiEmptyPrompt` builds an empty state. Use it to replace a whole page or part of a product that has no content. It also covers loading and error states.

<!-- eui-story id="display-euiemptyprompt--basic" label="EuiEmptyPrompt" height="360" width="768" controls="color,layout" -->

## Types

`EuiEmptyPrompt` is more than an empty page placeholder. Pick a type to see the most common empty states. Each one has a goal for the user and a recommended action.

<!-- eui-story id="display-euiemptyprompt--empty-states" snippet_id="display-euiemptyprompt--basic" label="EuiEmptyPrompt types" height="360" controls="type" -->

- **First time use**: help users start using the product. Offer the actions specific to first use, such as "Add cases" or "Create job".
- **No privileges**: explain why users have no access and what to do to get it. Offer a way to request permission.
- **No results**: explain why the search matched nothing and how to get better results. Offer to refresh, try again or reformat the data.
- **Error loading data**: explain why the data did not load and what users can do about it. No action is specified.
- **Error pages (4xx and 5xx)**: explain that a client or server error happened. Offer to go home or go back.
- **License upgrade**: explain that the license does not include the feature and how to upgrade. Offer to start a trial or upgrade.
- **Loading**: show that the data is loading. No action is specified.

For no data use cases, consider an [EuiCard](/docs/components/card/). In Kibana, pass a no data configuration to your `KibanaPageTemplate` to show a UI that guides users to add data.

## Usage

### Content and actions

No single piece of content is required, but each prompt should have at least a `title` (wrapped in an HTML heading element) and/or a `body`. Most prompts also have one or more `actions` that promote the primary calls to action. Provide a `footer` to direct users to make informed decisions.

### Less content, more actions

Remove parts of the prompt to simplify it. Pass an array to `actions` for several. List primary actions first, then secondary actions as `EuiButtonEmpty`.

<!-- eui-story id="display-euiemptyprompt--multiple-actions" label="EuiEmptyPrompt actions" height="224" -->

### Icons and illustrations

Use `iconType`, or `icon` for a custom icon, illustration or loading component.

<!-- eui-story id="display-euiemptyprompt--with-illustration" label="EuiEmptyPrompt illustration" height="281" -->

### Title sizes and icon colors

Change `titleSize` to any of the [EuiTitle sizes](/docs/components/title/) and `iconColor` to adjust the look. When you use an application or solution logo as the `iconType`, reset it to its multi-tone colors with `iconColor="default"`.

<!-- eui-story id="display-euiemptyprompt--title-and-icon-style" label="EuiEmptyPrompt title and icon" height="156" controls="titleSize" -->

### Panel options

The empty prompt is wrapped in [EuiPanel](/docs/components/panel/), which is `transparent` by default. `color`, `hasBorder` and `paddingSize` are passed to the panel. Changing `color` also tries to adjust the `iconColor` and the `footer` color. See [Panel color](#panel-color) for when to use which color.

<!-- eui-story id="display-euiemptyprompt--panel-options" label="EuiEmptyPrompt panel" height="100" controls="color,hasBorder,paddingSize" -->

### Loading and error prompts

An empty prompt can show loading and error states with the same patterns.

For a loading state, pass a loading component such as [EuiLoadingLogo](/docs/components/loading-logo/), instead of an `iconType`.

<!-- eui-story id="display-euiemptyprompt--loading" label="EuiEmptyPrompt loading" height="160" -->

For an error state, set `color="danger"`.

<!-- eui-story id="display-euiemptyprompt--error-state" label="EuiEmptyPrompt error" height="188" -->

### Layout

`layout` is `vertical` (default) or `horizontal`. Empty states should be short and to the point, so `vertical` is enough most of the time. It center aligns all the content, and that alignment only works with small content.

Use `horizontal` for long body text with several calls to action. It works best with a larger graphic, such as an illustration, as the `icon`. For consistency, provide the illustration with `EuiImage` and `size="fullWidth"`.

<!-- eui-story id="display-euiemptyprompt--horizontal" label="EuiEmptyPrompt horizontal" height="519" width="768" -->

### Using in a page template

Inside [EuiPageTemplate](/docs/components/page-template/), use the namespaced `EuiPageTemplate.EmptyPrompt` so the template decides how to show the prompt, based on the rest of the template configuration.

<!-- eui-story id="display-euiemptyprompt--inside-page-template" label="EuiEmptyPrompt page template" height="320" -->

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

<!-- eui-do id="display-euiemptyprompt--short-text-vertical" text="Use the vertical layout when the text is 1 to 2 sentences." height="252" -->

<!-- eui-do id="display-euiemptyprompt--long-text-horizontal" text="Use the horizontal layout when you have a long description, and you can provide an illustration." height="520" width="768" -->

### Icons and illustrations

Icons and illustrations must first communicate meaning. They are also a chance to delight users and show the Elastic brand.

Illustrations stand out, so use one illustration per page. Several illustrations can make the page too crowded. An illustration works better in a horizontal layout. Avoid icons and illustrations that mean nothing or do not relate to the content.

<!-- eui-do id="display-euiemptyprompt--illustration-horizontal" text="An illustration works better in a horizontal layout." height="480" width="768" -->

<!-- eui-dont id="display-euiemptyprompt--unrelated-icon" text="Avoid using icons and illustrations that don't mean anything and are not related to the content." height="252" -->

### Panel color

Pick the panel `color` for the page template. If the empty prompt sits inside another component, consider `transparent`.

- Centered content with a sidebar: `color="subdued"`, so users do not get distracted and focus on the content.
- Centered body without a sidebar: `color="plain"`, so users focus on the content.
- Several panels on the page: `color="plain"` and `hasBorder`. The other panels should also have borders for consistency.
- Error: `color="danger"`, to emphasize that an error happened.

### Learn more links

"Learn more" links are optional. Use them to link to documentation with more detailed help.

Put the link after the body when the prompt has no call to action. When there is a call to action, put the link in the footer.

<!-- eui-do id="display-euiemptyprompt--learn-more-after-body" text="Add the 'Learn more' link after the description when the empty prompt doesn't contain a call to action." height="208" -->

<!-- eui-do id="display-euiemptyprompt--learn-more-in-footer" text="Add the 'Learn more' link in the footer when the empty prompt contains a call to action." height="316" -->

### Multiple empty states

When a page has several empty states, avoid several primary actions and several icons or illustrations. Use secondary actions and no icons or illustrations to reduce visual noise. To make one empty state stand out, consider an illustration or a primary action for it. Do not mix different types of empty states. Be consistent.

<!-- eui-do id="display-euiemptyprompt--multiple-empty-states-secondary" text="Use secondary actions and no icons or illustrations when displaying multiple empty states." height="192" width="768" -->

<!-- eui-dont id="display-euiemptyprompt--mixed-empty-states" text="Avoid mixing different types of empty states. Be consistent." height="248" width="768" -->

## API

<!-- eui-api definitions="EuiEmptyPrompt:empty_prompt/empty_prompt" -->

## Related guidance

- [Panel](/docs/components/panel/)
- [Page template](/docs/components/page-template/)
- [Error page](/docs/patterns/error-messages/error-page/)
