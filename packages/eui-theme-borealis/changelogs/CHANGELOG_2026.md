## [`v8.5.0`](https://github.com/elastic/eui/releases/v124.1.0)

- Reverted the teal color ramp update from #10331. Chart colors read as green and could wrongly suggest success. ([#10438](https://github.com/elastic/eui/pull/10438))

## [`v8.4.0`](https://github.com/elastic/eui/releases/v124.0.0)

- Added visualization color tokens: ([#10004](https://github.com/elastic/eui/pull/10004))
  - `euiTheme.colors.vis.euiColorVis10`
  - `euiTheme.colors.vis.euiColorVis11`
  - `euiTheme.colors.vis.euiColorVisText10`
  - `euiTheme.colors.vis.euiColorVisText11`

## [`v8.3.0`](https://github.com/elastic/eui/releases/v123.6.0)

- Updated the primitive `teal` color ramp to match new brand changes. ([#10331](https://github.com/elastic/eui/pull/10331))
- Updated color token values: ([#10331](https://github.com/elastic/eui/pull/10331))
  - `accentSecondary`
  - `textAccentSecondary`
  - `backgroundBaseAccentSecondary`
  - `backgroundLightAccentSecondary`
  - `backgroundFilledAccentSecondary`
  - `borderBaseAccentSecondary`
  - `borderStrongAccentSecondary`
  - `vis.euiColorVis0`
  - `vis.euiColorVis1`
  - `vis.euiColorVisBehindText0`
  - `vis.euiColorVisBehindText1`
  - `vis.euiColorVisText0`
  - `vis.euiColorVisText1`

## [`v8.2.0`](https://github.com/elastic/eui/releases/tag/v123.4.0)

- Initialize the global vis color store with its default vis colors on import, so the palette functions in `@elastic/eui-theme-common` work without loading `@elastic/eui` ([#10247](https://github.com/elastic/eui/pull/10247))

## [`v8.1.0`](https://github.com/elastic/eui/releases/v122.1.0)

- Added `euiTheme.colors.backgroundBaseRecessed` ([#9968](https://github.com/elastic/eui/pull/9968))
- Added semantic border radius tokens: ([#9968](https://github.com/elastic/eui/pull/9968))
  - `euiTheme.border.radius.inline`
  - `euiTheme.border.radius.control`
  - `euiTheme.border.radius.panel`
  - `euiTheme.border.radius.frame`
- Added `euiTheme.font.title.letterSpacing` token ([#9968](https://github.com/elastic/eui/pull/9968))
- Updated color token values for: ([#9968](https://github.com/elastic/eui/pull/9968))
  - `euiTheme.colors.backgroundBaseSubdued`
  - `euiTheme.colors.backgroundBasePlain`
  - `euiTheme.colors.body`
  - `euiTheme.colors.textParagraph`
  - `euiTheme.colors.text` (do not use, legacy value)
  - `euiTheme.colors.emptyShade` (do not use, legacy value)

**Deprecations**

- Deprecated generic border radius tokens: ([#9968](https://github.com/elastic/eui/pull/9968))
  - `euiTheme.border.radius.small`
  - `euiTheme.border.radius.medium`

## [`v8.0.0`](https://github.com/elastic/eui/releases/v116.0.0)

**Breaking changes**

- Removed component tokens: ([#9579](https://github.com/elastic/eui/pull/9579))
  - `components.listGroupItemBackgroundPrimaryActive`
  - `components.listGroupItemBackgroundSubduedActive`
  - `components.listGroupItemBackgroundHover`
  - `components.listGroupItemBackgroundPrimaryHover`

## [`v7.0.0`](https://github.com/elastic/eui/releases/v114.0.0)

**Breaking changes**

- Removed `severity.assistance` color token ([#9507](https://github.com/elastic/eui/pull/9507))
- Removed assistance datavis color tokens: ([#9507](https://github.com/elastic/eui/pull/9507))
  - `vis.euiColorVisAssistance`
  - `vis.euiColorVis10`
  - `vis.euiColorVis11`
  - `vis.euiColorVisText10`
  - `vis.euiColorVisText11`
  - `vis.euiColorVisBehindText10`
  - `vis.euiColorVisBehindText11`

## [`v6.2.0`](https://www.npmjs.com/package/@elastic/eui-theme-borealis/v/6.2.0)

- Adjusted lightest color tokens to get a more balanced palette and contrast with content over light backgrounds: ([#9432](https://github.com/elastic/eui/pull/9432))
  - `blue10` / `euiColorPrimary10`
  - `sky10` / `euiColorNeutral10`
  - `teal10` / `euiColorAccentSecondary10`
  - `pink10` / `euiColorAccent10`
  - `green10` / `euiColorSuccess10`
  - `yellow10` / `euiColorWarning10`
  - `orange10` / `euiColorRisk10`
  - `red10` / `euiColorDanger10`
  - `purple10` / `euiColorAssistance10`

## [`v6.1.0`](https://github.com/elastic/eui/releases/v113.1.0)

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
- Updated purple color palette shades 30-60 to slightly lighter values ([#9383](https://github.com/elastic/eui/pull/9383))

## [`v6.0.0`](https://www.npmjs.com/package/@elastic/eui-theme-borealis/v/6.0.0)

- Added `textInk` and `textGhost` color tokens for text and icon colors that should always remain dark or light regardless of color mode. ([#9379](https://github.com/elastic/eui/pull/9379))

**Breaking changes**

- Removed `ink` and `ghost` theme tokens. Use `textInk` / `textGhost` for text and icon colors or `plainDark` /`plainLight` for non-text use cases. ([#9379](https://github.com/elastic/eui/pull/9379))
- Removed `components.superDatePickerBackgroundSuccees` token ([#9305](https://github.com/elastic/eui/pull/9305))

## [`v5.4.0`](https://github.com/elastic/eui/releases/v112.1.0)

- Updated `badgeBackground` color token value to equal `backgroundFilledText` ([#9306](https://github.com/elastic/eui/pull/9306))

## [`v5.3.0`](https://www.npmjs.com/package/@elastic/eui-theme-borealis/v/5.3.0)

- Added component token `components.tourStepIndicatorInactiveColor` and `components.tourStepIndicatorActiveColor` ([#9271](https://github.com/elastic/eui/pull/9271))

