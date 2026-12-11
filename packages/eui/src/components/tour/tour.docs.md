---
title: Tour
description: 'Showcase items on a page in an ordered manner with popover steps.'
docs_path: tour
---

# Tour

A tour guides users through parts of a page with an ordered series of popovers. It augments existing elements and does not change their behavior.

<!-- eui-story id="display-euitour-euitourstep--documentation" label="EuiTourStep" height="320" overlay -->

## Usage

- Use `EuiTourStep` for a single onboarding popover or as the base of a multi-step tour. Pass `title`, `content`, `step`, `stepsTotal` and `onFinish`.
- Wrap the target element as `children`, or use `anchor` with an element, a function returning an element, or a CSS selector such as `anchor="#anchorTarget"`.
- `EuiTourStep` is stateless. Control it with `isStepOpen` and your own state.
- For built-in state, use the `useEuiTour` hook. It takes an array of steps and a global config, and returns step props, reducer actions and the current state.
- `EuiTour` is a render prop alternative to the hook. Use it in class components or with a single wrapping component.
- Use `footerAction` to replace the "Skip tour" link with up to 2 buttons, such as "Close tour" and "Next".
- Use `subtitle` for the tour name and `title` for the step name.
- `EuiTourStepIndicator` shows the status of one step (`complete`, `incomplete` or `active`). It is rendered inside the step footer.

## Guidelines

- Use tours for new users, novice users, or to onboard existing users to new features or redesigns. Consider asking users if they want the tour.
- Keep each step short and useful. Link to documentation for more detail.
- Explain why an action is useful.
- Keep the tone conversational and work with a writer on the copy.
- Keep tours short. More steps mean fewer users finish.
- Let users end and restart the tour at any time, for example from the help menu.
- Be careful with action-driven tours, where a step needs the previous one completed. Users can feel trapped. Move to the next step automatically when the action is done.
- Monitor user behavior after launch and iterate on drop-off points.
- Prefer `EuiEmptyPrompt` to help with an action without step by step guidance.

## API

<!-- eui-api definitions="EuiTourStep:tour/tour_step,EuiTourStepIndicator:tour/tour_step_indicator,EuiTour:tour/tour" -->

## Related guidance

- [Empty prompt](/docs/components/empty-prompt/)
- [Popover](/docs/components/popover/)
