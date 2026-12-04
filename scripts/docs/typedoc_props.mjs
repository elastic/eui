const INTERFACE = 256;
const PROPERTY = 1024;
const TYPE_ALIAS = 2097152;

export const createTypeIndex = (project) => {
  const reflections = [];
  const byId = new Map();

  const index = (reflection) => {
    reflections.push(reflection);
    if (reflection.id !== undefined) byId.set(reflection.id, reflection);
    reflection.children?.forEach(index);
    if (reflection.type?.declaration) index(reflection.type.declaration);
  };
  index(project);

  return {
    byId,
    find: (name) =>
      reflections.find(
        (r) =>
          r.name === name && (r.kind === INTERFACE || r.kind === TYPE_ALIAS)
      ),
  };
};

const printType = (type) => {
  if (!type) return 'unknown';
  if (type.type === 'literal') return JSON.stringify(type.value);
  if (type.type === 'array') return `${printType(type.elementType)}[]`;
  if (type.types) {
    return type.types
      .map(printType)
      .join(type.type === 'intersection' ? ' & ' : ' | ');
  }
  if (type.type === 'reference') {
    const args = type.typeArguments?.length
      ? `<${type.typeArguments.map(printType).join(', ')}>`
      : '';
    return `${type.name ?? 'unknown'}${args}`;
  }
  if (type.type === 'reflection') return 'object';
  return type.name ?? type.type ?? 'unknown';
};

const text = (parts) =>
  (parts ?? [])
    .map((part) => part.text ?? '')
    .join('')
    .trim();

const defaultValue = (property) =>
  property.defaultValue ??
  text(
    property.comment?.blockTags?.find(
      ({ tag }) => tag === '@default' || tag === '@defaultValue'
    )?.content
  );

const getProperties = (reflection, index, visited = new Set()) => {
  if (reflection.id !== undefined) {
    if (visited.has(reflection.id)) return [];
    visited.add(reflection.id);
  }

  const properties = reflection.children?.filter(
    ({ kind }) => kind === PROPERTY
  );
  if (properties?.length) return properties;

  const { type } = reflection;
  return [
    ...(type?.types ?? []),
    ...(type?.typeArguments ?? []),
    ...(type ? [type] : []),
  ]
    .map(({ target, name }) =>
      typeof target === 'number' ? index.byId.get(target) : index.find(name)
    )
    .filter(Boolean)
    .flatMap((referenced) => getProperties(referenced, index, visited));
};

const cell = (value) =>
  value
    .replace(/\|/g, '\\|')
    .replace(/\r?\n+/g, ' ')
    .trim();

const prose = (value) =>
  cell(value)
    .split(/(`[^`]*`)/)
    .map((part, i) => (i % 2 ? part : part.replace(/</g, '&lt;')))
    .join('');

const code = (value) => `\`${cell(value.replace(/`/g, "'"))}\``;

const renderTable = (properties) =>
  [
    '| Prop | Type | Required | Default | Description |',
    '| --- | --- | --- | --- | --- |',
    ...properties.map((property) => {
      const value = defaultValue(property);
      return `| ${code(property.name)} | ${code(printType(property.type))} | ${
        property.flags?.isOptional ? 'No' : 'Yes'
      } | ${value ? code(value) : ''} | ${prose(
        text(property.comment?.summary)
      )} |`;
    }),
  ].join('\n');

export const renderApiMarkdown = (index, definitions) =>
  definitions
    .map(({ displayName, typeName }) => {
      const reflection = index.find(typeName.trim());
      if (!reflection) {
        throw new Error(`TypeDoc reflection not found: ${typeName}`);
      }
      const unique = new Map(
        getProperties(reflection, index).map((p) => [p.name, p])
      );
      return `### ${displayName.trim()}\n\n${renderTable([
        ...unique.values(),
      ])}`;
    })
    .join('\n\n');
