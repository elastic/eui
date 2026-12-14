---
title: Tour
description: 'Showcase items on a page in an ordered manner with popover steps.'
docs_path: tour
---

# Tour

A tour guides users through parts of a page with an ordered series of popovers. It augments existing elements and does not change their behavior.

<!-- eui-story id="display-euitour-euitourstep--documentation" label="EuiTourStep" height="320" width="768" overlay controls="anchorPosition,content,title" -->

## Types

Use `EuiTourStep` alone for one onboarding popover, or as the base of a multi-step tour. For a multi-step tour, manage the steps with the `useEuiTour` hook. In class components, or with a single wrapping component, use the `EuiTour` render prop instead.

## Usage

### Target element

Wrap the target element as `children`. Or use `anchor` with an element, a function that returns an element, or a CSS selector such as `anchor="#anchorTarget"`.

### State

`EuiTourStep` is stateless. Control it with `isStepOpen` and your own state. The `useEuiTour` hook takes an array of steps and a global config. It returns the step props, reducer actions and the current state.

The example below runs a two-step tour with the hook.

<!-- eui-story id="display-euitour-euitourstep--documentation-hook" label="EuiTourStep with useEuiTour" height="400" width="768" overlay -->

### Footer and labels

Use `footerAction` to replace the "Skip tour" link with up to 2 buttons, such as "Close tour" and "Next". Use `subtitle` for the tour name and `title` for the step name.

`EuiTourStepIndicator` shows the status of one step (`complete`, `incomplete` or `active`). It renders inside the step footer.

## Guidelines

### When to use a tour

Use tours for new users, novice users, or to onboard existing users to new features or redesigns. Consider asking users if they want the tour. To help with one action without step-by-step guidance, use [empty prompt](/docs/components/empty-prompt/) instead.

### Keeping it short

Keep each step short and useful. Explain why an action is useful. Link to documentation for more detail. Keep tours short, since more steps mean fewer users finish.

Keep the tone conversational and work with a writer on the copy.

### Control and feedback

Let users end and restart the tour at any time, for example from the help menu.

Be careful with action-driven tours, where a step needs the previous one completed. Users can feel trapped. Move to the next step automatically when the action is done.

Monitor user behavior after launch and iterate on drop-off points.

## API

<!-- eui-api definitions="EuiTourStep:tour/tour_step,EuiTourStepIndicator:tour/tour_step_indicator,EuiTour:tour/tour" -->

## Related guidance

- [Empty prompt](/docs/components/empty-prompt/)
- [Popover](/docs/components/popover/)
