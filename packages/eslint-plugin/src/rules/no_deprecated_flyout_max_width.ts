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

// The built-in max-width of each named flyout size, from `composeFlyoutSizing`.
// `value` is what the autofix writes, and `token` is the theme value it equals.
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
      deprecatedTrueNoEffect:
        'Boolean `maxWidth` is deprecated. `maxWidth={true}` has no effect on `size="{{size}}"`, so remove the prop.',
      deprecatedTrueDynamicSize:
        'Boolean `maxWidth` is deprecated. To keep the cap of the flyout size, pass the matching theme breakpoint from `useEuiTheme()`: `euiTheme.breakpoint.m` for `m`, `euiTheme.breakpoint.l` for `l`, `euiTheme.breakpoint.s` for `s`. A `fill` size or a custom width has no cap, so remove the prop.',
    },
  },
  defaultOptions: [],
});
