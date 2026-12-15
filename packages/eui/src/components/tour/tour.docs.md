---
title: Tour
description: 'Showcase items on a page in an ordered manner with popover steps.'
docs_path: tour
---

# Tour

The tour components are a flexible and customizable way to showcase items on a page in an ordered manner. They augment existing elements on the page without altering their functionality.

<!-- eui-story id="display-euitour-euitourstep--basic" label="EuiTourStep" height="320" width="768" overlay controls="anchorPosition,content,title" -->

## Types

- `EuiTourStep`: the base for building a feature tour or an individual popover for onboarding. It is stateless. All content and actions, including titles, headings and buttons, are customizable through props.
- `useEuiTour`: a hook that manages the state of a multi-step tour.
- `EuiTour`: a render prop component with the same state management as the hook. Use it in React class components and in cases with a single wrapping component.
- `EuiTourStepIndicator`: shows the status of one step. It renders inside the step footer.

## Usage

### Wrap target element

Wrap the element you want to point at as the `children` of `EuiTourStep`. Set `step` and `stepsTotal`, and control the popover with `isStepOpen` and `onFinish`. Use `title` for the name of the step and `subtitle` for the name of the full tour.

### Anchor to DOM element

Instead of wrapping the target element, use the `anchor` prop to specify a DOM node. It accepts an HTML element reference, a function that returns an HTML element, or a CSS selector string such as `anchor="#anchorTarget"`.

The example below runs a two-step tour with `anchor` selectors.

<!-- eui-story id="display-euitour-euitourstep--with-hook" label="EuiTourStep with useEuiTour" height="400" width="768" overlay -->

### Guided tour

In a guided tour, users go through the steps without completing actions on the underlying page. In this case, consider showing both "Close tour" and "Next" buttons. Use `footerAction` to replace the "Skip tour" link in the footer. It takes up to 2 buttons. On the last step, show a single button such as "Finish tour".

<!-- eui-story id="display-euitour-euitourstep--guided-tour" label="Guided tour" height="320" width="768" overlay -->

### Standalone steps

You can configure each `EuiTourStep` on its own through props. Each one is stateless, so you need your own state management to navigate between steps. `useEuiTour` and `EuiTour` provide that state management.

For example, tie `isStepOpen` to a `currentTourStep` value in your state. Increment it from a `footerAction` button, or when the user completes the action that the step describes.

<!-- eui-story id="display-euitour-euitourstep--standalone-steps" label="Standalone steps with own state" height="320" width="768" overlay -->

### useEuiTour hook

`useEuiTour` provides minimal state management with a predefined React reducer. Pass an array of steps made of accepted props, and an object of global configuration. The global configuration holds `currentTourStep`, `isTourActive`, `tourPopoverWidth` and `tourSubtitle`.

The hook returns a full configuration object for each step, a set of reducer actions that change the state, and an up-to-date state object derived from the internal reducer. Spread each step configuration on an `EuiTourStep`.

### EuiTour render prop component

`EuiTour` provides the same minimal state management as the hook. Pass `steps` and the global configuration `initialState`. Its render prop receives the steps, the actions and the state. It is an alternative to the hook for React class components and for cases with a single wrapping component.

<!-- eui-story id="display-euitour-euitour--with-render-prop" label="EuiTour render prop" height="320" width="768" overlay -->

## Guidelines

These are best practices for tour design, including content, length and use cases.

### When to use tours

Use tours when you want users to learn about specific UI elements and how using them helps them reach a goal. To help users perform an action without step-by-step guidance, use an [empty prompt](/docs/components/empty-prompt/) instead.

For some users, product tours can feel intrusive. First assess the fit for your use case and users. A tour should help users learn new things and reach their goals. Three good scenarios are:

1. New users who see an interface for the first time.
2. Novice users who want to gain proficiency in your application.
3. Existing users who need to be onboarded when new features or redesigns are released.

Consider asking users if they want to see the tour, instead of just showing it.

### Provide concise yet valuable information

If you include information that is too obvious or basic, users are more likely to dismiss the tour and see tours as low value. If users need more explanation, link to the documentation.

<!-- eui-do id="display-euitour-euitourstep--concise-step-content" text="Keep the content of each step short while making sure to provide useful information." height="320" width="768" -->

<!-- eui-dont id="display-euitour-euitourstep--lengthy-step-content" text="Use lengthy text that contains a lot of detail. Instead you can add a link for users to learn more." height="320" width="768" -->

### Explain why the actions you want users to perform are useful

If users see value in an action, they are more likely to engage.

### Keep the tone conversational and friendly

Good copy is key to the success of a tour. Work with a writer on it.

### Allow users to end and restart the tour at any time

Include a "Skip tour" button in the footer of the step. Users may dismiss a tour quickly, then realize later that they need it. Let them restart the tour at any time. A good place for the trigger is the help menu of the application.

### Keep your tours short

The more steps, the less likely users are to finish the tour. If you must drop steps, drop the ones users can most likely figure out on their own.

### Be careful when using action-driven tours

In a tour where a step cannot be completed until the previous one is, users can feel trapped. A nice detail is to move users to the next step automatically when they complete the current one, instead of making them click "Next".

### Adjust your tour based on UX research

Once your tour is live, monitor user behavior to learn what works and to find where users drop off. Then iterate on your tour.

### Consider using animation gifs

A short, well-made animation can be very effective for teaching users about a feature.

## API

<!-- eui-api definitions="EuiTourStep:tour/tour_step,EuiTourStepIndicator:tour/tour_step_indicator,EuiTour:tour/tour" -->

## Related guidance

- [Empty prompt](/docs/components/empty-prompt/)
- [Popover](/docs/components/popover/)
