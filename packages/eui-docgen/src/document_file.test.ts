import assert from 'node:assert/strict';
import * as path from 'node:path';
import { before, describe, it } from 'node:test';
import { documentFile } from './document_file';
import { createProject, DocgenProject } from './project';

const fixtures = path.join(__dirname, '__fixtures__');
const file = path.join(fixtures, 'components.tsx');

describe('documentFile', () => {
  let project: DocgenProject;
  let documented: ReturnType<typeof documentFile>;

  before(async () => {
    project = await createProject([file], path.join(fixtures, 'tsconfig.json'));
    documented = documentFile(project, file, fixtures, new Set(['Item']));
  });

  it('finds components, hooks and the named types, and no other exports', () => {
    assert.deepEqual(Object.keys(documented).sort(), [
      'Action',
      'Badge',
      'Forwarded',
      'Item',
      'Memoized',
      'Panel',
      'Wrapper',
      'useId',
    ]);
  });

  it('reads descriptions and keeps {@link} tags', () => {
    const { props } = documented.Badge;
    assert.equal(props.label.description, 'The text to show.');
    assert.equal(props.size.description, 'How big it is. See {@link Sizes}.');
  });

  it('prefers the description of the project over the one in node_modules', () => {
    assert.equal(
      documented.Badge.props['aria-label'].description,
      'Accessible name for the element.'
    );
  });

  it('writes the type without `undefined` for optional props', () => {
    const { props } = documented.Badge;
    assert.equal(props.size.type?.name, '"xs" | "s" | "m"');
    assert.equal(props.label.type?.name, 'string');
  });

  it('marks required props, and props with a default as not required', () => {
    const { props } = documented.Badge;
    assert.equal(props.label.isRequired, true);
    assert.equal(props.size.isRequired, false);
    assert.equal(documented.Panel.props.color.isRequired, true);
    assert.equal(documented.Panel.props.isClosable.isRequired, false);
  });

  it('reads defaults from destructuring, static defaultProps and @default', () => {
    assert.equal(documented.Badge.props.size.defaultValue, 'm');
    assert.equal(documented.Badge.props.isVisible.defaultValue, 'true');
    assert.equal(documented.Panel.props.isClosable.defaultValue, 'false');
  });

  it('reads the defaults of a component it wraps in the same file', () => {
    assert.equal(documented.Wrapper.props.gap.defaultValue, '4');
  });

  it('finds the props of memo and forwardRef components', () => {
    assert.ok(documented.Memoized.props.label);
    assert.ok(documented.Forwarded.props.label);
  });

  it('leaves out props that only come from node_modules but lists their types', () => {
    const { props, extends: parents } = documented.Badge;
    assert.equal(props.onClick, undefined);
    assert.ok(
      parents.some(({ displayName }) => displayName === 'HTMLAttributes')
    );
  });

  it('lists the props of every variant of a union, and requires only the shared ones', () => {
    const { props } = documented.Action;
    assert.equal(props.children.isRequired, true);
    assert.equal(props.href.isRequired, false);
    assert.equal(props.onClick.isRequired, false);
  });

  it('documents the options of a hook like props', () => {
    assert.equal(documented.useId.props.prefix.defaultValue, 'id');
  });

  it('documents a named interface through its properties', () => {
    assert.equal(documented.Item.props.id.description, 'The id of the item.');
    assert.equal(documented.Item.props.id.isRequired, true);
    assert.equal(documented.Item.props.name.isRequired, false);
  });

  it('keeps the path of the source file', () => {
    assert.equal(documented.Badge.path, 'components.tsx');
  });
});
