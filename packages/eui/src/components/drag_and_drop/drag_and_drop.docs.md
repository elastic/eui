---
title: Drag and drop
description: 'Let users reorder or move items by dragging them between areas.'
docs_path: drag-and-drop
---

# Drag and drop

Use drag and drop to let users reorder or move items between areas. `EuiDragDropContext`, `EuiDroppable` and `EuiDraggable` extend [@hello-pangea/dnd](https://github.com/hello-pangea/dnd) with a compatible API and built-in styles. @hello-pangea/dnd is an actively maintained fork of [react-beautiful-dnd](https://github.com/atlassian/react-beautiful-dnd).

<!-- eui-story id="display-euidragdropcontext--reorder" label="EuiDragDropContext" height="204" -->

## Types

Functionality comes from three components that work together:

- `EuiDragDropContext`: the section of your application that contains the draggable items and the drop targets.
- `EuiDroppable`: an area that accepts dropped items. It contains one or more `EuiDraggable` items.
- `EuiDraggable`: an item that can be dragged. It must be part of an `EuiDroppable`.

## Usage

### Handling events

`EuiDragDropContext` handles all drag events but does not decide what a drop does. It provides these handlers:

- `onBeforeDragStart`
- `onDragStart`
- `onDragUpdate`
- `onDragEnd` (required)

Handle the drop in `onDragEnd` and update your own state. EUI provides helpers for the common actions:

- `euiDragDropReorder`: change the location of an item within a droppable area.
- `euiDragDropCopy`: create a duplicate of an item in a different droppable area.
- `euiDragDropMove`: move an item to a different droppable area.

### Simple item reorder

The simplest case is a single `EuiDroppable` with `euiDragDropReorder`, as in the example at the top of the page.

The `children` of `EuiDraggable` is a render prop that must return a `ReactElement`. Its `snapshot` parameter has state data, such as `isDragging`, that you can use to change the appearance or behavior of the item while it is dragged.

### Custom drag handle

By default the whole surface of an item starts a drag. To use an element inside the item as the handle, set `customDragHandle` and `hasInteractiveChildren` on `EuiDraggable`. This also creates a containing group.

The `provided` parameter of the `children` render prop has all the data the item needs. Add `provided.dragHandleProps` to the element you want to use as the handle.

Use `customDragHandle="custom"` to also remove the `role` from the draggable container. Do this if the `children` element is focusable and should keep its own role.

<!-- eui-story id="display-euidragdropcontext--custom-drag-handle" label="EuiDragDropContext custom drag handle" height="208" width="768" -->

:::{accessibility} Accessibility requirement
Icon-only custom drag handles require an accessible label. Add `aria-label="Drag handle"` to the React component or HTML element that gets `provided.dragHandleProps`.
:::

### Interactive elements

`EuiDraggable` can contain interactive elements such as buttons and form fields. These require `customDragHandle` and `hasInteractiveChildren` on `EuiDraggable`. They keep drag functionality and accessibility, and still allow click, keypress and other events on the interactive children.

<!-- eui-story id="display-euidragdropcontext--interactive-elements" label="EuiDraggable with interactive elements" height="208" width="768" -->

### Move between lists

By default, all `EuiDroppable` elements are of the same type. They accept `EuiDraggable` items from the other droppables in the same `EuiDragDropContext`. Use `euiDragDropMove` in `onDragEnd` to move an item to another area.

<!-- eui-story id="display-euidragdropcontext--move-between-lists" label="EuiDragDropContext move between lists" height="148" width="768" -->

### Distinguish droppable areas by type

Set `type` on `EuiDroppable` so it only accepts `EuiDraggable` items from droppables of the same type. While an item is moving or focused, the compatible droppables change visually to show they can accept it.

<!-- eui-story id="display-euidragdropcontext--droppable-types" label="EuiDroppable types" height="364" width="768" -->

### Copyable items

Set `cloneDraggables` on the parent `EuiDroppable` when its items are static or can be used in many places. The droppable becomes disabled and stops accepting new items, to avoid mixed content intentions.

Use `euiDragDropCopy` to copy an item to another area. The value you use as `draggableId` must change for each copy, so the copies are real duplicates.

Use `isRemovable` on the cloned items to show the visual changes for drop-to-remove interactions. This API is likely to change.

<!-- eui-story id="display-euidragdropcontext--copyable-items" label="Copyable items" height="172" width="768" -->

### Items in flyouts, modals and popovers

`EuiDraggable` uses fixed positioning to render and animate the dragged item. This does not work as expected inside containers that have their own [stacking context](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_positioned_layout/Understanding_z-index/Stacking_context).

To make dragging work inside `EuiFlyout`, `EuiModal` or `EuiPopover`, set `usePortal` on `EuiDraggable`. The dragged item then renders in a portal appended to the document body (or wherever `EuiPortal` is configured to insert by default).

<!-- eui-story id="display-euidragdropcontext--items-in-flyout" label="EuiDraggable in a flyout" height="320" -->

:::{warning} Style inheritance
With `usePortal`, styles scoped to a parent component do not apply to the item while it is dragged. The portal changes the position in the DOM and its relation to ancestor elements. Apply styles from within the `EuiDraggable` scope, without parent selectors.
:::

## Guidelines

### Accessibility

:::{accessibility} Consider your users and use case
Drag and drop is often less suitable than standard form inputs. It relies on spatial orientation, which can be difficult for screen reader users. Keyboard navigation does not allow the same nuanced manipulation as a mouse. `@hello-pangea/dnd` ensures a good amount of accessibility, but consider your users' context when you choose this pattern.
:::

### Styling

`EuiDraggable` makes few assumptions about its content. To give affordance to draggable items, the children must accept a border and a drop shadow, which are applied with CSS. No other style opinions are applied.

`EuiDroppable` must accept a background color overlay, which is also applied with CSS. It has no other restrictions.

### Structure

Contexts are discrete and isolated. Items cannot be shared or transferred between `EuiDragDropContext` instances, and contexts cannot be nested. Use one high-level `EuiDragDropContext` and use several `EuiDroppable` areas for categorical and functional separation.

:::{warning} Limitations
`@hello-pangea/dnd` does not support nested drag and drop, where items move between nesting levels. Use [Pragmatic drag and drop](https://atlassian.design/components/pragmatic-drag-and-drop/about) instead. The [Nested drag and drop pattern](/docs/patterns/nested-drag-and-drop/) has a simplified example.
:::

## API

<!-- eui-api definitions="EuiDragDropContext:drag_and_drop/drag_drop_context,EuiDroppable:drag_and_drop/droppable,EuiDraggable:drag_and_drop/draggable" -->

## Related guidance

- [Nested drag and drop](/docs/patterns/nested-drag-and-drop/)
