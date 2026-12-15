# EUI component docs data generator

This package scans all `.ts(x)` source files in the [EUI](../eui) package and extracts prop type definitions to
JSON files which can be easily imported in the [website](../website) package and rendered as component prop table.

# Usage

## Build and generate prop type definitions

```bash
yarn build
```

# How it works

TypeDoc converts the package. The TypeScript type checker then resolves the props, because TypeDoc keeps type aliases such as `ExclusiveUnion<A, B>` or `Omit<X, 'a'>` unresolved.

| Module | What it does |
| --- | --- |
| `project.ts` | Converts the files with TypeDoc and returns the program, the checker and the context that reads comments. |
| `find_components.ts` | Finds the exports of a file that are components (callable with a props object that returns JSX, or a class with `props` and `render`), functions that take an options object (hooks), and named interfaces and type aliases. Re-exports are included, so barrel files list their components. |
| `find_props.ts` | The props of a props type: the shared props of a union and then those of single variants (optional), and the members of an intersection with a generic conditional type. |
| `find_defaults.ts` | Defaults from destructuring in the parameters (or the top of the body), `static defaultProps`, or the component a wrapper renders in the same file. |
| `comments.ts` | TypeDoc comments: the summary with `{@link}` kept, and `@default` blocks. EUI's own JSDoc wins over the JSDoc of `node_modules` types. |
| `format_type.ts` | The type text of a prop, without the `undefined` an optional prop adds. |
| `filter_prop.ts` | Leaves out props that only come from `node_modules` types, except `children`, `className` and `aria-label`, and collects the types a component extends. |
| `named_types.ts` | The types to document besides components: those named in an `eui-api` marker of a `*.docs.md` file or in a `<PropTable definition={docgen.Name} />` of a website page. |
| `document_file.ts` | Puts the above together for one source file. |
| `main.ts` | Writes the JSON of every source file to `dist`. |

`yarn typedoc` also writes `dist/types.json`, which the website uses to link `{@link}` references in descriptions.

# Tests

```bash
yarn workspace @elastic/eui-docgen test
```

The tests document `src/__fixtures__/components.tsx` with a real TypeDoc project. Add a fixture component for every case you fix.
