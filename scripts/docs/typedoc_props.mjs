// Turns TypeDoc JSON (packages/eui-docgen/dist/docs-types.json) into Markdown
// prop tables. The extraction mirrors
// packages/website/src/components/type_doc_prop_table so the Codex export and
// the website show the same props.

const KIND_INTERFACE = 256;
const KIND_PROPERTY = 1024;
const KIND_TYPE_ALIAS = 2097152;

export const createTypeIndex = (project) => {
  const reflections = [];
  const reflectionById = new Map();

  const index = (reflection) => {
    reflections.push(reflection);
    if (reflection.id !== undefined) {
      reflectionById.set(reflection.id, reflection);
    }
    reflection.children?.forEach(index);
    if (reflection.type?.declaration) index(reflection.type.declaration);
  };
  index(project);

  const findReflection = (name) =>
    reflections.find(
      (candidate) =>
        candidate.name === name &&
        (candidate.kind === KIND_INTERFACE ||
          candidate.kind === KIND_TYPE_ALIAS)
    );

  return { findReflection, reflectionById };
};

export const printType = (type) => {
  if (!type) return 'unknown';
  if (type.type === 'literal') return JSON.stringify(type.value);
  if (type.type === 'array') return `${printType(type.elementType)}[]`;
  if (type.types) {
    const separator = type.type === 'intersection' ? ' & ' : ' | ';
    return type.types.map(printType).join(separator);
  }
  if (type.type === 'reference') {
    const typeArguments = type.typeArguments?.length
      ? `<${type.typeArguments.map(printType).join(', ')}>`
      : '';
    return `${type.name ?? 'unknown'}${typeArguments}`;
  }
  if (type.type === 'reflection') return 'object';
  return type.name ?? type.type ?? 'unknown';
};

const joinText = (parts) =>
  (parts ?? [])
    .map(({ text }) => text ?? '')
    .join('')
    .trim();

const getComment = (reflection) => joinText(reflection.comment?.summary);

const getDefaultValue = (reflection) =>
  reflection.defaultValue ??
  (() => {
    const tag = reflection.comment?.blockTags?.find(
      ({ tag: name }) => name === '@default' || name === '@defaultValue'
    );
    return tag ? joinText(tag.content) : undefined;
  })();

const getProperties = (reflection, index, visited = new Set()) => {
  if (reflection.id !== undefined) {
    if (visited.has(reflection.id)) return [];
    visited.add(reflection.id);
  }

  const properties = reflection.children?.filter(
    ({ kind }) => kind === KIND_PROPERTY
  );
  if (properties?.length) return properties;

  const referenced = [
    ...(reflection.type?.types ?? []),
    ...(reflection.type?.typeArguments ?? []),
    ...(reflection.type ? [reflection.type] : []),
  ]
    .map(({ target, name }) =>
      typeof target === 'number'
        ? index.reflectionById.get(target)
        : index.findReflection(name)
    )
    .filter(Boolean);

  return referenced.flatMap((candidate) =>
    getProperties(candidate, index, visited)
  );
};

export const getPropRows = (index, typeName) => {
  const reflection = index.findReflection(typeName);
  if (!reflection) {
    throw new Error(`TypeDoc reflection not found: ${typeName}`);
  }

  // Same de-duplication as the website: later definitions win by name.
  const rows = new Map();
  for (const property of getProperties(reflection, index)) {
    rows.set(property.name, {
      name: property.name ?? '',
      type: printType(property.type),
      required: !property.flags?.isOptional,
      defaultValue: getDefaultValue(property),
      description: getComment(property),
    });
  }
  return [...rows.values()];
};

// Table cells: pipes would split the cell, newlines would end the row.
const escapeCell = (value) =>
  value.replace(/\|/g, '\\|').replace(/\r?\n+/g, ' ').trim();

// Prose is parsed as Markdown/HTML, so raw "<" must be escaped. Inline code
// spans render their content literally and must be left alone.
const escapeProse = (value) =>
  escapeCell(value)
    .split(/(`[^`]*`)/)
    .map((part, i) => (i % 2 ? part : part.replace(/</g, '&lt;')))
    .join('');

const code = (value) => `\`${value.replace(/`/g, "'")}\``;

export const renderPropsTable = (rows) =>
  [
    '| Prop | Type | Required | Default | Description |',
    '| --- | --- | --- | --- | --- |',
    ...rows.map(
      ({ name, type, required, defaultValue, description }) =>
        `| ${code(name)} | ${escapeCell(code(type))} | ${
          required ? 'Yes' : 'No'
        } | ${defaultValue ? escapeCell(code(defaultValue)) : ''} | ${escapeProse(
          description
        )} |`
    ),
  ].join('\n');

export const renderApiMarkdown = (index, definitions) =>
  definitions
    .map(({ displayName, typeName }) => {
      const rows = getPropRows(index, typeName.trim());
      return `### ${displayName.trim()}\n\n${renderPropsTable(rows)}`;
    })
    .join('\n\n');
