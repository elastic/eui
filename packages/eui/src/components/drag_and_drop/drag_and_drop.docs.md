---
title: Drag and drop
description: 'Let users reorder or move items by dragging them between areas.'
docs_path: drag-and-drop
---

# Drag and drop

`EuiDragDropContext`, `EuiDroppable` and `EuiDraggable` extend [@hello-pangea/dnd](https://github.com/hello-pangea/dnd) with a compatible API and built-in styles. The three work together.

<!-- eui-story id="display-euidragdropcontext--documentation" label="EuiDragDropContext" height="204" -->

## Usage

- `EuiDragDropContext` wraps the area with draggable items and drop targets.
- `EuiDroppable` is an area that accepts items. It holds one or more `EuiDraggable`.
- `EuiDraggable` is an item that can be dragged. It must be inside an `EuiDroppable`.
- `onDragEnd` is required. The context does not change data for you. Handle the drop and update your state.
- Other handlers: `onBeforeDragStart`, `onDragStart`, `onDragUpdate`.
- Use `euiDragDropReorder` to reorder within an area, `euiDragDropCopy` to copy to another area, `euiDragDropMove` to move to another area.
- `EuiDraggable` `children` is a render prop. Its `snapshot` argument has state such as `isDragging`.
- Set `type` on `EuiDroppable` so it only accepts items from droppables of the same type.
- Set `cloneDraggables` on `EuiDroppable` for static collections whose items can be used in many places. The droppable stops accepting new items. Use a new `draggableId` for each copy.
- Use `customDragHandle` and `hasInteractiveChildren` on `EuiDraggable` for interactive content such as buttons or inputs. Add `provided.dragHandleProps` to the handle.
- Set `usePortal` on `EuiDraggable` inside a flyout, modal or popover. Dragging uses fixed positioning, which breaks inside a new stacking context. The dragged item renders in a portal.

## Guidelines

- Drag and drop is often less suitable than standard form inputs. It relies on spatial orientation, which is hard for screen reader users, and keyboard use is less precise. Consider your users.
- Icon-only custom drag handles need an accessible label. Add `aria-label="Drag handle"` to the element that gets `provided.dragHandleProps`.
- `EuiDraggable` children must accept a border and drop shadow. `EuiDroppable` must accept a background color overlay.
- Contexts are isolated. Items cannot move between `EuiDragDropContext` instances, and contexts cannot be nested. Use one high-level context and several droppables.
- With `usePortal`, styles scoped to a parent do not apply to the item while it is dragged.
- Nested drag and drop (moving items between nesting levels) is not supported. Use [Pragmatic drag and drop](https://atlassian.design/components/pragmatic-drag-and-drop/about).

## API

<!-- eui-api definitions="EuiDragDropContext:drag_and_drop/drag_drop_context,EuiDroppable:drag_and_drop/droppable,EuiDraggable:drag_and_drop/draggable" -->

## Related guidance

- [Nested drag and drop](/docs/patterns/nested-drag-and-drop/)
