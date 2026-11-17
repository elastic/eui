# Button documentation architecture prototype

This prototype proves that one colocated Markdown source can feed the existing Docusaurus Button page and a docs-builder-compatible Codex export without deleting the legacy MDX.

## Commands

Run from the repository root:

```sh
yarn docs:prototype:generate
yarn docs:prototype:test
yarn docs:prototype:check
yarn workspace @elastic/eui-website typecheck
yarn workspace @elastic/eui-website build
```

`docs:prototype:generate` validates sources and story references, then rewrites generated files. `docs:prototype:check` fails when generated output is missing or stale.

## Architecture

- `packages/eui/src/components/button/button.docs.md` owns concise Button guidance and renderer-neutral story/API markers.
- Existing `*.stories.tsx` playgrounds remain the canonical interactive examples. The generator derives Storybook IDs from story titles and named exports, then rejects unknown references.
- `scripts/docs/export_codex.mjs` discovers `*.docs.md`, validates metadata, links, API markers, and story IDs, and produces both outputs.
- The website output is `_button_colocated.generated.mdx`. The existing Button MDX imports it, preserving `/docs/components/navigation/buttons/button/` and all legacy content.
- The Codex output is plain Markdown under `docs-codex/generated/`. Interactive markers become absolute public Storybook links and the API marker becomes a public API-table link.
- `docs-codex/docset.yml` contains only the Button pilot. Generated files carry “do not edit” markers and can be deleted and regenerated.

## Limitations and tradeoffs

- The public page temporarily shows a clearly labeled pilot section before the legacy guidance. This duplicates some guidance, but avoids deleting the existing MDX before content and visual parity are reviewed.
- The prototype reuses three existing playground stories. It does not yet replace every legacy inline demo with a purpose-built curated story.
- Story ID derivation supports the current static `title` and named-export conventions. Explicit custom Storybook IDs and dynamic titles need a manifest-based validator before broad migration.
- Frontmatter parsing intentionally supports the pilot's flat scalar metadata only. A production implementation should use the repository's chosen YAML/Markdown parser and a formal schema.
- Codex output links API details to the public site instead of generating prop tables.
- docs-builder itself is not installed or invoked here; the tests enforce the relevant plain-Markdown and `docset.yml` contract locally.
- Generated output is committed for review. A production pipeline should generate it in CI and enforce freshness, or use a supported docs-builder preprocessing hook.

## Next migration step

Review the pilot against the legacy page, add curated stories for any inline examples that carry unique teaching value, and move one complete section from legacy MDX into `button.docs.md`. Once route, content, accessibility, and visual parity are confirmed, remove only that migrated legacy section and expand the same contract to ButtonEmpty and ButtonIcon guidance.
