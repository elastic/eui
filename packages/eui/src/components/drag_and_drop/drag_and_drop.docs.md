---
title: Drag and drop
description: 'Let users reorder or move items by dragging them between areas.'
docs_path: drag-and-drop
---

# Drag and drop

Use drag and drop to let users reorder or move items between areas. `EuiDragDropContext`, `EuiDroppable` and `EuiDraggable` extend [@hello-pangea/dnd](https://github.com/hello-pangea/dnd) with a compatible API and built-in styles. The three work together.

<!-- eui-story id="display-euidragdropcontext--documentation" label="EuiDragDropContext" height="204" -->

## Usage

### Setting up the areas

`EuiDragDropContext` wraps the whole area. Inside it, `EuiDroppable` is an area that accepts items, and it holds one or more `EuiDraggable` items. An `EuiDraggable` must sit inside an `EuiDroppable`.

### Handling the drop

`onDragEnd` is required. The context does not change data for you, so handle the drop and update your state. The other handlers are `onBeforeDragStart`, `onDragStart` and `onDragUpdate`.

Use `euiDragDropReorder` to reorder within an area, `euiDragDropCopy` to copy to another area and `euiDragDropMove` to move to another area. The example below uses `euiDragDropMove` between two areas.

<!-- eui-story id="display-euidragdropcontext--documentation-move-between-lists" label="EuiDragDropContext move between lists" height="148" width="768" -->

### Limiting where items go

Set `type` on `EuiDroppable` so it only accepts items from droppables of the same type.

### Reusing items in static collections

Set `cloneDraggables` on `EuiDroppable` for static collections whose items can be used in many places. The droppable then stops accepting new items. Use a new `draggableId` for each copy.

### Interactive content

For content such as buttons or inputs, set `customDragHandle` and `hasInteractiveChildren` on `EuiDraggable`. Add `provided.dragHandleProps` to the handle. The example below drags items by a handle only.

<!-- eui-story id="display-euidragdropcontext--documentation-custom-drag-handle" label="EuiDragDropContext custom drag handle" height="208" width="768" -->

### Flyouts, modals and popovers

Set `usePortal` on `EuiDraggable` inside a flyout, modal or popover. Dragging uses fixed positioning, which breaks inside a new stacking context, so the dragged item renders in a portal.

:::{warning} Style inheritance
With `usePortal`, styles scoped to a parent component do not apply to the item while it is dragged. Apply styles from within the `EuiDraggable` scope, without parent selectors.
:::

## Guidelines

### Accessibility

:::{accessibility} Consider your users and use case
Drag and drop is often less suitable than standard form inputs. It relies on spatial orientation, which can be difficult for screen reader users. Keyboard navigation does not allow the same nuanced manipulation as a mouse. `@hello-pangea/dnd` ensures a good amount of accessibility, but consider your users' context when you choose this pattern.
:::

:::{accessibility} Accessibility requirement
Icon-only custom drag handles require an accessible label. Add `aria-label="Drag handle"` to the element that gets `provided.dragHandleProps`.
:::

### Styling

`EuiDraggable` children must accept a border and drop shadow. `EuiDroppable` must accept a background color overlay.

### Structure

Contexts are isolated. Items cannot move between `EuiDragDropContext` instances, and contexts cannot be nested. Use one high-level context and several droppables.

:::{warning} Limitations
Nested drag and drop, where items move between nesting levels, is not supported. Use [Pragmatic drag and drop](https://atlassian.design/components/pragmatic-drag-and-drop/about) instead.
:::

## API

<!-- eui-api definitions="EuiDragDropContext:drag_and_drop/drag_drop_context,EuiDroppable:drag_and_drop/droppable,EuiDraggable:drag_and_drop/draggable" -->

## Related guidance

- [Nested drag and drop](/docs/patterns/nested-drag-and-drop/)
