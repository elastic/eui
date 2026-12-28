/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import { useRef } from 'react';
import { getParameters } from './get_parameters';
import dedent from 'dedent';
import { EuiButtonIcon, EuiToolTip } from '@elastic/eui';
import type { ActionComponent } from '../../../theme/Demo/actions';
import { CodeSandboxIcon } from '../../codesandbox_icon';
import { findExternalDependencies } from './find_external_dependencies';

const indexTsxSource = dedent`
  import React from 'react';
  import { createRoot } from 'react-dom/client';
  import createCache from '@emotion/cache';
  import { EuiProvider, euiStylisPrefixer } from '@elastic/eui';

  import Demo from './demo';

  const cache = createCache({
    key: 'codesandbox',
    stylisPlugins: [euiStylisPrefixer],
    container: document.querySelector('meta[name="emotion-styles"]')!,
  });
  cache.compat = true;

  const root = createRoot(document.getElementById('root')!);
  root.render(
    <EuiProvider cache={cache}>
      <Demo />
    </EuiProvider>
  );
`;

const publicIndexHtmlSource = dedent`
  <head>
    <title>@elastic/eui component demo</title>
    <meta charset="utf-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge,chrome=1">
    <meta name="viewport" content="width=device-width,initial-scale=1">
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300..700&family=Roboto+Mono:ital,wght@0,400..700;1,400..700&display=swap" rel="stylesheet" />
    <meta name="emotion-styles">
  </head>
  <body>
    <div id="root" />
  </body>
`;

export const defaultCodeSandboxParameters = {
  files: {
    'index.tsx': {
      content: indexTsxSource,
    },
    'public/index.html': {
      content: publicIndexHtmlSource,
    },
  },
};

export type Options = {
  files?: Record<string, string>;
  dependencies: Record<string, string>;
};

const processTsxSource = (source: string) => {
  // jsxImportSource pragma is needed in CodeSandbox as it doesn't seem
  // to support that setting via tsconfig.json
  let processed = `/** @jsxImportSource @emotion/react */\n${source}`;

  // Inject `@elastic/charts` CSS for demos that use the charts library,
  // since CodeSandbox doesn't load it globally unlike the docs site
  if (source.includes('@elastic/charts')) {
    // Match the closing line of the @elastic/charts import (handles both
    // single-line and multi-line imports, and both quote styles)
    processed = processed.replace(
      /^(.*from ['"]@elastic\/charts['"];)$/m,
      [
        '$1',
        "import '@elastic/charts/dist/theme_only_light.css';",
        "import '@elastic/charts/dist/theme_only_dark.css';",
      ].join('\n')
    );
  }

  return processed;
};

export const createOpenInCodeSandboxAction =
  ({ files = {}, dependencies }: Options): ActionComponent =>
  ({ extraFiles, activeSource, previewWrapperSource }) => {
    const parametersInputRef = useRef<HTMLInputElement>(null);

    const buildParameters = (): string => {
      const source = activeSource?.code || '';

      // Compute list of extra files that may be passed
      const codeSandboxFiles = Object.entries({
        ...files,
        ...extraFiles,
      }).reduce((acc, [file, content]) => {
        acc[file] = { content };
        return acc;
      }, {} as Record<string, { content: unknown }>);

      return getParameters({
        files: {
          ...defaultCodeSandboxParameters.files,
          ...(previewWrapperSource
            ? {
                'index.tsx': {
                  content: indexTsxSource
                    .replace(
                      "import Demo from './demo';",
                      "import Demo from './demo';\nimport PreviewWrapper from './preview_wrapper';"
                    )
                    .replace(
                      '<Demo />',
                      '<PreviewWrapper>\n      <Demo />\n    </PreviewWrapper>'
                    ),
                },
                'preview_wrapper.tsx': {
                  content: processTsxSource(previewWrapperSource),
                },
              }
            : {}),
          'demo.tsx': {
            content: processTsxSource(source),
          },
          'package.json': {
            content: {
              dependencies: {
                ...findExternalDependencies(source),
                ...dependencies,
              },
            },
          },
          ...codeSandboxFiles,
        },
      });
    };

    // The payload can reach hundreds of KB, and page scripts that scan input
    // values with an unanchored regex (e.g. Google Tag Manager's email
    // detection) take quadratic time on it and hang the tab. It is therefore
    // only held in the DOM while the browser reads the form data.
    const onSubmit = () => {
      const input = parametersInputRef.current;
      if (!input) return;

      input.value = buildParameters();
      setTimeout(() => {
        input.value = '';
      }, 0);
    };

    const openInCodeSandboxLabel = 'Open in CodeSandbox';

    return (
      <form
        action="https://codesandbox.io/api/v1/sandboxes/define"
        method="POST"
        target="_blank"
        onSubmit={onSubmit}
      >
        <input ref={parametersInputRef} type="hidden" name="parameters" />
        <input
          type="hidden"
          name="query"
          value={`module=/demo.tsx&view=split`}
        />
        <EuiToolTip content={openInCodeSandboxLabel} disableScreenReaderOutput>
          <EuiButtonIcon
            type="submit"
            size="s"
            iconType={CodeSandboxIcon}
            color="text"
            aria-label={openInCodeSandboxLabel}
          />
        </EuiToolTip>
      </form>
    );
  };
