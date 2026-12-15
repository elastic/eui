export interface ProcessedComponentExtends {
  displayName: string;
}

export interface ProcessedComponentPropType {
  /**
   * Type name
   */
  name: string;
  /**
   * Raw type representation
   */
  raw?: string;
}

export interface ProcessedComponentProp {
  /**
   * Prop name
   */
  name: string;
  /**
   * Prop description from JSDoc. May contain Commonmark formatting.
   */
  description: string;
  /**
   * Whether the prop is required or optional
   */
  isRequired: boolean;
  /**
   * The stringified default value of the prop.
   */
  defaultValue?: string;
  /**
   * Prop type
   */
  type?: ProcessedComponentPropType;
}

export interface ProcessedComponent {
  /**
   * Relative path to the component
   */
  path: string;
  /**
   * Display name of the component
   */
  displayName: string;
  /**
   * Component props
   */
  props: Record<string, ProcessedComponentProp>;
  /**
   * A list of all types the props type is extending from
   */
  extends: Array<ProcessedComponentExtends>;
}

export interface ProcessComponent {
  displayName: string;
  filePath: string;
  extendsNames: Array<string>;
  props: Record<string, ProcessedComponentProp>;
}

export const processComponent = ({
  displayName,
  filePath,
  extendsNames,
  props,
}: ProcessComponent): ProcessedComponent => ({
  displayName,
  path: filePath,
  extends: extendsNames.map((name) => ({ displayName: name })),
  props,
});
