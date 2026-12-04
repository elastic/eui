import types from '@elastic/eui-docgen/dist/docs-types.json';
import { PropTable } from '@elastic/eui-docusaurus-theme/lib/components/prop_table';

type TypeDocType = {
  type?: string;
  name?: string;
  value?: string | number | boolean;
  target?: number | object;
  types?: TypeDocType[];
  typeArguments?: TypeDocType[];
  elementType?: TypeDocType;
  declaration?: TypeDocReflection;
};

type TypeDocReflection = {
  id?: number;
  name?: string;
  kind?: number;
  children?: TypeDocReflection[];
  comment?: {
    summary?: Array<{ text?: string }>;
    blockTags?: Array<{ tag?: string; content?: Array<{ text?: string }> }>;
  };
  flags?: { isOptional?: boolean };
  type?: TypeDocType;
  defaultValue?: string;
};

const project = types as TypeDocReflection;
const reflections: TypeDocReflection[] = [];
const reflectionById = new Map<number, TypeDocReflection>();

const indexReflections = (reflection: TypeDocReflection) => {
  reflections.push(reflection);
  if (reflection.id !== undefined)
    reflectionById.set(reflection.id, reflection);
  reflection.children?.forEach(indexReflections);
  if (reflection.type?.declaration)
    indexReflections(reflection.type.declaration);
};

indexReflections(project);

const findReflection = (name?: string) =>
  reflections.find(
    (candidate) =>
      candidate.name === name &&
      (candidate.kind === 256 || candidate.kind === 2097152)
  );

const printType = (type?: TypeDocType): string => {
  if (!type) return 'unknown';
  if (type.type === 'literal') return JSON.stringify(type.value);
  if (type.type === 'array') return `${printType(type.elementType)}[]`;
  if (type.types) {
    const separator = type.type === 'intersection' ? ' & ' : ' | ';
    return type.types.map(printType).join(separator);
  }
  if (type.type === 'reference') {
    const argumentsText = type.typeArguments?.length
      ? `<${type.typeArguments.map(printType).join(', ')}>`
      : '';
    return `${type.name ?? 'unknown'}${argumentsText}`;
  }
  if (type.type === 'reflection') return 'object';
  return type.name ?? type.type ?? 'unknown';
};

const getComment = (reflection: TypeDocReflection) =>
  reflection.comment?.summary
    ?.map(({ text }) => text ?? '')
    .join('')
    .trim() ?? '';

const getDefaultValue = (reflection: TypeDocReflection) =>
  reflection.defaultValue ??
  reflection.comment?.blockTags
    ?.find(({ tag }) => tag === '@default' || tag === '@defaultValue')
    ?.content?.map(({ text }) => text ?? '')
    .join('')
    .trim();

const getProperties = (
  reflection: TypeDocReflection,
  visited = new Set<number>()
): TypeDocReflection[] => {
  if (reflection.id !== undefined) {
    if (visited.has(reflection.id)) return [];
    visited.add(reflection.id);
  }

  const properties = reflection.children?.filter(({ kind }) => kind === 1024);
  if (properties?.length) return properties;

  const referencedReflections = [
    ...(reflection.type?.types ?? []),
    ...(reflection.type?.typeArguments ?? []),
    ...(reflection.type ? [reflection.type] : []),
  ]
    .map(({ target, name }) =>
      typeof target === 'number'
        ? reflectionById.get(target)
        : findReflection(name)
    )
    .filter(
      (candidate): candidate is TypeDocReflection => candidate !== undefined
    );

  return referencedReflections.flatMap((candidate) =>
    getProperties(candidate, visited)
  );
};

export const TypeDocPropTable = ({
  typeName,
  displayName,
}: {
  typeName: string;
  displayName: string;
}) => {
  const reflection = findReflection(typeName);

  if (!reflection) {
    throw new Error(`TypeDoc reflection not found: ${typeName}`);
  }

  const props = Object.fromEntries(
    getProperties(reflection).map((property) => [
      property.name,
      {
        name: property.name ?? '',
        description: getComment(property),
        isRequired: !property.flags?.isOptional,
        type: { name: printType(property.type) },
        defaultValue: getDefaultValue(property),
      },
    ])
  );

  return (
    <PropTable
      definition={{ displayName, props, extends: [] }}
      parseDescription={(description) => description.trim()}
    />
  );
};
