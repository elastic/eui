# Button documentation architecture prototype

This prototype proves that one colocated Markdown source can feed a flat Docusaurus Button page and a docs-builder-compatible Codex export.

## Commands

Run from the repository root:

```sh
yarn docs:prototype:generate
yarn docs:prototype:test
yarn docs:prototype:check
yarn workspace @elastic/eui-website typecheck
yarn workspace @elastic/eui-website build
```

`docs:prototype:generate` validates sources and story references, then writes the generated files. `docs:prototype:check` runs the same validation and rendering without writing, so it works as a CI gate. Generated files are not committed: they are git-ignored, and the website `start` and `build` scripts generate them first. Generation needs `packages/eui-docgen/dist/docs-types.json` (`yarn workspace @elastic/eui-docgen typedoc:docs`).

## Architecture

- `packages/eui/src/components/button/button.docs.md` owns concise Button guidance and renderer-neutral story/API markers.
- Existing `*.stories.tsx` playgrounds remain the canonical interactive examples. The generator derives Storybook IDs from story titles and named exports, then rejects unknown references.
- `scripts/docs/export_codex.mjs` discovers `*.docs.md`, validates metadata, links, API markers, and story IDs, and produces both outputs.
- The website output is the generated flat page `packages/website/docs/components/button.mdx`, served at `/docs/components/button/`. Story markers render the referenced Storybook canvas inline.
- The Codex output is plain Markdown under `docs-codex/generated/` (git-ignored). Interactive markers become absolute public Storybook links and the API marker becomes a Markdown props table built from the TypeDoc JSON.
- A Markdown twin of each page is written to `packages/website/static/docs/`, served at e.g. `/docs/components/button.md`, with a `/llms.txt` index (both git-ignored).
- `docs-codex/docset.yml` contains only the Button pilot. Generated files carry “do not edit” markers and can be deleted and regenerated.

## Limitations and tradeoffs

- The prototype intentionally replaces the legacy nested Button page; production adoption requires a redirect from `/docs/components/navigation/buttons/button/`.
- The prototype reuses three existing playground stories. More focused stories may be useful as the guidance evolves.
- Story ID derivation supports the current static `title` and named-export conventions. Explicit custom Storybook IDs and dynamic titles need a manifest-based validator before broad migration.
- Frontmatter parsing intentionally supports the pilot's flat scalar metadata only. A production implementation should use the repository's chosen YAML/Markdown parser and a formal schema.
- docs-builder itself is not installed or invoked here; the tests enforce the relevant plain-Markdown and `docset.yml` contract locally.
- Nothing generated is committed, so how docs-builder receives `docs-codex/` is open: a CI step that runs `docs:prototype:generate` before docs-builder, or a supported preprocessing hook.

## Next migration step

Review content, accessibility, route, and visual quality; add the old-route redirect; then expand the same contract to the next component.
