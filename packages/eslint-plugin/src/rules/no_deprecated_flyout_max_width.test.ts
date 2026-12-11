/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import dedent from 'dedent';
import { RuleTester } from '@typescript-eslint/rule-tester';

import { NoDeprecatedFlyoutMaxWidth } from './no_deprecated_flyout_max_width';

const languageOptions = {
  parserOptions: {
    ecmaFeatures: {
      jsx: true,
    },
  },
};

const ruleTester = new RuleTester();

ruleTester.run('no-deprecated-flyout-max-width', NoDeprecatedFlyoutMaxWidth, {
  valid: [
    {
      code: dedent`
        module.export = () => <EuiFlyout onClose={close} />
      `,
      languageOptions,
    },
    {
      code: dedent`
        module.export = () => <EuiFlyout maxWidth={800} />
      `,
      languageOptions,
    },
    {
      code: dedent`
        module.export = () => <EuiFlyout maxWidth="50vw" />
      `,
      languageOptions,
    },
    {
      code: dedent`
        module.export = () => <EuiFlyout maxWidth={isMobile ? false : 1180} />
      `,
      languageOptions,
    },
    {
      code: dedent`
        module.export = () => <EuiModal maxWidth={true} />
      `,
      languageOptions,
    },
    {
      code: dedent`
        module.export = () => <Other maxWidth={false} />
      `,
      languageOptions,
    },
  ],
  invalid: [
    {
      code: dedent`
        module.export = () => <EuiFlyout onClose={close} maxWidth={false} />
      `,
      output: dedent`
        module.export = () => <EuiFlyout onClose={close} />
      `,
      errors: [{ messageId: 'deprecatedFalse' }],
      languageOptions,
    },
    {
      code: dedent`
        module.export = () => <EuiFlyout maxWidth={true} />
      `,
      output: dedent`
        module.export = () => <EuiFlyout maxWidth={768} />
      `,
      errors: [{ messageId: 'deprecatedTrue' }],
      languageOptions,
    },
    {
      code: dedent`
        module.export = () => <EuiFlyout maxWidth />
      `,
      output: dedent`
        module.export = () => <EuiFlyout maxWidth={768} />
      `,
      errors: [{ messageId: 'deprecatedTrue' }],
      languageOptions,
    },
    {
      // The autofix writes `breakpoint.s` (575), not the 403px CSS cap of `s`.
      // See `NAMED_SIZE_CAPS`.
      code: dedent`
        module.export = () => <EuiFlyout size="s" maxWidth={true} />
      `,
      output: dedent`
        module.export = () => <EuiFlyout size="s" maxWidth={575} />
      `,
      errors: [{ messageId: 'deprecatedTrue' }],
      languageOptions,
    },
    {
      code: dedent`
        module.export = () => <EuiFlyout size={'l'} maxWidth={true} />
      `,
      output: dedent`
        module.export = () => <EuiFlyout size={'l'} maxWidth={992} />
      `,
      errors: [{ messageId: 'deprecatedTrue' }],
      languageOptions,
    },
    {
      // Either replacement changes behavior on a resizable flyout, so the
      // consumer decides
      code: dedent`
        module.export = () => <EuiFlyoutResizable maxWidth={true} />
      `,
      output: null,
      errors: [{ messageId: 'deprecatedTrueResizable' }],
      languageOptions,
    },
    {
      code: dedent`
        module.export = () => <EuiFlyout resizable maxWidth={true} />
      `,
      output: null,
      errors: [{ messageId: 'deprecatedTrueResizable' }],
      languageOptions,
    },
    {
      code: dedent`
        module.export = () => <EuiFlyout resizable={isResizable} size="l" maxWidth />
      `,
      output: null,
      errors: [{ messageId: 'deprecatedTrueResizable' }],
      languageOptions,
    },
    {
      code: dedent`
        module.export = () => <EuiFlyout resizable={false} maxWidth={true} />
      `,
      output: dedent`
        module.export = () => <EuiFlyout resizable={false} maxWidth={768} />
      `,
      errors: [{ messageId: 'deprecatedTrue' }],
      languageOptions,
    },
    {
      code: dedent`
        module.export = () => <EuiFlyoutResizable size="fill" maxWidth={true} />
      `,
      output: dedent`
        module.export = () => <EuiFlyoutResizable size="fill" />
      `,
      errors: [{ messageId: 'deprecatedTrueNoEffect' }],
      languageOptions,
    },
    {
      code: dedent`
        module.export = () => <EuiFlyoutResizable maxWidth={false} />
      `,
      output: dedent`
        module.export = () => <EuiFlyoutResizable />
      `,
      errors: [{ messageId: 'deprecatedFalse' }],
      languageOptions,
    },
    {
      code: dedent`
        module.export = () => <EuiFlyout size="fill" maxWidth={true} />
      `,
      output: dedent`
        module.export = () => <EuiFlyout size="fill" />
      `,
      errors: [{ messageId: 'deprecatedTrueNoEffect' }],
      languageOptions,
    },
    {
      code: dedent`
        module.export = () => <EuiFlyout size={600} maxWidth={true} />
      `,
      output: dedent`
        module.export = () => <EuiFlyout size={600} />
      `,
      errors: [{ messageId: 'deprecatedTrueNoEffect' }],
      languageOptions,
    },
    {
      // The size is dynamic, so there is no safe replacement
      code: dedent`
        module.export = () => <EuiFlyout size={size} maxWidth={true} />
      `,
      output: null,
      errors: [{ messageId: 'deprecatedTrueDynamicSize' }],
      languageOptions,
    },
    {
      // A spread can set `size` or `maxWidth`, so the fix could change behavior
      code: dedent`
        module.export = () => <EuiFlyout {...props} maxWidth={true} />
      `,
      output: null,
      errors: [{ messageId: 'deprecatedTrue' }],
      languageOptions,
    },
    {
      code: dedent`
        module.export = () => <EuiFlyout {...props} maxWidth={false} />
      `,
      output: null,
      errors: [{ messageId: 'deprecatedFalse' }],
      languageOptions,
    },
  ],
});
