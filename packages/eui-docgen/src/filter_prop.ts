export interface PropParent {
  /** Name of the interface or type alias that declares the prop */
  name: string;
  fileName: string;
}

// props that should be allowed even if its from an external module
const allowedProps = ['children', 'className', 'aria-label'];

// external modules whose props must be allowed
const allowedParents = [
  'AutoSizerProps',
  'DragDropContextProps',
  'DraggableProps',
  'DroppableProps',
  'RefAttributes',
];

// components/types that should allow all props, even from external modules
const allowedComponents = ['EuiDataGridVirtualizationOptions'];

/**
 * Filter props to remove props from node modules while keeping those whitelisted.
 * Adds the declaring types of the props to `componentExtends`.
 */
export const filterProp = (
  propName: string,
  parent: PropParent | undefined,
  componentName: string,
  componentExtends: string[]
) => {
  if (allowedProps.includes(propName)) return true;
  if (!parent) return true;

  // Check if props are extended from other node module
  if (allowedParents.includes(parent.name)) return true;

  if (!componentExtends.includes(parent.name)) {
    componentExtends.push(parent.name);
  }

  if (allowedComponents.includes(componentName)) return true;
  if (parent.fileName.includes('@elastic/charts')) return true;
  return !parent.fileName.includes('node_modules');
};
