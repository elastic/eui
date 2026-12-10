/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import {
  ESLintUtils,
  type TSESLint,
  type TSESTree,
} from '@typescript-eslint/utils';
import { getElementName } from '../utils/get_element_name';
import { hasSpread } from '../utils/has_spread';
import { removeAttribute } from '../utils/remove_attr';

const FLYOUT_COMPONENTS: ReadonlySet<string> = new Set([
  'EuiFlyout',
  'EuiFlyoutResizable',
]);

const DEFAULT_SIZE = 'm';

// `value` is what the autofix writes, and `token` is the theme value it equals.
// Each value is the current value of its token, so the literal can later become
// the token with no change in width. `m` and `l` are also the exact CSS caps from
// `composeFlyoutSizing`. The CSS cap of `s` is 403px (`breakpoint.s * 0.7`),
// which has no theme token. The `s` entry uses `breakpoint.s` (575px) so that the
// message, the autofix and the token all agree, and so that `s` is not the one
// size whose migration needs a computed number. It is 172px wider than the old cap.
const NAMED_SIZE_CAPS: Readonly<
  Record<string, { value: number; token: string }>
> = {
  s: { value: 575, token: 'euiTheme.breakpoint.s' },
  m: { value: 768, token: 'euiTheme.breakpoint.m' },
  l: { value: 992, token: 'euiTheme.breakpoint.l' },
};

const findAttribute = (
  attributes: TSESTree.JSXOpeningElement['attributes'],
  name: string
) =>
  attributes.find(
    (attr): attr is TSESTree.JSXAttribute =>
      attr.type === 'JSXAttribute' &&
      attr.name.type === 'JSXIdentifier' &&
      attr.name.name === name
  );

const getBooleanValue = (attr: TSESTree.JSXAttribute): boolean | undefined => {
  if (attr.value === null) return true;
  if (
    attr.value.type === 'JSXExpressionContainer' &&
    attr.value.expression.type === 'Literal' &&
    typeof attr.value.expression.value === 'boolean'
  ) {
    return attr.value.expression.value;
  }
  return undefined;
};

/**
 * Returns the static `size`, `DEFAULT_SIZE` when the prop is absent, or
 * `undefined` when the value can't be determined statically.
 */
const getStaticSize = (
  attributes: TSESTree.JSXOpeningElement['attributes']
): string | undefined => {
  const attr = findAttribute(attributes, 'size');
  if (!attr) return DEFAULT_SIZE;

  const value = attr.value;
  if (value?.type === 'Literal') return String(value.value);
  if (
    value?.type === 'JSXExpressionContainer' &&
    value.expression.type === 'Literal'
  ) {
    return String(value.expression.value);
  }
  return undefined;
};

/**
 * `true` when the flyout is resizable or might be: `EuiFlyoutResizable`, or a
 * `resizable` prop that is not a static `false`.
 */
const isResizable = (
  elementName: string,
  attributes: TSESTree.JSXOpeningElement['attributes']
): boolean => {
  if (elementName === 'EuiFlyoutResizable') return true;

  const attr = findAttribute(attributes, 'resizable');
  if (!attr) return false;
  return getBooleanValue(attr) !== false;
};

export const NoDeprecatedFlyoutMaxWidth = ESLintUtils.RuleCreator.withoutDocs({
  create(context) {
    return {
      JSXOpeningElement(node) {
        const elementName = getElementName(node);
        if (!elementName || !FLYOUT_COMPONENTS.has(elementName)) return;

        const attr = findAttribute(node.attributes, 'maxWidth');
        if (!attr) return;

        const value = getBooleanValue(attr);
        if (value === undefined) return;

        // A spread can set `size` or `maxWidth`, so a fix could change behavior
        const canFix = !hasSpread(node.attributes);
        const removeFix = (fixer: TSESLint.RuleFixer) =>
          fixer.removeRange(removeAttribute(context, attr));

        if (value === false) {
          context.report({
            node: attr,
            messageId: 'deprecatedFalse',
            fix: canFix ? removeFix : null,
          });
          return;
        }

        const size = getStaticSize(node.attributes);
        if (size === undefined) {
          context.report({
            node: attr,
            messageId: 'deprecatedTrueDynamicSize',
          });
          return;
        }

        const cap = NAMED_SIZE_CAPS[size];
        if (cap === undefined) {
          context.report({
            node: attr,
            messageId: 'deprecatedTrueNoEffect',
            data: { size },
            fix: canFix ? removeFix : null,
          });
          return;
        }

        // On a resizable flyout, `true` keeps the initial width within the
        // size's cap but never limited dragging. Both replacements change
        // behavior (a number adds a drag limit, removing the prop drops the
        // initial cap), so the consumer picks one.
        if (isResizable(elementName, node.attributes)) {
          context.report({
            node: attr,
            messageId: 'deprecatedTrueResizable',
            data: { size, token: cap.token, value: String(cap.value) },
            fix: null,
          });
          return;
        }

        const replacement = `maxWidth={${cap.value}}`;
        context.report({
          node: attr,
          messageId: 'deprecatedTrue',
          data: { size, token: cap.token, value: String(cap.value) },
          fix: canFix ? (fixer) => fixer.replaceText(attr, replacement) : null,
        });
      },
    };
  },
  meta: {
    type: 'suggestion',
    docs: {
      description: 'Disallow boolean values for the `maxWidth` flyout prop.',
    },
    fixable: 'code',
    schema: [],
    messages: {
      deprecatedFalse:
        'Boolean `maxWidth` is deprecated. `maxWidth={false}` is the default, so remove the prop.',
      deprecatedTrue:
        'Boolean `maxWidth` is deprecated. To keep the cap of `size="{{size}}"`, pass `maxWidth={{{token}}}` with `euiTheme` from `useEuiTheme()`. The autofix uses its current value, {{value}}.',
      deprecatedTrueResizable:
        'Boolean `maxWidth` is deprecated. On a resizable flyout, `maxWidth={true}` keeps the initial width within the cap of `size="{{size}}"`, but it does not limit dragging. Decide which you want: pass `maxWidth={{{token}}}` with `euiTheme` from `useEuiTheme()` to keep the initial cap and also stop users from dragging wider than {{value}}px, or remove the prop to leave the width uncapped.',
      deprecatedTrueNoEffect:
        'Boolean `maxWidth` is deprecated. `maxWidth={true}` has no effect on `size="{{size}}"`, so remove the prop.',
      deprecatedTrueDynamicSize:
        'Boolean `maxWidth` is deprecated. To keep the cap of the flyout size, pass the matching theme breakpoint from `useEuiTheme()`: `euiTheme.breakpoint.m` for `m`, `euiTheme.breakpoint.l` for `l`, `euiTheme.breakpoint.s` for `s`. A `fill` size or a custom width has no cap, so remove the prop.',
    },
  },
  defaultOptions: [],
});
