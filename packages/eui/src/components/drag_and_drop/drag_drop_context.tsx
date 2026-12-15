/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { FunctionComponent, useState, createContext } from 'react';
import {
  DragDropContext,
  DragDropContextProps,
  DropResult,
  DragStart,
  ResponderProvided,
} from '@hello-pangea/dnd';

type EuiDraggingType = string | null;

export interface EuiDragDropContextProps {
  isDraggingType: EuiDraggingType;
}

export const EuiDragDropContextContext = createContext<EuiDragDropContextProps>(
  {
    isDraggingType: null,
  }
);

/**
 * Wraps the draggable and droppable areas and tracks the drag state. Accepts the props of `DragDropContext` from `@hello-pangea/dnd`.
 *
 * @example
 * ```tsx
 * const [list, setList] = useState([
 *   { id: 'item-1', content: 'Item 1' },
 *   { id: 'item-2', content: 'Item 2' },
 *   { id: 'item-3', content: 'Item 3' },
 * ]);
 *
 * const onDragEnd = ({ source, destination }) => {
 *   if (source && destination) {
 *     setList(euiDragDropReorder(list, source.index, destination.index));
 *   }
 * };
 *
 * <EuiDragDropContext onDragEnd={onDragEnd}>
 *   <EuiDroppable droppableId="droppable-area" spacing="m" withPanel>
 *     {list.map(({ id, content }, index) => (
 *       <EuiDraggable key={id} index={index} draggableId={id} spacing="m">
 *         {(_, state) => (
 *           <EuiPanel hasShadow={state.isDragging}>{content}</EuiPanel>
 *         )}
 *       </EuiDraggable>
 *     ))}
 *   </EuiDroppable>
 * </EuiDragDropContext>
 * ```
 * @see {@link https://eui.elastic.co/docs/components/drag-and-drop/|EuiDragDropContext documentation}
 * @see {@link https://eui.elastic.co/docs/components/drag-and-drop.md|EuiDragDropContext documentation as Markdown, for agents}
 */
export const EuiDragDropContext: FunctionComponent<DragDropContextProps> = ({
  onBeforeDragStart,
  onDragStart,
  onDragUpdate,
  onDragEnd,
  children,
  ...rest
}) => {
  const [isDraggingType, setIsDraggingType] = useState<EuiDraggingType>(null);
  const euiOnDragStart = (
    start: DragStart,
    provided: ResponderProvided
  ): void => {
    setIsDraggingType(start.type);
    if (onDragStart) {
      onDragStart(start, provided);
    }
  };
  const euiOnDragEnd = (
    result: DropResult,
    provided: ResponderProvided
  ): void => {
    setIsDraggingType(null);
    if (onDragEnd) {
      onDragEnd(result, provided);
    }
  };
  return (
    <DragDropContext
      onBeforeDragStart={onBeforeDragStart}
      onDragStart={euiOnDragStart}
      onDragUpdate={onDragUpdate}
      onDragEnd={euiOnDragEnd}
      {...rest}
    >
      <EuiDragDropContextContext.Provider
        value={{
          isDraggingType,
        }}
      >
        {children}
      </EuiDragDropContextContext.Provider>
    </DragDropContext>
  );
};
