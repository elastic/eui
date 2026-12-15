# EUI component docs data generator

This package scans all `.ts(x)` source files in the [EUI](../eui) package and extracts prop type definitions to
JSON files which can be easily imported in the [website](../website) package and rendered as component prop table.

# Usage

## Build and generate prop type definitions

```bash
yarn build
```

# How it works

The generator converts the package with [TypeDoc](https://typedoc.org/) and reads each exported component with the TypeScript type checker:

- A component is an export that is callable with a props object and returns JSX, or a class with `props` and `render`. Functions whose first parameter is an options object, such as hooks, are documented the same way. Re-exports are included, so barrel files list their components.
- Interfaces and type aliases are documented too when a page names them: in an `eui-api` marker of a `*.docs.md` file or in a `<PropTable definition={docgen.Name} />` of a website page. Their properties are the props.
- Prop descriptions are TypeDoc comments. `{@link}` tags are kept, and EUI's own JSDoc wins over the JSDoc of `node_modules` types.
- Defaults are read from the destructuring in the component's parameters (or `static defaultProps`), then from `@default`.
- Props that only come from `node_modules` types are left out, except `children`, `className` and `aria-label`.

`yarn typedoc` also writes `dist/types.json`, which the website uses to link `{@link}` references in descriptions.
