/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import type { SerializedStyles } from '@emotion/react';
import { compile, middleware, prefixer, serialize, stringify } from 'stylis';

/**
 * Compiles Emotion style strings under a fixed selector. The result has no
 * Emotion class and no global styles. Keyframes are linked behind the styles
 * that use them.
 */
const compileStyles = (
  selector: string,
  serializedList: SerializedStyles[],
  { prefix }: { prefix: boolean }
) => {
  const rules: string[] = [];
  const keyframes = new Set<string>();

  serializedList.forEach((serialized) => {
    rules.push(
      `${selector}{${serialized.styles.replace(/label:[^;]*;?/g, '')}}`
    );
    for (let node = serialized.next; node; node = node.next) {
      keyframes.add(node.styles);
    }
  });

  return serialize(
    compile([...rules, ...keyframes].join('\n')),
    prefix ? middleware([prefixer, stringify]) : stringify
  );
};

/**
 * The script has no imports. The constants that `settle.ts` imports from
 * `constants.ts` are written into it, as `const NAME = value;`. Each one has
 * to be a single `export const NAME = value;` there.
 */
const inlineConstants = (source: string, constantsSource: string) => {
  const statement = source.match(/import \{([^}]*)\} from '\.\/constants';\n/);
  if (!statement) return source;

  const declarations = statement[1]
    .split(',')
    .map((name) => name.trim())
    .filter(Boolean)
    .map((name) => {
      const declaration = constantsSource.match(
        new RegExp(`export const ${name} =\\s*([^;]+);`)
      );
      if (!declaration) {
        throw new Error(`Can not put ${name} in the script: see constants.ts`);
      }
      return `const ${name} = ${declaration[1]};`;
    });

  return source.replace(statement[0], `${declarations.join('\n')}\n`);
};

export { compileStyles, inlineConstants };
