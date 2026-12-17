## [`v4.1.0`](https://github.com/elastic/eui/releases/tag/%40elastic%2Feslint-plugin-eui%404.1.0)

**Dependency updates**

- Updated `@typescript-eslint/typescript-estree` and `@typescript-eslint/utils` to `^8.73.0` ([#10471](https://github.com/elastic/eui/pull/10471))

## [`v4.0.0`](https://github.com/elastic/eui/releases/tag/%40elastic%2Feslint-plugin-eui%404.0.0)

- Updated `@elastic/eui/no-deprecated-icon-aliases` to no longer report removed icon names. `@elastic/eui/no-removed-icons` reports them instead ([#10269](https://github.com/elastic/eui/pull/10269))
- Updated `@elastic/eui/no-deprecated-icon-aliases` and `@elastic/eui/no-removed-icons` to check both branches of `? :`, operands of `&&`, `||` and `??`, `iconType` keys in object literals, and `*IconType` props on any component ([#10269](https://github.com/elastic/eui/pull/10269))

**Breaking changes**

- Added new `@elastic/eui/no-removed-icons` rule that reports icon names removed from EUI, which render as a broken image, and autofixes them to their replacements. It's an `error` in the recommended config, so removed names that `no-deprecated-icon-aliases` reported as warnings now fail lint ([#10269](https://github.com/elastic/eui/pull/10269))

## [`v3.3.0`](https://github.com/elastic/eui/releases/tag/%40elastic%2Feslint-plugin-eui%403.3.0)

**Dependency updates**

- Updated `picomatch` to v2.3.2 ([#10216](https://github.com/elastic/eui/pull/10216))

## [`v3.2.0`](https://github.com/elastic/eui/releases/tag/%40elastic%2Feslint-plugin-eui%403.2.0)

- Updated `button-group-no-invalid-children` rule to support `additionalWrappers` option ([#10024](https://github.com/elastic/eui/pull/10024))

**Dependency updates**

- Replaced `micromatch` with `picomatch` in `@elastic/eui/no-restricted-eui-imports` ([#10094](https://github.com/elastic/eui/pull/10094))

## [`v3.1.0`](https://github.com/elastic/eui/releases/tag/%40elastic%2Feslint-plugin-eui%403.1.0)

- Added new `@elastic/eui/no-nested-interactive-element` rule ([#10035](https://github.com/elastic/eui/pull/10035))

**Bug fixes**

- Fixed `@elastic/eui/tooltip-no-interactive-content` to also report `EuiBadge`, `EuiBetaBadge` and `EuiCard` with `onClick` or `href` inside tooltip content ([#10035](https://github.com/elastic/eui/pull/10035))

## [`v3.0.0`](https://github.com/elastic/eui/releases/tag/%40elastic%2Feslint-plugin-eui%403.0.0)

- Updated `button-group-no-invalid-children` rule to support checking button groups with `variant="selection"` ([#9950](https://github.com/elastic/eui/pull/9950))
- Added new `button-group-selection-require-id` rule to enforce a required `id` prop on each child button of `EuiButtonGroup` with `variant="selection"` ([#9950](https://github.com/elastic/eui/pull/9950))
- Updated `@elastic/eui/no-deprecated-icon-aliases` with the newly deprecated `cloudDrizzle`, `cloudStormy`, `cloudSunny`, `kqlFunction`, `menuDown`, `menuUp`, `namespace`, `visTimelion`, and `visVisualBuilder` icon aliases ([#9923](https://github.com/elastic/eui/pull/9923))
- Updated `button-group-no-invalid-children` rule to support segmented variant checks ([#9890](https://github.com/elastic/eui/pull/9890))
- Updated `no-deprecated-icon-aliases` with icons that have no replacement: ([#9884](https://github.com/elastic/eui/pull/9884))
    - `article`
    - `dotInCircle`
    - `kubernetesNode`
    - `scale`
    - `securitySignalDetected`
- Updated `no-deprecated-icon-aliases` with icons that have a contextual replacement (warn only, no autofix): ([#9884](https://github.com/elastic/eui/pull/9884))
    - `folderExclamation` - `linkSlash` (unlink) or `hourglass` (Kibana Cases status)
    - `stopFill` / `stopSlash` - `EuiColorPickerSwatch` for color chips or `stop` otherwise
- Updated `no-deprecated-icon-aliases` with new icon aliases: ([#9884](https://github.com/elastic/eui/pull/9884))
    - `analyzeEvent` → `cube`
    - `annotation` → `flag`
    - `anomalySwimLane` → `chartHeatmap`
    - `apps` → `grid`
    - `container` → `package`
    - `continuityAbove` → `upload`
    - `continuityWithin` → `maximize`
    - `esqlVis` → `query`
    - `fold` → `minimize`
    - `frameNext` → `chevronSingleRight`
    - `framePrevious` → `chevronSingleLeft`
    - `help` → `question`
    - `index` → `table`
    - `ip` → `tokenIP`
    - `logstashFilter` → `filter`
    - `logstashInput` → `download`
    - `logstashOutput` → `upload`
    - `payment` → `money`
    - `sessionViewer` → `commandLine`
    - `singleMetricViewer` → `chartArea`
    - `spaces` → `grid`
    - `starEmptySpace` → `star`
    - `starFillSpace` → `starFill`
    - `starMinusEmpty` → `star`
    - `starMinusFill` → `starFill`
    - `starPlusEmpty` → `star`
    - `starPlusFill` → `starFill`
    - `stats` → `chartLine`
    - `string` → `tokenString`
    - `tableOfContents` → `listBullet`
    - `unfold` → `maximize`
    - `visGoal` → `chartGauge`
    - `wordWrap` → `lineBreak`
    - `wordWrapDisabled` → `lineBreakSlash`
- Updated `starFilledSpace`, `starMinusFilled` and `starPlusFilled` mappings to `starFill` ([#9884](https://github.com/elastic/eui/pull/9884))

**Deprecations**

- Updated deprecated icon alias mappings: ([#9974](https://github.com/elastic/eui/pull/9974))
    - `folderClosed` and `folderClose` → `folder`

**Breaking changes**

- Removed the `push` icon alias from `@elastic/eui/no-deprecated-icon-aliases`. `push` is now a supported `EuiIcon` glyph again and is no longer autofixed to `send` ([#9923](https://github.com/elastic/eui/pull/9923))

## [`v2.16.0`](https://github.com/elastic/eui/releases/tag/%40elastic%2Feslint-plugin-eui%402.16.0)

- Added new `@elastic/eui/no-nested-copy-tooltip` rule to improve `EuiCopy` usage ([#9852](https://github.com/elastic/eui/pull/9852))
- Updated `@elastic/eui/tooltip-button-icon-wrap` with an exception for `EuiCopy` usage covered by `@elastic/eui/no-nested-copy-tooltip` ([#9852](https://github.com/elastic/eui/pull/9852))
- Added `button-group-no-invalid-children` rule ([#9849](https://github.com/elastic/eui/pull/9849))
- Added `no-deprecated-icon-aliases` rule ([#9815](https://github.com/elastic/eui/pull/9815))

## [`v2.15.0`](https://github.com/elastic/eui/releases/tag/%40elastic%2Feslint-plugin-eui%402.15.0)

- Added `callout-prefer-props-for-content` rule ([#9821](https://github.com/elastic/eui/pull/9821))

## [`v2.14.1`](https://github.com/elastic/eui/releases/tag/%40elastic%2Feslint-plugin-eui%402.14.1)

**Bug fixes**

- Fixed ESLint failing to load `@elastic/eslint-plugin-eui` by moving its runtime dependencies (`cssstyle`, `micromatch`, `@typescript-eslint/utils` and `@typescript-eslint/typescript-estree`) from `devDependencies` to `dependencies` ([#9804](https://github.com/elastic/eui/pull/9804))

**Dependency updates**

- Updated `@typescript-eslint/*` packages from `8.31.1` to `8.64.0` ([#9804](https://github.com/elastic/eui/pull/9804))

## [`v2.14.0`](https://github.com/elastic/eui/releases/v116.3.0)

- Removed auto-fix from `tooltip-button-icon-wrap` rule ([#9695](https://github.com/elastic/eui/pull/9695))

## [`v2.13.0`](https://github.com/elastic/eui/releases/v116.1.0)

- Added `tooltip-button-icon-wrap` rule  ([#9635](https://github.com/elastic/eui/pull/9635))
- Added `tooltip-no-interactive-content` rule ([#9635](https://github.com/elastic/eui/pull/9635))
- Added new `require-href-for-link` rule ([#9615](https://github.com/elastic/eui/pull/9615))

## [`v2.12.0`](https://github.com/elastic/eui/releases/v115.0.0)

- Added a new `prefer-tooltip-trigger-focus-test-utility` rule that flags `fireEvent.focus()` inside `it`/`test` blocks that also query for a tooltip. The rule auto-fixes to `focusEuiToolTipTrigger` from EUI's RTL test utilities. ([#9624](https://github.com/elastic/eui/pull/9624))

## [`v2.11.1`](https://www.npmjs.com/package/@elastic/eslint-plugin-eui/v/2.11.1)

**Bug fixes**

- Fixed `no-css-color` ESLint rule crash when analyzing functions that return `undefined` or non-object values ([#9368](https://github.com/elastic/eui/pull/9368))

## [`v2.11.0`](https://github.com/elastic/eui/releases/v114.0.0)

- Updated `no-unnamed-interactive-element` to include checking `EuiColorPicker` ([#9436](https://github.com/elastic/eui/pull/9436))

## [`v2.10.0`](https://www.npmjs.com/package/@elastic/eslint-plugin-eui/v/2.10.0)

- Added `EuiPopover` and `EuiWrappingPopover` checks to `require-aria-label-for-modals`, requiring either `aria-label` or `aria-labelledby` for these popover components. ([#9427](https://github.com/elastic/eui/pull/9427))
- Updated `require-aria-label-for-modals` to skip ARIA validation when the component has spread attributes (for example, `<EuiModal {...props} />`). ([#9427](https://github.com/elastic/eui/pull/9427))

## [`v2.9.0`](https://www.npmjs.com/package/@elastic/eslint-plugin-eui/v/2.9.0)

-  Prevented `badge-accessibility-rules` rule autofix from duplicating `aria-hidden` attributes. ([#9366](https://github.com/elastic/eui/pull/9366))
-  Skip `badge-accessibility-rules` rule validation when a spread operator is used in a component. ([#9366](https://github.com/elastic/eui/pull/9366))

## [`v2.8.0`](https://www.npmjs.com/package/@elastic/eslint-plugin-eui/v/2.8.0)

- Added new `icon-accessibility-rules` rule. ([#9357](https://github.com/elastic/eui/pull/9357))
- Added new `badge-accessibility-rules` rule. ([#9354](https://github.com/elastic/eui/pull/9354))

## [`v2.7.0`](https://www.npmjs.com/package/@elastic/eslint-plugin-eui/v/2.7.0)

- Added `no-static-z-index` rule ([#9236](https://github.com/elastic/eui/pull/9236))

