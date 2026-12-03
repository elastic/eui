## [`v10.3.0`](https://github.com/elastic/eui/releases/v124.0.0)

- Added types for visualization color tokens: ([#10004](https://github.com/elastic/eui/pull/10004))
  - `euiTheme.colors.vis.euiColorVis10`
  - `euiTheme.colors.vis.euiColorVis11`
  - `euiTheme.colors.vis.euiColorVisText10`
  - `euiTheme.colors.vis.euiColorVisText11`
- Added `extended` option to `euiPaletteColorBlind` and `euiPaletteColorBlindBehindText` to append two new visualization colors (`euiColorVis10`, `euiColorVis11`), extending the palette from 10 to 12 colors. ([#10004](https://github.com/elastic/eui/pull/10004))

## [`v10.2.0`](https://github.com/elastic/eui/releases/tag/v123.4.0)

- Added `colorPalette` and the `euiPalette*` functions (moved from `@elastic/eui`), making the color palettes importable without loading `@elastic/eui` ([#10247](https://github.com/elastic/eui/pull/10247))
- Updated `EuiVisColorStore.getInstance()` to be callable without arguments once initialized; it now throws a descriptive error when accessed before any theme package initialized it ([#10247](https://github.com/elastic/eui/pull/10247))

**Dependency updates**

- Updated `lodash` to v4.18.1 ([#10265](https://github.com/elastic/eui/pull/10265))

## [`v10.1.0`](https://github.com/elastic/eui/releases/v122.1.0)

- Added type for `euiTheme.colors.backgroundBaseRecessed` ([#9968](https://github.com/elastic/eui/pull/9968))
- Added types for semantic border radius tokens: ([#9968](https://github.com/elastic/eui/pull/9968))
  - `euiTheme.border.radius.inline`
  - `euiTheme.border.radius.control`
  - `euiTheme.border.radius.panel`
  - `euiTheme.border.radius.frame`
- Added type for `euiTheme.font.title.letterSpacing` ([#9968](https://github.com/elastic/eui/pull/9968))

**Deprecations**

- Deprecate `euiTheme.colors.link` token ([#9989](https://github.com/elastic/eui/pull/9989))
- Deprecated generic border radius token types: ([#9968](https://github.com/elastic/eui/pull/9968))
  - `euiTheme.border.radius.small`
  - `euiTheme.border.radius.medium`

## [`v10.0.0`](https://github.com/elastic/eui/releases/v116.0.0)

**Breaking changes**

- Removed types for component tokens: ([#9579](https://github.com/elastic/eui/pull/9579))
  - `components.listGroupItemBackgroundPrimaryActive`
  - `components.listGroupItemBackgroundSubduedActive`
  - `components.listGroupItemBackgroundHover`
  - `components.listGroupItemBackgroundPrimaryHover`

## [`v9.0.0`](https://github.com/elastic/eui/releases/v114.0.0)

**Breaking changes**

- Removed type for `severity.assistance` color token ([#9507](https://github.com/elastic/eui/pull/9507))
- Removed types for assistance datavis color tokens: ([#9507](https://github.com/elastic/eui/pull/9507))
  - `vis.euiColorVisAssistance`
  - `vis.euiColorVis10`
  - `vis.euiColorVis11`
  - `vis.euiColorVisText10`
  - `vis.euiColorVisText11`
  - `vis.euiColorVisBehindText10`
  - `vis.euiColorVisBehindText11`

## [`v8.1.0`](https://github.com/elastic/eui/releases/v113.1.0)

- Added new assistance tokens: ([#9383](https://github.com/elastic/eui/pull/9383))
    - `euiTheme.colors.backgroundFilledAssistance`
    - `euiTheme.colors.backgroundLightAssistance`
    - `euiTheme.colors.backgroundBaseAssistance`
    - `euiTheme.components.buttons.backgroundAssistanceHover`,
    - `euiTheme.components.buttons.backgroundFilledAssistanceHover`
    - `euiTheme.colors.backgroundBaseInteractiveHoverAssistance`
    - `euiTheme.colors.borderStrongAssistance`
    - `euiTheme.colors.borderBaseAssistance`
    - `euiTheme.colors.textAssistance`
    - `euiTheme.colors.vis.euiColorVisAssistance`
    - `euiTheme.colors.severity.assistance`
    - `euiTheme.colors.vis.euiColorVis10`
    - `euiTheme.colors.vis.euiColorVis11`
    - `euiTheme.colors.vis.euiColorVisText10`
    - `euiTheme.colors.vis.euiColorVisText11`

## [`v8.0.0`](https://www.npmjs.com/package/@elastic/eui-theme-common/v/8.0.0)

- Added `textInk` and `textGhost` color tokens for text and icon colors that should always remain dark or light regardless of color mode. ([#9379](https://github.com/elastic/eui/pull/9379))

**Breaking changes**

- Removed `ink` and `ghost` theme tokens. Use `textInk` / `textGhost` for text and icon colors or `plainDark` /`plainLight` for non-text use cases. ([#9379](https://github.com/elastic/eui/pull/9379))
- Removed types from `components.superDatePickerBackgroundSuccees` token ([#9305](https://github.com/elastic/eui/pull/9305))

## [`v7.3.0`](https://www.npmjs.com/package/@elastic/eui-theme-common/v/7.3.0)

- Added component token `components.tourStepIndicatorInactiveColor` and `components.tourStepIndicatorActiveColor` ([#9271](https://github.com/elastic/eui/pull/9271))

