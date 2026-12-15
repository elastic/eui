/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, {
  CSSProperties,
  FunctionComponent,
  ReactElement,
  useContext,
} from 'react';
import { Droppable, DroppableProps } from '@hello-pangea/dnd';
import classNames from 'classnames';

import { useEuiMemoizedStyles } from '../../services';
import { CommonProps } from '../common';
import { EuiPanel } from '../panel';

import { EuiDragDropContextContext } from './drag_drop_context';
import { euiDroppableStyles } from './droppable.styles';

export const SPACINGS = ['none', 's', 'm', 'l'] as const;

export interface EuiDroppableProps
  extends CommonProps,
    Omit<DroppableProps, 'children'> {
  /**
   * ReactNode to render as this component's content
   */
  children: ReactElement | ReactElement[] | DroppableProps['children'];
  /**
   * Adds a custom class name to the droppable element.
   */
  className?: string;
  /**
   * Keeps the items in place and drags clones of them instead. Also disables dropping into this area.
   */
  cloneDraggables?: boolean;
  /**
   * Adds inline styles to the droppable element.
   */
  style?: CSSProperties;
  /**
   * Sets the padding of the droppable area.
   */
  spacing?: (typeof SPACINGS)[number];
  /**
   * Renders the droppable area as an `EuiPanel` with a shadow and no padding of its own.
   */
  withPanel?: boolean;
  /**
   * Makes the droppable area grow to fill the available space in a flex container. Otherwise it does not grow.
   */
  grow?: boolean;
}

export const EuiDroppableContext = React.createContext({
  cloneItems: false,
});

/**
 * The area that `EuiDraggable` items can be dropped into. Accepts the props of `Droppable` from `@hello-pangea/dnd`.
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
 * @see {@link https://eui.elastic.co/docs/components/drag-and-drop/|EuiDroppable documentation}
 * @see {@link https://eui.elastic.co/docs/components/drag-and-drop.md|EuiDroppable documentation as Markdown, for agents}
 */
export const EuiDroppable: FunctionComponent<EuiDroppableProps> = ({
  droppableId,
  direction,
  isDropDisabled = false,
  children,
  className,
  cloneDraggables = false,
  spacing = 'none',
  style,
  type = 'EUI_DEFAULT',
  withPanel = false,
  grow = false,
  'data-test-subj': dataTestSubj = 'droppable',
  ...rest
}) => {
  const { isDraggingType } = useContext(EuiDragDropContextContext);
  const dropIsDisabled: boolean = cloneDraggables ? true : isDropDisabled;

  const styles = useEuiMemoizedStyles(euiDroppableStyles);

  return (
    <Droppable
      isDropDisabled={dropIsDisabled}
      droppableId={droppableId}
      direction={direction}
      type={type}
      {...rest}
    >
      {(provided, snapshot) => {
        const { isDraggingOver } = snapshot;

        const PanelOrDiv = withPanel ? EuiPanel : 'div';
        const panelOrDivProps = withPanel
          ? {
              panelRef: provided.innerRef,
              hasShadow: true,
              paddingSize: 'none' as const,
            }
          : { ref: provided.innerRef };

        const cssStyles = [
          styles.euiDroppable,
          isDraggingType === type && !dropIsDisabled && styles.isDragging,
          isDraggingOver && styles.isDraggingOver,
          grow ? styles.grow : styles.noGrow,
          styles.spacing[spacing],
        ];

        const classes = classNames(
          'euiDroppable',
          { 'euiDroppable-isDisabled': dropIsDisabled },
          className
        );

        const DroppableElement =
          typeof children === 'function'
            ? children(provided, snapshot)
            : children;

        return (
          <PanelOrDiv
            {...provided.droppableProps}
            {...panelOrDivProps}
            style={style}
            data-test-subj={dataTestSubj}
            className={classes}
            css={cssStyles}
          >
            <EuiDroppableContext.Provider
              value={{
                cloneItems: cloneDraggables,
              }}
            >
              {DroppableElement}
            </EuiDroppableContext.Provider>
            <div className="euiDroppable__placeholder" hidden={cloneDraggables}>
              {provided.placeholder}
            </div>
          </PanelOrDiv>
        );
      }}
    </Droppable>
  );
};
