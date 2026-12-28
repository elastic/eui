## [`v124.1.0`](https://github.com/elastic/eui/releases/v124.1.0)

- Added an `includeNewerSessions` option to the flyout manager store's `closeFlyout`, which removes a main flyout's session together with the newer sessions in its history group in one update ([#10467](https://github.com/elastic/eui/pull/10467))
- Added a `setTitle` method to the flyout manager store, which updates the title and icon of a registered flyout in place ([#10467](https://github.com/elastic/eui/pull/10467))
- Updated the flyout manager store's `goToFlyout(id, 'child')` to find the child in any session of the current history group ([#10467](https://github.com/elastic/eui/pull/10467))
- Added `component` prop on `EuiLiveAnnouncer`. Supports changing default `div` element to `span` where needed. ([#10453](https://github.com/elastic/eui/pull/10453))
- Updated `EuiFlyout` with `type="push"` and an accessible name to have `role="complementary"` and to take focus when it opens. ([#10466](https://github.com/elastic/eui/pull/10466))
- Reverted the teal color ramp update from #10331. Chart colors read as green and could wrongly suggest success. ([#10438](https://github.com/elastic/eui/pull/10438))
- Added `EuiLoadingDots`, a loading indicator that morphs a dot grid into the Elastic logo or custom content ([#10423](https://github.com/elastic/eui/pull/10423))
- Added `isInvalid` prop to `EuiSelectable`. It sets `aria-invalid` on the listbox and passes `isInvalid` to the search field. ([#10410](https://github.com/elastic/eui/pull/10410))
- Updated the `EuiSplitButton` minWidth to false by default as other EUI base buttons. ([#10401](https://github.com/elastic/eui/pull/10401))
- Added `xs` size to `EuiButton` ([#10400](https://github.com/elastic/eui/pull/10400))
- Updated min width (target size) of `xs` `EuiButtonEmpty` and `EuiFacetButton`  to `24px` ([#10400](https://github.com/elastic/eui/pull/10400))
- Added `EuiLoadingText` which sweeps a highlight across a line of text to show a loading state ([#10347](https://github.com/elastic/eui/pull/10347))
- Updated `EuiTreeView` to forward `ref` to the root `<ul>` element instead of the internal class instance ([#10337](https://github.com/elastic/eui/pull/10337))
- Added `append` and `prepend` support to multi-select `EuiComboBox`. They were previously ignored unless `singleSelection` was set, so remove them from multi-select combo boxes that should not show them. ([#10336](https://github.com/elastic/eui/pull/10336))
- Added a `selectionDisplay` prop to `EuiComboBox`, which defaults to `wrap`. The `collapse` value keeps selected options on a single line, truncates the last visible option to use the remaining space, and shows overflow in a popover, whereas `wrap` lets the control grow to show every selection. ([#10336](https://github.com/elastic/eui/pull/10336))
- Updated `EuiFormControlLayout` side dividers to stretch across the full height of multi-row controls. ([#10336](https://github.com/elastic/eui/pull/10336))
- Aligned `EuiComboBox` prepend and append content with the first row of a multi-row control. ([#10336](https://github.com/elastic/eui/pull/10336))

**Bug fixes**

- Fixed `EuiFlyout` unregistering and registering itself again when its title or icon changes, which dropped its child flyouts and moved its session in front of newer sessions ([#10467](https://github.com/elastic/eui/pull/10467))
- Fixed the `EuiFlyout` history menu making two store updates to move to a child of an earlier session ([#10467](https://github.com/elastic/eui/pull/10467))
- Fixed `EuiFlyout` `onActive` firing again when the title or icon of the active flyout changes ([#10467](https://github.com/elastic/eui/pull/10467))
- Fixed `EuiLiveAnnouncer` to ensure timers are cleared on unmount ([#10453](https://github.com/elastic/eui/pull/10453))
- Fixed `EuiFlyout` closing every flyout in a history group on Esc, outside clicks, or unmount. Only the close button now closes the entire group. ([#10451](https://github.com/elastic/eui/pull/10451))
- Fixed `EuiFlyout` remounting its content in a backgrounded session when its container crosses `pushMinBreakpoint`. Subsequent flyouts opened from that content now stay open. ([#10451](https://github.com/elastic/eui/pull/10451))
- Fixed `EuiFlyout` closing on Esc while its session is in the background. Pressing Esc now closes only the topmost overlay flyout. ([#10451](https://github.com/elastic/eui/pull/10451))
- Fixed `EuiFlyout` with `ownFocus={false}` not returning focus to its trigger on close after an outside click. ([#10466](https://github.com/elastic/eui/pull/10466))
- Fixed `EuiFlyout` moving focus to its trigger when it switches from overlay to push. ([#10466](https://github.com/elastic/eui/pull/10466))
- Fixed `EuiFlyout` setting `aria-labelledby` to an id that does not exist when its menu has no title. ([#10466](https://github.com/elastic/eui/pull/10466))
- Fixed resizable `EuiFlyout`s without a `minWidth` so users can't resize them narrower than 200px ([#10456](https://github.com/elastic/eui/pull/10456))
- Fixed the `EuiComboBoxProps` type, which typed `prepend` and `append` as `undefined`. ([#10336](https://github.com/elastic/eui/pull/10336))
- Fixed `EuiFormControlLayout` adding extra padding to `prepend` and `append` content if an additional screen-reader-only element is rendered (e.g. from `EuiCopy`). ([#10336](https://github.com/elastic/eui/pull/10336))

## [`v124.0.0`](https://github.com/elastic/eui/releases/v124.0.0)

- Added `confirmButtonProps` and `cancelButtonProps` to `EuiConfirmModal` to support passing additional props to the confirm and cancel buttons ([#10402](https://github.com/elastic/eui/pull/10402))
- Added `extended` option to `euiPaletteColorBlind`, `useEuiPaletteColorBlind`, `euiPaletteColorBlindBehindText` and `useEuiPaletteColorBlindBehindText` to append two new visualization colors (`euiColorVis10`, `euiColorVis11`), extending the palette from 10 to 12 colors. ([#10004](https://github.com/elastic/eui/pull/10004))

**Bug fixes**

- Fixed the `EuiColorPicker` dropdown chevron interaction and cursor ([#10349](https://github.com/elastic/eui/pull/10349))
- Fixed virtualized `EuiCodeBlock` remounting all rows on every re-render, which caused flickering and lost text selection when content updates ([#10390](https://github.com/elastic/eui/pull/10390))
- Fixed virtualized `EuiCodeBlock` losing its scrollable height when a `style` prop is passed ([#10390](https://github.com/elastic/eui/pull/10390))
- Fixed mismatched font sizes in compressed row and column `EuiDescriptionList` layouts ([#10302](https://github.com/elastic/eui/pull/10302))
- Fixed `DataGrid` keyboard shortcut descriptions to match the text size of labels in the popover's compressed `EuiDescriptionList`. ([#10302](https://github.com/elastic/eui/pull/10302))

**Breaking changes**

- Virtualized `EuiCodeBlock` now ignores `height`, `minHeight`, `maxHeight`, `blockSize`, `minBlockSize`, `maxBlockSize` and `all` passed in `style`, as `react-window` controls the list's block size ([#10390](https://github.com/elastic/eui/pull/10390))

**Accessibility**

- Fixed `EuiFilterButton` and `EuiSearchBar` field value selection filters announcing a closed popover as expanded when filters are active; `aria-expanded` on collapsible `EuiFilterButton`s now only follows `isSelected` ([#10338](https://github.com/elastic/eui/pull/10338))

## [`v123.6.0`](https://github.com/elastic/eui/releases/v123.6.0)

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
- Updated internal stacking layers in `EuiBreadcrumbs`, `EuiButtonGroup`, `EuiCard`, `EuiColorPicker`, `EuiDataGrid`, `EuiDatePicker`, `EuiFilterGroup`, `EuiFlyout`, `EuiFormControlLayout`, `EuiLoadingLogo`, `EuiModal`, `EuiPopover`, `EuiResizableContainer` and `EuiTour` to derive their `z-index` from `euiTheme.levels.content`, so they follow a customized `levels.content`. With the default theme the rendered values are unchanged. ([#10278](https://github.com/elastic/eui/pull/10278))
- Updated `EuiBottomBar` to use `euiShadowXSmall` instead of `euiShadowFlat` ([#10267](https://github.com/elastic/eui/pull/10267))
- Updated `EuiPopoverPanel` to use `euiShadowXSmall` instead of `euiShadowFlat` ([#10267](https://github.com/elastic/eui/pull/10267))
- Updated `EuiResizableCollapseButton` to use `euiShadowHover` instead of `euiSlightShadowHover` ([#10267](https://github.com/elastic/eui/pull/10267))
- Updated the deprecated `useEuiShadowFlat` and `useEuiSlightShadowHover` hooks to use `euiShadowXSmall` and `euiShadowHover` ([#10267](https://github.com/elastic/eui/pull/10267))

**Accessibility**

- Hid decorative icons from screen readers in `EuiCheckbox`, `EuiRadio`, `EuiSwitch`, `EuiFormControlLayout`, `EuiButton`, `EuiButtonEmpty`, `EuiBadge`, `EuiContextMenuItem`, `EuiDataGrid`, `EuiTable`, `EuiEmptyPrompt`, `EuiHealth`, `EuiImage`, `EuiLoadingElastic`, `EuiLoadingLogo` and the `EuiMarkdownFormat` tooltip ([#10329](https://github.com/elastic/eui/pull/10329))
- Added an accessible "Invalid expression" label to the `EuiExpression` invalid icon ([#10329](https://github.com/elastic/eui/pull/10329))
- Fixed decorative icons being exposed to screen readers in `EuiHeaderLinks`, `EuiHeaderSectionItemButton`, `EuiSideNav` and `EuiTreeView` by adding `aria-hidden` ([#10328](https://github.com/elastic/eui/pull/10328))
- Fixed collapsible `EuiSideNav` items not exposing their expanded state to screen readers ([#10328](https://github.com/elastic/eui/pull/10328))

## [`v123.5.0`](https://github.com/elastic/eui/releases/v123.5.0)

- Updated `EuiFormRow` to vertically align `label` and `labelAppend` to the bottom of the label wrapper when they have different heights ([#10293](https://github.com/elastic/eui/pull/10293))
- Updated the `productNightshift` icon glyph. ([#10300](https://github.com/elastic/eui/pull/10300))
- Added `logoMono` prop to the `EuiHeaderLogo` component to render a monochromatic Elastic logo version. ([#10291](https://github.com/elastic/eui/pull/10291))
- Added `logoElasticMono` icon. ([#10291](https://github.com/elastic/eui/pull/10291))
- Updated the `moon` icon glyph. ([#10279](https://github.com/elastic/eui/pull/10279))
- Added the `primary` color option to `EuiNotificationBadge` and made it the default badge color for `EuiFilterButton`. ([#10237](https://github.com/elastic/eui/pull/10237))

**Bug fixes**

- Fixed `EuiSelectable` moving focus to the first option with a matching `label` when clicking an option that shares its label with other options ([#10303](https://github.com/elastic/eui/pull/10303))
- Increased the spacing between the `EuiModal` close button and the corner of the modal ([#10292](https://github.com/elastic/eui/pull/10292))
- Added spacing to `EuiModalBody` when it's the first element in a modal (no `EuiModalHeader`, or an `EuiConfirmModal` without a `title`) so its content doesn't overlap the close button ([#10292](https://github.com/elastic/eui/pull/10292))
- Fixed `EuiFlyout` not returning focus to its trigger when the trigger is inside a focus trap shard, such as a fixed `EuiHeader` or the main flyout of a side-by-side child flyout ([#10283](https://github.com/elastic/eui/pull/10283))
- Fixed `EuiFlyout` mutating the `includeSelectorInFocusTrap` array passed by consumers ([#10283](https://github.com/elastic/eui/pull/10283))

**Accessibility**

- Fixed `EuiMarkdownFormat` tooltip anchors not being keyboard focusable ([#10148](https://github.com/elastic/eui/pull/10148))

## [`v123.4.0`](https://github.com/elastic/eui/releases/v123.4.0)

- Added the `productNightshift` icon. ([#10256](https://github.com/elastic/eui/pull/10256))
- Added `showMaximizeButton` and `onMaximizeChange` to `EuiFlyout`'s `flyoutMenuProps`, for a menu button that maximizes the flyout to the full width of its container ([#10242](https://github.com/elastic/eui/pull/10242))
- Added `setFlyoutMaximized` to the flyout manager store returned by `getFlyoutManagerStore`, to maximize or restore a main flyout that sets `flyoutMenuProps.showMaximizeButton` ([#10242](https://github.com/elastic/eui/pull/10242))
- Moved `colorPalette` and the `euiPalette*` functions to `@elastic/eui-theme-common`, making them individually importable without loading `@elastic/eui`. They are re-exported from `@elastic/eui`. `@elastic/eui-theme-borealis` now initializes the global vis color store on import, and `EuiVisColorStore.getInstance()` throws a descriptive error when accessed before any theme package initialized it. ([#10247](https://github.com/elastic/eui/pull/10247))

**Bug fixes**

- Fixed `EuiAvatar` cutting custom `initials` and single-word `name` initials in the middle of a character. Initials are now counted and truncated by grapheme, so two emoji with skin tone modifiers, or a letter followed by an emoji, render correctly ([#10272](https://github.com/elastic/eui/pull/10272))
- Fixed underline spacing for `EuiLink` and links within `EuiText` at small font sizes ([#10248](https://github.com/elastic/eui/pull/10248))
- Fixed resizable main flyouts in the flyout system switching to stacked layout mode when a child flyout opens or the container narrows after the main flyout was resized wider. The main flyout now shrinks to the largest width that fits beside the child, and returns to the width the user dragged it to once there is room again. ([#10250](https://github.com/elastic/eui/pull/10250))
- Fixed `EuiFlyout` with `type="push"` not returning focus to the trigger element when it closes ([#10235](https://github.com/elastic/eui/pull/10235))

**Accessibility**

- Fixed `EuiRange` announcing its value twice to screen readers when `showValue` is set ([#10271](https://github.com/elastic/eui/pull/10271))

**Dependency updates**

- Updated `lodash` to v4.18.1 ([#10265](https://github.com/elastic/eui/pull/10265))

## [`v123.3.0`](https://github.com/elastic/eui/releases/v123.3.0)

- Updated the `addToChat` glyph icon. ([#10221](https://github.com/elastic/eui/pull/10221))
- Added `productAlertZero` icon. ([#10217](https://github.com/elastic/eui/pull/10217))

**Bug fixes**

- Fixed `EuiCallOut` and `EuiBanner` `announceOnMount` duplicating nested content in the live region. ([#10240](https://github.com/elastic/eui/pull/10240))
- Fixed `EuiProvider`/`EuiThemeProvider` rendering an intermediate state in which `useEuiTheme()` returned an updated `colorMode` alongside a theme still computed from the previous one ([#10233](https://github.com/elastic/eui/pull/10233))
- Fixed `EuiToken` and `EuiSelectableTemplateSitewide` rendering the default visualization colors on first render when the theme overrides them, such as under `modify.colors` or high contrast mode ([#10233](https://github.com/elastic/eui/pull/10233))

## [`v123.2.0`](https://github.com/elastic/eui/releases/v123.2.0)

- Updated `EuiFlyoutMenu` height to 49px to align with Kibana compact AppHeader ([#10211](https://github.com/elastic/eui/pull/10211))
- Added new icon: `ruler`. ([#10194](https://github.com/elastic/eui/pull/10194))
- Updated `productAgent` icon glyph ([#10179](https://github.com/elastic/eui/pull/10179))
- Updated `EuiToast`'s highlight to a straight bar instead of a curved one ([#10197](https://github.com/elastic/eui/pull/10197))

**Bug fixes**

- Fixed clickable `EuiBadge` to show the pointer cursor over its icon and padding, not only over its text ([#10205](https://github.com/elastic/eui/pull/10205))
- Fixed disabled clickable `EuiBadge` to show the `not-allowed` cursor ([#10205](https://github.com/elastic/eui/pull/10205))
- Fixed resizable `EuiFlyout` with a numeric `size` scaling proportionally on container or window resize; it now keeps its pixel width and is only clamped while there is not enough room ([#10199](https://github.com/elastic/eui/pull/10199))
- Fixed resizable `EuiFlyout` calling `onResize` for width changes not made by the user, such as container or sibling clamps, or clicking the resize handle without dragging ([#10199](https://github.com/elastic/eui/pull/10199))

## [`v123.1.0`](https://github.com/elastic/eui/releases/v123.1.0)

- Removed the left color highlight from `EuiCallOut` ([#10109](https://github.com/elastic/eui/pull/10109))
- Updated Flyout menu height to 50px ([#10103](https://github.com/elastic/eui/pull/10103))
- Added new icons: `chartMix`, `chartWaffle`, `clipboardWarning`, `clockUp`, `emergencyLight`, `productCanvas`, `productElasticAgent`, `productFleet`, `productLens`, `puzzlePiece`, `shield` ([#10111](https://github.com/elastic/eui/pull/10111))
- Added `hasAriaDisabled` prop on `EuiSelectableListItem` and `type EuiSelectableOption` ([#10090](https://github.com/elastic/eui/pull/10090))
- Added refs for `EuiFlyoutHeader`, `EuiFlyoutFooter`, and the outer `EuiFlyout` scroll container. ([#10105](https://github.com/elastic/eui/pull/10105))
- Corrected `EuiFlyoutHeaderProps`, `EuiFlyoutFooterProps`, and `EuiFlyoutBodyProps` to describe component props instead of component types. ([#10105](https://github.com/elastic/eui/pull/10105))
- Updated `EuiFormRow`'s `labelAppend` to render string content with an extra-small, subdued text style. ([#10067](https://github.com/elastic/eui/pull/10067))

**Bug fixes**

- Fixed a bug on `EuiSelectable` with `searchable={true}` that could result in an infinite loop if all search results are disabled ([#10090](https://github.com/elastic/eui/pull/10090))
- Fixed `EuiSuperSelect` omitting the currently selected value from its accessible name when an `aria-label` or `aria-labelledby` was passed. External labels are now combined with the selected value instead of overriding it ([#10039](https://github.com/elastic/eui/pull/10039))

## [`v123.0.0`](https://github.com/elastic/eui/releases/v123.0.0)

- Added `toolTipProps` to `EuiTextTruncate` to control where the full text tooltip opens, e.g. its `position` ([#10086](https://github.com/elastic/eui/pull/10086))
- Added export for `EuiButtonPropsForButton` and `EuiButtonPropsForAnchor` types ([#10064](https://github.com/elastic/eui/pull/10064))

**Bug fixes**

- Fixed an issue where `EuiDataGrid` cell tooltips repeatedly opened and closed in Firefox when the grid was scrolled to the very bottom at fractional display scaling (e.g., 125%). ([#10084](https://github.com/elastic/eui/pull/10084))
- Fixed `EuiFlyout` opening a new `session="start"` flyout at the wrong width while another session was still open. The new flyout was clamped against the previous session's main flyout as if the two were siblings, so it opened narrower than its `size` and alternated between widths on every other open. The backgrounded flyout could also call `onResize` with a width the user never chose. ([#10075](https://github.com/elastic/eui/pull/10075))
- Fixed a backgrounded main flyout keeping the global `--euiFlyoutMainWidth` CSS variable set, which could size the active session's `fill` child from the hidden flyout's width. Only the active session's main flyout publishes it now, and a closing or backgrounded flyout no longer clears a value another flyout has just published. ([#10075](https://github.com/elastic/eui/pull/10075))
- Fixed `EuiFlyout` leaving stale or missing push padding when multiple `type="push"` flyouts share a padding target (a `container` or `document.body`). The applied offset is now derived from all currently pushed flyouts, so it no longer depends on the order in which they open, close or resize. ([#10063](https://github.com/elastic/eui/pull/10063))
- Fixed `EuiFlyoutMenu` actions ignoring `data-test-subj` and other `data-*` attributes. ([#10038](https://github.com/elastic/eui/pull/10038))
- Fixed `EuiFlyout` tearing down the foreground session when a managed main flyout is closed while backgrounded by a newer session; the backgrounded main now closes only its own session ([#10062](https://github.com/elastic/eui/pull/10062))
- Fixed `EuiDescribedFormGroup` rendering its `role="group"` wrapper without an accessible name. The group is now named by its `title`, unless an `aria-label` or `aria-labelledby` is passed ([#10060](https://github.com/elastic/eui/pull/10060))

**Breaking changes**

- Updated `EuiFlyoutMenuAction` to accept any `EuiButtonIcon` prop and arbitrary `data-*` attributes. The menu bar controls `color`, `size`, `display`, `iconSize`, and `isSelected` props. ([#10038](https://github.com/elastic/eui/pull/10038))

## [`v122.1.0`](https://github.com/elastic/eui/releases/v122.1.0)

- Updated `EuiLink`: ([#9989](https://github.com/elastic/eui/pull/9989))
  - Updated default `color` prop value to `text`
  - Added a dotted underline for distinction
- Updated `EuiTitle` to use `euiTheme.font.title.letterSpacing` ([#9989](https://github.com/elastic/eui/pull/9989))
- Updated `EuiText`'s `size` default value to `s` ([#9989](https://github.com/elastic/eui/pull/9989))
- Updated `EuiTab`: ([#9989](https://github.com/elastic/eui/pull/9989))
  - Updated text color and font weight
  - Removed inline padding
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
- Updated the icon `tableSparkles` glyph ([#10042](https://github.com/elastic/eui/pull/10042))
- Updated `EuiFlyoutBody` `banner` spacing to follow the flyout `paddingSize` instead of hardcoded margins ([#10037](https://github.com/elastic/eui/pull/10037))
- Updated `EuiButton`'s `minWidth` default value to `false` ([#10016](https://github.com/elastic/eui/pull/10016))
- Updated button components to use `border.radius.control`:  ([#10016](https://github.com/elastic/eui/pull/10016))
  - `EuiButton`
  - `EuiButtonEmpty`
  - `EuiButtonIcon`
  - `EuiSplitButton`
  - `EuiButtonGroup`
  - `EuiFilterGroup`/`EuiFilterButton`
- Updated form components to use `border.radius.control` via shared form variables and `EuiFormControlLayout` ([#10016](https://github.com/elastic/eui/pull/10016))
- Updated `EuiFormControlLayout` to set a container background color when `disabled` or `readOnly` ([#10016](https://github.com/elastic/eui/pull/10016))
- Updated list and control-adjacent component border-radius: ([#10016](https://github.com/elastic/eui/pull/10016))
  - `EuiContextMenu` - `border.radius.panel`
  - `EuiListGroup` - `border.radius.panel`
  - `EuiSelectable` when `bordered` - `border.radius.panel`
  - `EuiListItemLayout` - `border.radius.control` (used in selection list items of `EuiSelectable`, `EuiListGroup`, `EuiComboBox` and `EuiContextMenu`)
  - `EuiDescriptionListTitle` - `border.radius.inline`
  - `EuiKeyPadMenuItem` - `border.radius.control`
  - `EuiTreeViewItem` - `border.radius.control`
  - `EuiAvatar` when `display="space"` - `border.radius.control`
  - `EuiNotificationBadge` - `border.radius.control`
  - `EuiBreadcrumb` - `border.radius.control`
  - `EuiCodeBlock` - `border.radius.control`
  - `EuiFacetButton` - `border.radius.control`
  - `EuiHeaderLogo` - `border.radius.control`
  - `EuiTab` - `border.radius.control`
  - `EuiToolTip` - `border.radius.control`
  - `EuiRangeTooltip` - `border.radius.control`
- Updated `EuiKeyPadMenuItem` and selection components using `EuiListItemLayout` to have a border in high contrast mode ([#10016](https://github.com/elastic/eui/pull/10016))
- Updated `findPopoverPosition` to support a `borderRadius` to account for rounded borders when positioning the arrow ([#10016](https://github.com/elastic/eui/pull/10016))
- Updated `EuiPanel`'s default value of `hasBorder` to `true` and `hasShadow` to `false` ([#10009](https://github.com/elastic/eui/pull/10009))
- Updated `EuiResizablePanel`'s default value of `hasBorder` to `false` ([#10009](https://github.com/elastic/eui/pull/10009))
- Updated panel related components to use `border.radius.panel`: ([#10009](https://github.com/elastic/eui/pull/10009))
  - `EuiBanner`
  - `EuiCard`
  - `EuiCallOut`
  - `EuiPopover`
  - `EuiResizablePanel`
  - `EuiEmptyPrompt`
  - `EuiCommentEvent`
  - `EuiMarkdownEditor`
  - `EuiToast`
  - `EuiTour`
- Updated `EuiModal` to use `border.radius.frame` ([#10009](https://github.com/elastic/eui/pull/10009))
- Updated `EuiCallOut`'s and `EuiToast`'s decor highlight to match the increased border radius ([#10009](https://github.com/elastic/eui/pull/10009))
- Updated `EuiBasicTable` and `EuiInMemoryTable` to use `border.radius.panel` when `panelled={true}` ([#10017](https://github.com/elastic/eui/pull/10017))
- Updated `EuiTable` to use `border.radius.panel` for mobile panels ([#10017](https://github.com/elastic/eui/pull/10017))
- Updated `EuiTable` and `EuiDataGrid` cell actions to `color="text"` ([#10017](https://github.com/elastic/eui/pull/10017))

**Bug fixes**

- Fixed `EuiDescriptionListTitle` and `EuiDescriptionListDescription`  compressed font size. ([#10036](https://github.com/elastic/eui/pull/10036))
- Fixed `EuiToolTip` not dismissing on mouse-out when wrapping `aria-disabled` elements (e.g. buttons with `hasAriaDisabled`) ([#10008](https://github.com/elastic/eui/pull/10008))
- Fixed a visual bug on `EuiBasicTable` with `scrollInline={true}` and `stickyHeader={true}` where header cells weren't properly aligned if they contain a tooltip ([#10017](https://github.com/elastic/eui/pull/10017))

**Deprecations**

- Deprecate `euiTheme.colors.link` token ([#9989](https://github.com/elastic/eui/pull/9989))
- Deprecated generic border radius tokens: ([#9968](https://github.com/elastic/eui/pull/9968))
  - `euiTheme.border.radius.small`
  - `euiTheme.border.radius.medium`

## [`v122.0.0`](https://github.com/elastic/eui/releases/v122.0.0)

- Added Ctrl/Cmd+C support on `EuiDataGrid` to copy the focused cell value when no text is selected ([#9995](https://github.com/elastic/eui/pull/9995))

**Bug fixes**

- Fixed `EuiDataGrid` copy/paste shifting body rows one column right of the headers when control columns were present ([#9954](https://github.com/elastic/eui/pull/9954))

**Breaking changes**

- Changed the `ref` of `EuiSuperSelect` from the class instance to an `EuiSuperSelectRef` object, which exposes `openPopover()` and `closePopover()` ([#9972](https://github.com/elastic/eui/pull/9972))

**Accessibility**

- Improved the accessibility of `EuiSelectable` by removing redundant "Checked option." screen-reader text (checked state is already conveyed via `aria-checked`/`aria-selected`) ([#9850](https://github.com/elastic/eui/pull/9850))
- Improved the accessibility of `EuiSelectable` and `EuiComboBox` by moving the `title` attribute to the inner text element, preventing duplicate screen-reader announcements of option names ([#9850](https://github.com/elastic/eui/pull/9850))

## [`v121.0.0`](https://github.com/elastic/eui/releases/v121.0.0)

- Added `isDisabled`, `isLoading`, `href`, and `target` props to `EuiFlyoutMenuAction`. ([#9992](https://github.com/elastic/eui/pull/9992))
- Updated `onClick` on `EuiFlyoutMenuAction` to be optional, so actions can navigate via `href` alone. ([#9992](https://github.com/elastic/eui/pull/9992))
- Added `tableSparkles` icon ([#9987](https://github.com/elastic/eui/pull/9987))
- Updated styles of `EuiFilterButton` ([#9961](https://github.com/elastic/eui/pull/9961))
- Updated `EuiFilterGroup` ([#9961](https://github.com/elastic/eui/pull/9961))
    - Updated styles
    - Added `display` prop (values: `'regular' | 'highlighted'`) to render different visual toggle variants
    - Added `showDividers` prop to optionally render dividers between group children
- Updated `EuiSplitButton` disabled styles ([#9986](https://github.com/elastic/eui/pull/9986))
- Updated styles on `EuiButtonGroup` with legacy Options API ([#9953](https://github.com/elastic/eui/pull/9953))
- Updated usages of `EuiButtonGroup` in `EuiDataGrid`'s display selector and column sorting to use the Children API ([#9953](https://github.com/elastic/eui/pull/9953))
- Updated `EuiSuperDatePicker`'s time window buttons to use `EuiButtonGroup` with Children API ([#9953](https://github.com/elastic/eui/pull/9953))

**Bug fixes**

- Fixed `EuiPopoverTitle` and `EuiPopoverFooter` backgrounds not following the popover panel's corner radius ([#9985](https://github.com/elastic/eui/pull/9985))
- Fixed `EuiFlyoutBody` content becoming inaccessible at short viewport heights ([#9944](https://github.com/elastic/eui/pull/9944))

**Deprecations**

- Deprecated `options` on `EuiButtonGroup` - Use the new Children API via `children` prop instead. ([#9953](https://github.com/elastic/eui/pull/9953))
- Deprecated `color` on `EuiButtonGroup` - `color` will be fixed to `text` in the future. ([#9953](https://github.com/elastic/eui/pull/9953))
- Deprecated `buttonSize="compressed"` on `EuiButtonGroup` - Renders as `buttonSize="s"` instead. ([#9953](https://github.com/elastic/eui/pull/9953))

**Breaking changes**

- Added a new `logoType` prop to `EuiHeaderLogo` to render either the `glyph` or `horizontal` Elastic logo. The `iconType` prop has been removed, and `children` text content is no longer rendered. ([#9875](https://github.com/elastic/eui/pull/9875))

## [`v120.0.0`](https://github.com/elastic/eui/releases/v120.0.0)

- Updated `EuiButtonGroup` (Children API only): ([#9929](https://github.com/elastic/eui/pull/9929))
    - Added `variant="selection"` to render the group as selection group
    - Added `type` prop (values `'single' | 'multi'`) to switch between single or multi selection
    - Added `display` prop (values: `'regular' | 'highlighted' | 'inverse'`) to render different visual variants
    - Added `idSelected` prop for single-state selection
    - Added `idToSelectedMap` prop for multi-state selection
    - Added `onChange` prop which returns the selected child button `id`
- Added `cloudBolt`, `cloudRain`, `cloudSun`, `kubernetesNamespace`, `productTimelion`, `productTSVB`, `push`, `transitionRightIn`, and `transitionRightOut` glyphs to `EuiIcon` ([#9923](https://github.com/elastic/eui/pull/9923))
- Updated the `cube`, `memory`, and `wrench` glyphs in `EuiIcon` with redesigned artwork ([#9923](https://github.com/elastic/eui/pull/9923))
- Updated search synonyms for the `bolt`, `memory`, `plugs`, and `wrench` glyphs in `EuiIcon` ([#9923](https://github.com/elastic/eui/pull/9923))
- Updated `EuiResizableContainer` collapse buttons to use the `transition*` glyphs in place of the `menu*` glyphs ([#9923](https://github.com/elastic/eui/pull/9923))
- Hid undocumented `swatchInput` from glyph docs by categorizing it as `internal` ([#9884](https://github.com/elastic/eui/pull/9884))

**Bug fixes**

- Fixed `EuiDatePicker` throwing an error in React 19 when opening the month or year dropdown ([#9960](https://github.com/elastic/eui/pull/9960))
- Fixed the icon documentation listing glyphs and Elastic logos out of alphabetical order ([#9923](https://github.com/elastic/eui/pull/9923))

**Deprecations**

- Updated deprecated icon alias mappings: ([#9974](https://github.com/elastic/eui/pull/9974))
    - `folderClosed` and `folderClose` → `folder`
- Deprecated the `cloudDrizzle`, `cloudStormy`, `cloudSunny`, `kqlFunction`, `namespace`, `visTimelion`, and `visVisualBuilder` `EuiIcon` types in favor of `cloudRain`, `cloudBolt`, `cloudSun`, `push`, `kubernetesNamespace`, `productTimelion`, and `productTSVB` respectively. The deprecated types now render the new glyphs, no longer appear in the icon documentation, and will be removed in a future release ([#9923](https://github.com/elastic/eui/pull/9923))
- Deprecated the `menuDown` and `menuUp` `EuiIcon` types in favor of `transitionBottomOut` and `transitionTopOut` respectively. The deprecated types now render the new glyphs, no longer appear in the icon documentation, and will be removed in a future release ([#9923](https://github.com/elastic/eui/pull/9923))
- Deprecated `EuiIcon` types with no replacement: ([#9884](https://github.com/elastic/eui/pull/9884))
    - `article`
    - `dotInCircle`
    - `kubernetesNode`
    - `scale`
    - `securitySignalDetected`
- Deprecated `EuiIcon` types with a contextual replacement: ([#9884](https://github.com/elastic/eui/pull/9884))
    - `folderExclamation` — `linkSlash` (unlink) or `hourglass` (Cases status)
    - `stopFill` / `stopSlash` — `EuiColorPickerSwatch` for color chips or `stop` otherwise
- Deprecated `EuiIcon` types (use the replacements): ([#9884](https://github.com/elastic/eui/pull/9884))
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

**Breaking changes**

- Removed unused `EuiIcon` types: ([#9884](https://github.com/elastic/eui/pull/9884))
    - `branchUser`
    - `continuityAboveBelow`
    - `continuityBelow`
    - `function`
    - `magnet`
    - `pageSelect`
    - `securitySignalResolved`
    - `tear`

## [`v119.1.0`](https://github.com/elastic/eui/releases/v119.1.0)

- Updated `EuiFlyoutMenu` action icon spacing: `leadingActions` and `trailingActions` icons are now grouped with a consistent gap between each icon ([#9887](https://github.com/elastic/eui/pull/9887))
- Updated `EuiFlyoutMenu` back button to show a tooltip with the previous page title (e.g. "Back to Page 1") when history context is available ([#9887](https://github.com/elastic/eui/pull/9887))
- Added `cursorDefault`, `logIn`, and `routeSplit` glyphs to `EuiIcon` ([#9885](https://github.com/elastic/eui/pull/9885))
- Updated `EuiSplitButton` to apply redesign style changes ([#9865](https://github.com/elastic/eui/pull/9865))
- Added a development warning to `useGeneratedHtmlId` and `htmlIdGenerator` when the passed `prefix`/`suffix` contains whitespace, which generates invalid HTML IDs ([#9868](https://github.com/elastic/eui/pull/9868))
- Updated `EuiButtonGroup`: ([#9862](https://github.com/elastic/eui/pull/9862))
    - Added `variant="segmented"` which renders the group as visually connected control group
    - Added `showDividers` prop to optionally render dividers between group children
    - Added `layout` prop to optionally render icon button groups vertically
    - Added `wrap` prop to manually control the group wrapping behavior

**Bug fixes**

- Fixed `EuiDataGrid` header cell actions popover not opening when pressing Enter on a focused actions button ([#9931](https://github.com/elastic/eui/pull/9931))
- Fixed `EuiFilePicker` losing imperative `ref` support when migrated from class to function component ([#9879](https://github.com/elastic/eui/pull/9879)). Use `useRef<EuiFilePickerRef>()` where `useRef<EuiFilePickerClass>()` was previously used. ([#9930](https://github.com/elastic/eui/pull/9930))
- Fixed `EuiSplitButton` having a wrong `inline-size` when `textProps={false}` is set on an action button that has `iconType` ([#9917](https://github.com/elastic/eui/pull/9917))

## [`v119.0.0`](https://github.com/elastic/eui/releases/v119.0.0)

- Bundled icon glyph files into `dist/svgs/` and added `dist/eui-icons.json` manifest (mapping icon filename stems to SVG content strings) ([#9873](https://github.com/elastic/eui/pull/9873))
- Added `hasAriaDisabled` prop to `EuiContextMenuItem` ([#9870](https://github.com/elastic/eui/pull/9870))
- Updated `EuiButtonGroup`: ([#9845](https://github.com/elastic/eui/pull/9845))
  - Added new render API via `children` prop that allows passing button components as children
  - Added `variant` prop (usable only with `children` prop)
  - Added `gutterSize` prop (usable only with `children` and `variant="default"` prop)
- Updated `EuiButton`, `EuiButtonEmpty` and `EuiButtonIcon` to consume a `EuiButtonContext` allowing the group to control common props ([#9845](https://github.com/elastic/eui/pull/9845))
- Updated `EuiFlyoutMenu`: ([#9856](https://github.com/elastic/eui/pull/9856))
  - Added `leadingActions` and `trailingActions` props, which accept the new `EuiFlyoutMenuAction` type supporting `toolTipContent` and `toolTipProps`
  - Changed the history trigger icon to `clockCounter`
  - Added control-group dividers between built-in controls
  - Added `onFirst`, `onLast` to `pagination`, which render optional buttons for jumping to the beginning and end of the list.
- Deprecated additional `EuiIcon` types that are not represented in Figma ([#9815](https://github.com/elastic/eui/pull/9815))

**Bug fixes**

- Fixed the missing type declaration for the `focusEuiToolTipTrigger` test helper ([#9870](https://github.com/elastic/eui/pull/9870))
- Fixed generated icon IDs to remain stable during server-side rendering ([#9866](https://github.com/elastic/eui/pull/9866))
- Fixed a visual bug in `EuiButtonGroup` that rendered duplicate borders on disabled buttons ([#9845](https://github.com/elastic/eui/pull/9845))
- The `EuiFlyoutMenu` history popover now only appears when `historyItems` has more than one entry. When there is a single entry in history, only the Back button is shown. ([#9856](https://github.com/elastic/eui/pull/9856))
- Fixed `EuiFlyoutMenu` pagination controls disappearing when `pagination.total` is `1`; the controls now render (as "1 of 1" with both Prev/Next disabled) for any `total` of at least `1` ([#9856](https://github.com/elastic/eui/pull/9856))

**Deprecations**

- Deprecated `customActions` and `EuiFlyoutMenuCustomAction` in `EuiFlyoutMenu`; use `trailingActions` and `EuiFlyoutMenuAction` instead ([#9856](https://github.com/elastic/eui/pull/9856))

**Breaking changes**

- Removed most deprecated `EuiIcon` types and their icon assets. 16 widely-used deprecated aliases (e.g. `alert`, `search`, `visPie`) remain temporarily and will be removed in a future release ([#9832](https://github.com/elastic/eui/issues/9832)) ([#9815](https://github.com/elastic/eui/pull/9815))

## [`v118.0.0`](https://github.com/elastic/eui/releases/v118.0.0)

- Added new `translate` icon. ([#9842](https://github.com/elastic/eui/pull/9842))
- Updated `EuiToolTip` to skip the entry animation when hovering between adjacent triggers in quick succession, so a group of tooltips behaves like a single continuous tooltip following the cursor ([#9749](https://github.com/elastic/eui/pull/9749))

**Bug fixes**

- Fixed `EuiToolTip` rare flicker when the cursor moved between inner children of the trigger ([#9749](https://github.com/elastic/eui/pull/9749))

**Breaking changes**

- Removed `EuiCollapsibleNavBeta` and all related beta navigation components (`EuiCollapsibleNavItem`, `EuiCollapsibleNavButton`, `KibanaCollapsibleNavSolution`, etc.). ([#9813](https://github.com/elastic/eui/pull/9813))
- Hover behavior for nested `EuiToolTip` triggers has changed - parent tooltips will not open when the pointer is over a child tooltip trigger (only the innermost tooltip is shown) ([#9749](https://github.com/elastic/eui/pull/9749))

## [`v117.1.0`](https://github.com/elastic/eui/releases/v117.1.0)

- Updated the outer border width on `EuiFlyout` to `1px` ([#9803](https://github.com/elastic/eui/pull/9803))
- Removed the `translateY` transform on clickable `EuiPanel`s ([#9702](https://github.com/elastic/eui/pull/9702))
- Updated the hover shadow size on clickable `EuiPanel`s from `l` to `m` to align with the shadow guidelines ([#9702](https://github.com/elastic/eui/pull/9702))

**Bug fixes**

- Fixed `renderHook` test utility requiring `@testing-library/react-hooks` in consumer environments running React 18+ ([#9805](https://github.com/elastic/eui/pull/9805))
- Fixed `EuiSearchBar` in-memory filtering keeping items that a negated multi-value clause such as `-field:(a or b)` should exclude ([#9783](https://github.com/elastic/eui/pull/9783))

**Dependency updates**

- Updated `@elastic/prismjs-esql` to v4.13.0 ([#9814](https://github.com/elastic/eui/pull/9814))

## [`v117.0.0`](https://github.com/elastic/eui/releases/v117.0.0)

- Added `EuiIllustration` for rendering SVG illustrations (e.g. from `@elastic/eui-illustrations`) that respond to the active EUI color mode ([#9779](https://github.com/elastic/eui/pull/9779))
- Added `compressed` prop to `EuiSearchBar` to enable compact display mode for the search box and filter buttons ([#9743](https://github.com/elastic/eui/pull/9743))
- Added `addToChat` glyph to `EuiIcon` ([#9768](https://github.com/elastic/eui/pull/9768))
- Updated `EuiCallOut`: ([#9642](https://github.com/elastic/eui/pull/9642))
    - Updated component styles
    - Added `text` prop on `EuiCallOut` which renders the main, inline callout description text - use this instead of `children` where possible
    - Added `actionProps` prop on `EuiCallOut` which renders primary and secondary action buttons
- Added `showErrorTooltip` (defaulting to `true`) to `EuiSearchBar` to allow consumers to opt-out of the built-in parse-error tooltip ([#9773](https://github.com/elastic/eui/pull/9773))

**Bug fixes**

- Fixed `EuiToast` cutting off absolute positioned content by removing `overflow: hidden`. ([#9791](https://github.com/elastic/eui/pull/9791))
- Fixed `EuiFlyout` container-scoped flyouts shrinking below usable widths for named sizes `s` and `m` by applying minimum width floors derived from theme breakpoints ([#9787](https://github.com/elastic/eui/pull/9787))
- Fixed `EuiSelectable` with group labels rendering options with stale heights ([#9770](https://github.com/elastic/eui/pull/9770))

**Breaking changes**

- Removed the `accent` variant for `color` on `EuiCallOut` ([#9642](https://github.com/elastic/eui/pull/9642))

## [`v116.5.0`](https://github.com/elastic/eui/releases/v116.5.0)

- Added `logoVectorDB` icon glyph ([#9758](https://github.com/elastic/eui/pull/9758))
- Updated logo glyphs to use pure white in dark mode ([#9758](https://github.com/elastic/eui/pull/9758))

## [`v116.4.0`](https://github.com/elastic/eui/releases/v116.4.0)

- Added `pagination` prop to `EuiFlyoutMenuProps` (`EuiFlyoutMenuPagination`) that renders Previous/Next navigation buttons and a position counter in the flyout menu bar. When provided, the back button is hidden — pagination and back button are mutually exclusive. ([#9726](https://github.com/elastic/eui/pull/9726))
- Added `setPagination(flyoutId, pagination)` to the flyout manager store (`getFlyoutManagerStore()`) and `setPaginationAction` action creator. Calling `setPagination` overrides any declarative `flyoutMenuProps.pagination` and re-renders the menu bar reactively across React roots — useful for imperatively opened flyouts that mount in a separate root and can't update props through normal React reconciliation. ([#9726](https://github.com/elastic/eui/pull/9726))
- Added `useFlyoutPagination(flyoutId)` selector hook that returns the manager-level pagination override for a flyout, if any. ([#9726](https://github.com/elastic/eui/pull/9726))
- Added a new optional `panelled` prop (boolean, defaults to `false`) to `EuiInMemoryTable` and `EuiBasicTable` that enables the panelled layout ([#9717](https://github.com/elastic/eui/pull/9717))
- Added `useEuiBasicTablePanelProps` utility hook that provides props and styles necessary to create custom table panels such as toolbars ([#9717](https://github.com/elastic/eui/pull/9717))
- Added an optional `meta` argument to `EuiFlyout`'s `onClose` callback (`onClose(event, { reason })`) describing why the flyout closed: `'close-button'`, `'escape'`, `'outside-click'`, and, for managed flyouts, `'navigation-back'` (Back button) or `'navigation-cascade'` (parent navigated away / main flyout closed) ([#9716](https://github.com/elastic/eui/pull/9716))
- Updated `EuiBanner` by removing the render condition for secondary actions ([#9713](https://github.com/elastic/eui/pull/9713))
- Updated `EuiBanner` to adjust spacing for content passed via the `children` prop ([#9700](https://github.com/elastic/eui/pull/9700))
- Updated `EuiToast` styles ([#9688](https://github.com/elastic/eui/pull/9688))
- Added `text` prop on `EuiToast` which renders the main text. Use this instead of `children` where possible. ([#9688](https://github.com/elastic/eui/pull/9688))
- Added `actionProps` prop on `EuiToast` which renders primary and secondary action buttons. ([#9688](https://github.com/elastic/eui/pull/9688))
- Added `animationMs` prop on `EuiToast`. If set it'll render a reverse loading bar. ([#9688](https://github.com/elastic/eui/pull/9688))
- Added `showNotificationBadge` prop on `EuiGlobalToastList` to optionally show a badge indicating the toast list length. ([#9688](https://github.com/elastic/eui/pull/9688))

## [`v116.3.1`](https://github.com/elastic/eui/releases/v116.3.1)

**Bug fixes**

- Fixed `EuiTableHeaderCell` and `EuiTableHeaderCellCheckbox` throwing an error in Jest test environments due to static mocking of `useGeneratedHtmlId` by generating a stable, unique key with `uuidv4` ([#9698](https://github.com/elastic/eui/pull/9698))
- Fixed an issue where the tooltip anchor wrapper in `EuiAvatar` did not have the same `border-radius` applied as the avatar itself. ([#9697](https://github.com/elastic/eui/pull/9697))

## [`v116.3.0`](https://github.com/elastic/eui/releases/v116.3.0)

- Added `EuiBanner` component ([#9673](https://github.com/elastic/eui/pull/9673))
- Replaced native browser `title` attributes with `EuiToolTip` across the following components for consistent tooltips: ([#9643](https://github.com/elastic/eui/pull/9643))
  - `EuiAvatar`
  - `EuiBasicTable`
  - `EuiBreadcrumbs`
  - `EuiComboBox`
  - `EuiDataGrid`
  - `EuiAutoRefresh`
  - `EuiSuperDatePicker`
  - `EuiFieldPassword`
  - `EuiMarkdownEditor`
  - `EuiPagination`
  - `EuiSearchBar`
  - `EuiSelectable`
  - `EuiTextTruncate`
- Extended `EuiToolTip`'s `display` prop to support `"flex"` ([#9643](https://github.com/elastic/eui/pull/9643))
- Added experimental support for sticky headers in `EuiTable`, `EuiBasicTable` and `EuiInMemoryTable` ([#9682](https://github.com/elastic/eui/pull/9682))

**Bug fixes**

- Fixed `direction="row"` not applying on `EuiSplitPanel.Outer` when `onClick` was set. ([#9693](https://github.com/elastic/eui/pull/9693))
- Fixed `EuiDatePicker` firing `onChange` with an out-of-bounds date when navigating to a month or year via the dropdowns while `minDate` or `maxDate` is set ([#9685](https://github.com/elastic/eui/pull/9685))
- Fixed a visual issue on `EuiPanel` where panels with `onClick` would render with a `height` difference of `1px`. ([#9694](https://github.com/elastic/eui/pull/9694))
- Fixed an issue in `EuiSelectable` and `EuiComboBox` where interactive content in group labels wasn't clickable due to overlapping content. ([#9678](https://github.com/elastic/eui/pull/9678))

## [`v116.2.0`](https://github.com/elastic/eui/releases/v116.2.0)

- Added experimental support for always-visible sticky horizontal scrollbars in `EuiTable`, `EuiBasicTable` and `EuiInMemoryTable` useful for dense tables that exceed the height of the viewport. This feature is currently opt-in and can be enabled by setting `stickyScrollbar: true`. ([#9674](https://github.com/elastic/eui/pull/9674))
- Added `significantEvents` glyph to `EuiIcon` ([#9665](https://github.com/elastic/eui/pull/9665))

**Bug fixes**

- Fixed `EuiDataGrid` incorrectly styling disabled `cellActions` icon buttons and making them look like they were not disabled ([#9672](https://github.com/elastic/eui/pull/9672))
- Fixed a visual misalignment on `EuiSelectableTemplateSitewide` list items when search terms are highlighted ([#9669](https://github.com/elastic/eui/pull/9669))

**Dependency updates**

- Updated `uuid` to v14.0.0 ([#9663](https://github.com/elastic/eui/pull/9663))

## [`v116.1.0`](https://github.com/elastic/eui/releases/v116.1.0)

- Updates the guard condition in `EuiContextMenuPanel`'s update lifecycle method to use input props instead of internal state to reduce unnecessary re-renders. ([#9656](https://github.com/elastic/eui/pull/9656))
- Replaced `EuiObserver` abstract base class with a `useObserver` hook ([#9511](https://github.com/elastic/eui/pull/9511))

**Bug fixes**

- Fixed `EuiCopy` not showing the `afterMessage` tooltip after a successful copy when the user had already hovered or focused the trigger before clicking ([#9650](https://github.com/elastic/eui/pull/9650))
- Fixed `EuiDataGrid` cell expansion popovers being hidden behind sibling or nested `EuiFlyout`s. The cell popover now derives its `z-index` from its anchor's stacking context (matching default `EuiPopover` behavior) instead of being pinned to `levels.header`. ([#9630](https://github.com/elastic/eui/pull/9630))

**Accessibility**

- Added a screen reader live region to `EuiCopy` so the copy confirmation is announced reliably, independent of the tooltip and focus location ([#9650](https://github.com/elastic/eui/pull/9650))

## [`v116.0.0`](https://github.com/elastic/eui/releases/v116.0.0)

- Updated `EuiSuperSelect` to not open the listbox if no `options` are passed. ([#9645](https://github.com/elastic/eui/pull/9645))
- Added `external` prop on `EuiContextMenuItem` to control rendering an icon for external links ([#9606](https://github.com/elastic/eui/pull/9606))
- Updated `EuiSuperSelectItem` to use `EuiListItemLayout` ([#9603](https://github.com/elastic/eui/pull/9603))
- Updated `EuiListGroupItem` to use `EuiListItemLayout` ([#9579](https://github.com/elastic/eui/pull/9579))
- Updated `EuiSelectableListItem` to use the shared `EuiListItemLayout` component to align layout and styles between list components ([#9532](https://github.com/elastic/eui/pull/9532))
- Updated `EuiSelectableTemplateSitewide` option text spacing from `4px` to `2px` ([#9532](https://github.com/elastic/eui/pull/9532))
- Added a padding on `EuiDataGrid`s column actions popover ([#9515](https://github.com/elastic/eui/pull/9515))
- Updated `EuiSelectableList` and `EuiSelectableListItem` styles ([#9411](https://github.com/elastic/eui/pull/9411))
- Updated `EuiSelectableListItem` to use `EuiCheckboxControl` for `singleSelection=false` ([#9411](https://github.com/elastic/eui/pull/9411))
- Updated `EuiSelectableList` to use `VariableSizeList` instead of `FixedSizeList` from `react-window` ([#9411](https://github.com/elastic/eui/pull/9411))
- Updated `EuiSelectableList` overflow scroll styles to use `animation-timeline` ([#9411](https://github.com/elastic/eui/pull/9411))
- Updated `EuiSelectableSearch`'s `compressed` default value to `true` ([#9411](https://github.com/elastic/eui/pull/9411))
- Updated `EuiContextMenuItem` to use `EuiListItemLayout` ([#9600](https://github.com/elastic/eui/pull/9600))
- Added `EuiContextMenuPanelTitle` component and changed the back button to be a standalone icon button instead of the entire title element ([#9600](https://github.com/elastic/eui/pull/9600))
- Added `height` prop on  `EuiContextMenu` and `EuiContextMenuPanel`. When set, the panel will be scrollable if overflown. ([#9600](https://github.com/elastic/eui/pull/9600))
- Added `EuiCheckboxControl` component which renders the presentational-only control element ([#9401](https://github.com/elastic/eui/pull/9401))
- Updated `EuiCheckbox` to use `EuiCheckboxControl` ([#9401](https://github.com/elastic/eui/pull/9401))
- Updated `EuiComboBox`'s listbox and list item styles by using `EuiListItemLayout` ([#9538](https://github.com/elastic/eui/pull/9538))
- Updated the rendered output element of `EuiComboBoxOptionsList`'s list items from `button` to `li` ([#9538](https://github.com/elastic/eui/pull/9538))
- Updated `EuiComboBox` to exclude disabled options from list navigation (aligning with native `<select>` behavior) ([#9538](https://github.com/elastic/eui/pull/9538))
- Updated `EuiComboBoxOptionsList` to use `VariableSizeList` instead of `FixedSizeList` from `react-window` ([#9538](https://github.com/elastic/eui/pull/9538))
- Added opt-in `onFocusBadge` prop on `EuiComboBox` and `EuiComboBoxOptionsList`. By default the "Enter" badge is not shown anymore. ([#9538](https://github.com/elastic/eui/pull/9538))
- Updated `EuiComboBoxOptionsList`'s list item `id` to use a stable array index to ensure `aria-activedescendant` isn't stale. ([#9538](https://github.com/elastic/eui/pull/9538))

**Bug fixes**

- Fixed `EuiComboBox` opening the popover on focus when `noSuggestions=true` ([#9515](https://github.com/elastic/eui/pull/9515))

**Deprecations**

- Deprecated `layoutAlign` prop on `EuiContextMenuItem` ([#9600](https://github.com/elastic/eui/pull/9600))

**Breaking changes**

- Removed `itemLayoutAlign` prop from `EuiSuperSelect` ([#9603](https://github.com/elastic/eui/pull/9603))
- Removed `hasDividers` prop on `EuiSuperSelectItem` ([#9603](https://github.com/elastic/eui/pull/9603))
- Removed support for `EuiContextMenuItemProps` on `EuiSuperSelectItem` (uses `EuiListItemLayoutProps` instead) ([#9603](https://github.com/elastic/eui/pull/9603))
- Removed `gutterSize` and `flush` props on `EuiListGroup` ([#9579](https://github.com/elastic/eui/pull/9579))
- Removed `size` prop on `EuiListGroup` and `EuiListGroupItem` ([#9579](https://github.com/elastic/eui/pull/9579))
- Removed component tokens: ([#9579](https://github.com/elastic/eui/pull/9579))
  - `components.listGroupItemBackgroundPrimaryActive`
  - `components.listGroupItemBackgroundSubduedActive`
  - `components.listGroupItemBackgroundHover`
  - `components.listGroupItemBackgroundPrimaryHover`
- Removed `paddingSize` prop from `EuiSelectableListItem` ([#9411](https://github.com/elastic/eui/pull/9411))
- Removed `size` prop from `EuiContextMenu`, `EuiContextMenuPanel` and `EuiContextMenuItem` (uses previous `s` size statically) ([#9600](https://github.com/elastic/eui/pull/9600))

**Accessibility**

- Improved the accessibility of `EuiSuperSelect` by fixing the value of `aria-activedescendant` to reflect the current navigated option instead of the selected one ([#9603](https://github.com/elastic/eui/pull/9603))
- Improved the accessibility of `EuiContextMenuPanel` and `EuiContextMenuItem` by adding roles `menu`/`menuitem` and `aria-haspopup` for nested panels. ([#9600](https://github.com/elastic/eui/pull/9600))

## [`v115.0.0`](https://github.com/elastic/eui/releases/v115.0.0)

- Updated `EuiToolTip` default font size from 14px to 12px ([#9627](https://github.com/elastic/eui/pull/9627))
- Updated `EuiToolTip` show animation to opacity-only with a 150ms grace period delay, preventing visual flickering when quickly hovering over multiple tooltip triggers ([#9626](https://github.com/elastic/eui/pull/9626))
- Updated `EuiToolTip` to respect input modality. Tooltip no longer persists on mouse-click focus or shows on programmatic focus return. ([#9624](https://github.com/elastic/eui/pull/9624))

**Bug fixes**

- Fixed `uiPlugins[].button` type to allow UI plugins to not have a toolbar button in `EuiMarkdownEditor` ([#9634](https://github.com/elastic/eui/pull/9634))
- Fixed `EuiToolTip` self-hiding when the mouse moves over child elements within the trigger ([#9626](https://github.com/elastic/eui/pull/9626))

**Breaking changes**

- Removed `delay` prop and `ToolTipDelay` type from `EuiToolTip` and `EuiIconTip` ([#9626](https://github.com/elastic/eui/pull/9626))
- Removed `waitForEuiToolTipVisible` and `waitForEuiToolTipHidden` RTL test helpers; tooltip show/hide is now synchronous so direct assertions can be used instead ([#9626](https://github.com/elastic/eui/pull/9626))

**Accessibility**

- Fixed invalid nested interactive elements in `EuiMarkdownEditor` by removing `role` from the drop zone wrapper. ([#9625](https://github.com/elastic/eui/pull/9625))

## [`v114.3.0`](https://github.com/elastic/eui/releases/v114.3.0)

- Updated `productDashboard` icon. ([#9607](https://github.com/elastic/eui/pull/9607))
- Updated `EuiStepsHorizontal` to prevent steps being clickable when `status="disabled"` ([#9574](https://github.com/elastic/eui/pull/9574))

**Bug fixes**

- Fixed broken SVG for `chartPie` icon. ([#9607](https://github.com/elastic/eui/pull/9607))
- Fixed a bug in `EuiDataGrid` that caused the scroll position to reset when using middle mouse button to scroll the container. ([#9613](https://github.com/elastic/eui/pull/9613))
- Fixed `EuiFlyout` to compare `pushMinBreakpoint` against the container's width, instead of the viewport width, when the `container` prop is provided. This ensures app-scoped flyouts switch between push and overlay modes based on the space actually available inside their container. ([#9592](https://github.com/elastic/eui/pull/9592))

**Accessibility**

- Fixed duplicate screen reader output for `EuiStepsHorizontal` ([#9574](https://github.com/elastic/eui/pull/9574))

## [`v114.2.0`](https://github.com/elastic/eui/releases/v114.2.0)

- Added `addToDashboard` icon ([#9590](https://github.com/elastic/eui/pull/9590))
- Added support for document-relative links in `EuiMarkdownFormat` and `EuiMarkdownEditor` via a new `allowDocumentRelative` option in `parsingConfig.linkValidator` ([#9554](https://github.com/elastic/eui/pull/9554))
- Added `useEuiWindowEvent` hook and refactored `EuiWindowEvent` to use it internally, preventing unnecessary listener re-registration when inline arrow functions are passed as handlers ([#9536](https://github.com/elastic/eui/pull/9536))

**Bug fixes**

- Fixed a missing checked border state on `EuiCheckableCard` ([#9589](https://github.com/elastic/eui/pull/9589))
- Fixed the visual alignment of right aligned icons in `EuiFormControlButton` when `value` is not passed ([#9588](https://github.com/elastic/eui/pull/9588))

**Accessibility**

- Fixed `EuiSelectable` screen reader repeatedly announcing total results count on every option navigation instead of only when the count changes ([#9555](https://github.com/elastic/eui/pull/9555))

## [`v114.1.0`](https://github.com/elastic/eui/releases/v114.1.0)

- Added an optional `tooltipProps` prop to `EuiMarkdownEditorHelpButton` ([#9546](https://github.com/elastic/eui/pull/9546))
- Added a warning when non-recommended units are used in `width`, `minWidth` or `maxWidth` props on `<EuiTableFooterCell>`, `<EuiTableHeaderCell>`, `<EuiTableHeaderCellCheckbox>` as well as the `columns` configuration on `<EuiBasicTable>` and `<EuiInMemoryTable>` ([#9540](https://github.com/elastic/eui/pull/9540))
- Added `transitionBottomIn` and `transitionBottomOut` icons to `EuiIcon` ([#9528](https://github.com/elastic/eui/pull/9528))

**Bug fixes**

- Fixed `EuiFlyoutManager` animation flickering when switching between flyout sessions by removing intermediate transition stages (backgrounding, returning, closing) and limiting opening animations to the initial flyout and first child only ([#9514](https://github.com/elastic/eui/pull/9514))
- Fixed rendering of `EuiTableHeaderMobile` when `responsiveBreakpoint=false` prop is set ([#9531](https://github.com/elastic/eui/pull/9531))

## [`v114.0.0`](https://github.com/elastic/eui/releases/v114.0.0)

- Fixed the clipping of `EuiFlyout` overlay mask to the container bounds when the `container` prop is provided, so the mask no longer covers the full viewport for app-scoped flyouts. ([#9512](https://github.com/elastic/eui/pull/9512))
- Updated `EuiFlyout` to support `pushAnimation` prop for `type="overlay"` ([#9428](https://github.com/elastic/eui/pull/9428))
- Added `hasAnimation` prop on `EuiFlyout` (replaces `pushAnimation`) ([#9428](https://github.com/elastic/eui/pull/9428))
- Added `hasAnimation` prop on `EuiOverlayMask` to conditionally add animation styles ([#9428](https://github.com/elastic/eui/pull/9428))
- Added `historyKey` prop (type `symbol`) to `EuiFlyout` and the flyout manager API to support scoped flyout history. ([#9413](https://github.com/elastic/eui/pull/9413))
    - Only flyouts sharing the same `Symbol` reference share Back button navigation and history entries; omitting `historyKey` gives each session its own isolated history group.
    - `ACTION_CLOSE_ALL` now closes only the current history group rather than all open flyouts.

**Bug fixes**

- Fixed `EuiTreeView` expanded nodes clipping content and causing sibling overlap when children exceed viewport height ([#9510](https://github.com/elastic/eui/pull/9510))
- Fixed `EuiDataGrid` scroll bouncing back to the focused element in certain cases ([#9453](https://github.com/elastic/eui/pull/9453))
- Fixed support for intraword underscores in `EuiMarkdownFormat` ([#9408](https://github.com/elastic/eui/pull/9408))

**Deprecations**

- Deprecated `pushAnimation` prop on `EuiFlyout`. Use `hasAnimation` instead. ([#9428](https://github.com/elastic/eui/pull/9428))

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
- The positional signature of `FlyoutManagerApi.addFlyout` and the flyout store's `addFlyout` now includes `historyKey` before the `iconType`/`minWidth` arguments. Call sites that pass arguments positionally must be updated (or switched to named parameters) to account for this new parameter ordering. ([#9413](https://github.com/elastic/eui/pull/9413))

**Accessibility**

- Fixed `aria-label` not being applied to `EuiColorPicker`'s input element ([#9436](https://github.com/elastic/eui/pull/9436))

## [`v113.3.0`](https://github.com/elastic/eui/releases/v113.3.0)

- Added `color` prop to `EuiContextMenuItem`, accepting all standard button color values ([#9448](https://github.com/elastic/eui/pull/9448))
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
- Added `flyoutMenuDisplayMode` prop to `EuiFlyout` to control when the flyout menu renders. Defaults to `'auto'`, which hides the menu bar when it only contains a close button. ([#9426](https://github.com/elastic/eui/pull/9426))
- Added `iconType` support to `EuiFlyoutManager` sessions, allowing icons to be displayed in the flyout history popover ([#9412](https://github.com/elastic/eui/pull/9412))
- Child flyout history in the Flyout Manager: sessions now track a stack of child flyouts (`childHistory`) so you can open multiple child flyouts in sequence and navigate back through them ([#9409](https://github.com/elastic/eui/pull/9409))
- Optional `level` argument to `goToFlyout(flyoutId, level?)` — when `level` is `'child'`, navigates to a child in the current session's history (e.g. from the history popover); when `'main'` or omitted, navigates by main session as before ([#9409](https://github.com/elastic/eui/pull/9409))
- `FlyoutSession` now includes `childTitle`, `childIconType`, and `childHistory` so the history popover can show child flyout titles and icons and support jumping back to a previous child ([#9409](https://github.com/elastic/eui/pull/9409))
- Back button now pops child history first (returning to the previous child flyout), then pops the current session when no child history remains ([#9409](https://github.com/elastic/eui/pull/9409))
- Added `files` prop to `EuiFilePicker` to maintain visual state when re-mounting ([#9362](https://github.com/elastic/eui/pull/9362))

**Bug fixes**

- Fixed `DefaultItemAction.color` being ignored in the collapsed overflow menu (`...` popover) of `EuiBasicTable` — it now renders with the correct color, matching the expanded inline action view ([#9448](https://github.com/elastic/eui/pull/9448))
- Fixed `EuiSuperDatePicker`'s time window adding a `1ms` drift for relative date times ([#9434](https://github.com/elastic/eui/pull/9434))
- Fixed cascade close when child flyouts are rendered as siblings of the main (not nested): closing the main now correctly invokes each child's `onClose` so consumer state and DOM stay in sync and children do not remain visible as orphaned flyouts ([#9409](https://github.com/elastic/eui/pull/9409))

**Deprecations**

- Deprecated `hideTitle` prop in `EuiFlyoutMenuProps`. The menu title is now hidden by default for all flyouts. Use `EuiFlyoutHeader` for visible titles instead. ([#9502](https://github.com/elastic/eui/pull/9502))

## [`v113.2.1`](https://github.com/elastic/eui/releases/v113.2.1)

**Bug fixes**

- Fixed `mobileOptions.width` and `mobileOptions.maxWidth` props support in the EuiTableRowCell component ([#9442](https://github.com/elastic/eui/pull/9442))

## [`v113.2.0`](https://github.com/elastic/eui/releases/v113.2.0)

- Added an optional `sticky` option to `EuiBasicTable` and `EuiInMemoryTable` actions columns. This option is currently in beta. ([#9430](https://github.com/elastic/eui/pull/9430))
- Added `minWidth` and `maxWidth` options to `EuiBasicTable` and `EuiInMemoryTable` columns configuration object ([#9422](https://github.com/elastic/eui/pull/9422))
- Added `minWidth` and `maxWidth` props to `EuiTableFooterCell`, `EuiTableHeaderCell`, `EuiTableHeaderCellCheckbox` and `EuiTableRowCell` ([#9422](https://github.com/elastic/eui/pull/9422))
- Updated the gap between action buttons in `EuiTable`, `EuiBasicTable` and `EuiInMemoryTable` to `4px` ([#9423](https://github.com/elastic/eui/pull/9423))
- Updated `EuiBadge` hover styles to match `EuiButton` styles ([#9418](https://github.com/elastic/eui/pull/9418))
- Added `container` prop to `EuiFlyout` for positioning flyouts relative to a container element instead of the viewport, enabling app-scoped flyouts that stay within the container bounds using `position: fixed` and container-derived inline styles ([#9377](https://github.com/elastic/eui/pull/9377)) ([#9377](https://github.com/elastic/eui/pull/9377))
- Added `container` to `EuiFlyout` component defaults configuration in `EuiProvider` ([#9377](https://github.com/elastic/eui/pull/9377)) ([#9377](https://github.com/elastic/eui/pull/9377))
- Added a new optional `scrollableInline` (boolean) prop to EuiTable, EuiBasicTable and EuiInMemoryTable that enables horizontal scrolling on overflow ([#9416](https://github.com/elastic/eui/pull/9416))

**Bug fixes**

- Fixed resizable flyouts to output percentage-based widths relative to the container or viewport, preventing size drift on resize ([#9377](https://github.com/elastic/eui/pull/9377)) ([#9377](https://github.com/elastic/eui/pull/9377))
- Fixed resizable flyout clamping to account for sibling flyout widths in side-by-side layout mode ([#9377](https://github.com/elastic/eui/pull/9377)) ([#9377](https://github.com/elastic/eui/pull/9377))
- Fixed fill-size flyouts incorrectly triggering stacked layout due to combined-width hysteresis deadlock ([#9377](https://github.com/elastic/eui/pull/9377)) ([#9377](https://github.com/elastic/eui/pull/9377))

**Deprecations**

- Deprecated `maskProps` on `EuiFlyout`. Use the `container` prop to scope flyouts to an application area; when `container` is provided, `maskProps` is ignored. For global (viewport-relative) flyouts, use `container={null}` ([#9377](https://github.com/elastic/eui/pull/9377)) ([#9377](https://github.com/elastic/eui/pull/9377))
- Deprecated `includeFixedHeadersInFocusTrap` on `EuiFlyout`. When using the `container` prop, use `includeSelectorInFocusTrap` to include specific elements (e.g. app headers) in the focus trap instead ([#9377](https://github.com/elastic/eui/pull/9377)) ([#9377](https://github.com/elastic/eui/pull/9377))

**Accessibility**

- Improved the accessibility experience of managed flyouts by allowing keyboard navigation between child and parent flyouts. ([#9397](https://github.com/elastic/eui/pull/9397))

## [`v113.1.0`](https://github.com/elastic/eui/releases/v113.1.0)

- Added `data-test-subj` attributes to `EuiFlyoutMenu` elements: back button, history dropdown, and history items. ([#9400](https://github.com/elastic/eui/pull/9400))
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

**Accessibility**

- Adds `aria-expanded` and `aria-controls` to the `EuiPopover` trigger button to improve screen reader context ([#9381](https://github.com/elastic/eui/pull/9381))

## [`v113.0.0`](https://github.com/elastic/eui/releases/v113.0.0)

- Updated `EuiFlyout` manager to close all flyouts when a parent flyout is closed. ([#9378](https://github.com/elastic/eui/pull/9378))
- Added `textInk` and `textGhost` color tokens for text and icon colors that should always remain dark or light regardless of color mode. ([#9379](https://github.com/elastic/eui/pull/9379))
- Added `EuiFormAppend` and `EuiFormPrepend` components ([#9014](https://github.com/elastic/eui/pull/9014))
- Added support for `type="span"` on `EuiFormLabel` for visual-only form labels ([#9014](https://github.com/elastic/eui/pull/9014))
- Updated `EuiFormLabel` to render a `span` if no `htmlFor` is passed ([#9014](https://github.com/elastic/eui/pull/9014))
- Updated `EuiFormControlLayout` to use `EuiFormAppend` and `EuiFormPrepend` ([#9014](https://github.com/elastic/eui/pull/9014))
- Updated `EuiAutoRefresh` and `EuiColorPicker` to use `EuiFormPrepend` ([#9014](https://github.com/elastic/eui/pull/9014))
- Updated `EuiFormAppend`/`EuiFormPrepend` styling ([#9305](https://github.com/elastic/eui/pull/9305))
- Updated `EuiFormAppend`/`EuiFormPrepend` to inherit `isDisabled` state from `EuiFormControlLayout` ([#9305](https://github.com/elastic/eui/pull/9305))
- Updated `EuiFormControlLayout` hover, disabled and readonly styling ([#9305](https://github.com/elastic/eui/pull/9305))
- Updated `EuiFormControlButton` to inherit `isDisabled`, `readOnly` and `isInvalid` states from `EuiFormControlLayout` ([#9305](https://github.com/elastic/eui/pull/9305))
- Added `iconSide` prop on `EuiDatePickerRange` ([#9305](https://github.com/elastic/eui/pull/9305))
- Updated `EuiSuperDatePicker` valid state styling ([#9305](https://github.com/elastic/eui/pull/9305))
- Removed background color transition on `EuiButtonEmpty` (other button variants don't have a transition anymore either) ([#9305](https://github.com/elastic/eui/pull/9305))
- Added `isLoading` prop on `EuiFormControlButton` ([#9328](https://github.com/elastic/eui/pull/9328))
- Updated paddings for `EuiButton`, `EuiButtonEmpty`, `EuiFilterButton` ([#8948](https://github.com/elastic/eui/pull/8948))
- Updated paddings for `append`/`prepend` on `EuiFormControlLayout` ([#8948](https://github.com/elastic/eui/pull/8948))
- Added optional `scrollContainerRef` prop to `EuiFlyoutBody` for accessing the flyout's internal scroll container. ([#9373](https://github.com/elastic/eui/pull/9373))

**Bug fixes**

- Updated `EuiColorPicker` to ensure `id` is correctly passed onto the internal `EuiFormControlLayout` ([#9014](https://github.com/elastic/eui/pull/9014))

**Breaking changes**

- Removed `ink` and `ghost` theme tokens. Use `textInk` / `textGhost` for text and icon colors or `plainDark` /`plainLight` for non-text use cases. ([#9379](https://github.com/elastic/eui/pull/9379))
- Updated `EuiQuickSelectPopover` in `EuiSuperDatePicker` to use `EuiFormPrepend`. This results in more restricted `buttonProps` as they reflect `EuiFormPrepend` instead of generic `EuiButtonEmpty` props. ([#9014](https://github.com/elastic/eui/pull/9014))
- Removed `components.superDatePickerBackgroundSuccees` token ([#9305](https://github.com/elastic/eui/pull/9305))

## [`v112.3.0`](https://github.com/elastic/eui/releases/v112.3.0)

- Added new `server` icon. ([#9355](https://github.com/elastic/eui/pull/9355))
- Added `className` support to `EuiMarkdownEditor`'s `toolbarProps` for custom toolbar styling ([#9349](https://github.com/elastic/eui/pull/9349))
- Updated `EuiFilePicker` to use the `upload` icon to better indicate uploads. ([#9351](https://github.com/elastic/eui/pull/9351))
- Exported the flyout system store singleton and added an event observer for emitting close session events ([#9347](https://github.com/elastic/eui/pull/9347))
- Updated `EuiIcon` to use standard dynamic imports for icon assets, enabling native support for modern bundlers (Rollup, Parcel) and improving initial load performance ([#9342](https://github.com/elastic/eui/pull/9342))

**Bug fixes**

- Fixed a potential crash in the flyout system: due to asynchronous state updates and React's batching behavior, it was possible to experience a crash when closing a managed flyout. ([#9356](https://github.com/elastic/eui/pull/9356))

## [`v112.2.0`](https://github.com/elastic/eui/releases/v112.2.0)

- Updated `documents` `timelineWithArrow` `indexOpen` `indexClose` `indexEdit` `indexRuntime` `indexSettings` `folderOpen` `folderClose` `kubernetesPod` `pagesSelect` `section` `workflow` glyph icons ([#9339](https://github.com/elastic/eui/pull/9339))

**Accessibility**

- Fixed `EuiBasicTable` and `EuiInMemoryTable` empty table announcements to include the expected `noItemsMessage` content ([#9341](https://github.com/elastic/eui/pull/9341))

## [`v112.1.0`](https://github.com/elastic/eui/releases/v112.1.0)

- Updated `timeline` icon glyph ([#9331](https://github.com/elastic/eui/pull/9331))
- Updated `EuiContextMenu` panels to allow passing `data-test-subj`, `aria-label`, `className` and `css` props ([#9323](https://github.com/elastic/eui/pull/9323))
- Added "zoom in" functionality to time window buttons in `EuiSuperDatePicker` ([#9325](https://github.com/elastic/eui/pull/9325))
- Added `displayName` to `EuiButton`, `EuiButtonEmpty`, `EuiDescriptionList` and its sub-components, `EuiEmptyPrompt`, `EuiFlexGrid`, `EuiFlexItem`, `EuiIcon`, `EuiImage`, `EuiLoadingLogo`, `EuiPageSection`, `EuiPageSidebar`, `EuiPageTemplate` and its sub-components and `EuiPanel` ([#9324](https://github.com/elastic/eui/pull/9324))
- Added `fill` prop (defaults to `false`) to `EuiBadge` component that controls whether the badge should use filled or non-filled (less intense) colors. By default, badges will now render as the non-filled variant. ([#9306](https://github.com/elastic/eui/pull/9306))
- Updated EuiBadge design to have rounded corners and improved paddings ([#9302](https://github.com/elastic/eui/pull/9302))

**Bug fixes**

- Fixed non-virtualized `EuiSelectable` throwing SyntaxError when selecting an option ([#9326](https://github.com/elastic/eui/pull/9326))
- Fixed an issue where `push` flyouts in a stacked layout calculated the content offset based on the hidden main flyout's width instead of the visible child flyout's width ([#9322](https://github.com/elastic/eui/pull/9322))

## [`v112.0.0`](https://github.com/elastic/eui/releases/v112.0.0)

- Added `productDiscover` icon ([#9311](https://github.com/elastic/eui/pull/9311))
- Updated `chartGauge` icon glyph ([#9311](https://github.com/elastic/eui/pull/9311))
- Updated icon glyphs `endpoint` `eraser` `errorFill` `error` `eyeSlash` `faceHappy` `faceNeutral` `faceSad` `folder` `fullScreenExit` `fullScreen` `gradient` `grid` `heart` `home` `if` `image` `infinity` `inputOutput` `key` `keyboard` `lineBreakSlash` `lineBreak` `lineDash` `lineDot` `lineSolid` `logOut` `magnifyMinus` `magnifyPlus` `magnify` `mail` `map` `mapping` `menuLeft` `menuRight` `menu` `merge` `minusCircle` `minusSquare` `minus` `money` `moon` `move` `nested` `number` `package` `paintBucket` `palette` `paperClip` `partial` `pattern` `pause` `pencil` `percent` `pinFill` `pin` `pivot` `plusCircle` `plusSquare` `plus` `popper` `presentation` `processor` `productStreamsWired` `queryField` `queryOperand` `querySelector` `queryValue` `query` `question` `quote` `radar` `readOnly` `redo` `reporter` `return` `rocket` `scissors` `send` `shard` `share` `snowflake` `sortAscending` `sortDescending` `starFill` `star` `stop` `sun` `tableInfo` `tableTime` `textAlignCenter` `textAlignLeft` `textAlignRight` `textBold` `textHeading` `textItalic` `textStrike` `textUnderline` `thermometer` `thumbDown` `thumbUp` `timeline` `transitionLeftIn` `transitionLeftOut` `transitionTopIn` `transitionTopOut` `undo` `vectorSquare` `vectorTriangle` `videoPlayer` `warningFill` `waypoint` `wifiSlash` `wifi` ([#9303](https://github.com/elastic/eui/pull/9303))
 ([#9303](https://github.com/elastic/eui/pull/9303))
- Added icons - `archive` `unarchive` `axisX` `axisYLeft` `axisYRight` `bulb` `cloud` `hourglass` `megaphone` `workflow` ([#9303](https://github.com/elastic/eui/pull/9303))
- Added `headerVisibility` prop on `EuiDataGrid` to support rendering the datagrid header element optionally ([#9281](https://github.com/elastic/eui/pull/9281))
- Updated 244 icon definitions to a more consistent naming convention. All 100 renamed icons include a backward-compatible alias in the icon map to support legacy references. ([#9279](https://github.com/elastic/eui/pull/9279))
- Added icons `briefcase`, `productCloudInfra`, `productDashboard`, `productML` ([#9301](https://github.com/elastic/eui/pull/9301))
- Updated glyphs `bullseye`, `bolt` ([#9301](https://github.com/elastic/eui/pull/9301))
- Added `dismissButtonProps` prop to `EuiCallOut` ([#9285](https://github.com/elastic/eui/pull/9285))

**Bug fixes**

- Fixed `EuiFlyout` to properly forward refs when `session` prop is used. ([#9318](https://github.com/elastic/eui/pull/9318))
- Fixed `EuiDataGrid` cells scrolling into view while trying to select text ([#9276](https://github.com/elastic/eui/pull/9276))

**Breaking changes**

- Removed `euiPaletteForLightBackground` and `euiPaletteForDarkBackground` deprecated palette functions. Use `euiTheme.colors.vis.euiColorVisText{NUMBER}` tokens instead. ([#9296](https://github.com/elastic/eui/pull/9296))

**Accessibility**

- Improved the accessibility of `EuiDataGrid`s column selector drag handle buttons by ensuring distinctive labels ([#9282](https://github.com/elastic/eui/pull/9282))

## [`v111.1.0`](https://github.com/elastic/eui/releases/v111.1.0)

- Added `dashedCircle` icon ([#9278](https://github.com/elastic/eui/pull/9278))
- Added `crossProjectSearch` icon ([#9275](https://github.com/elastic/eui/pull/9275))
- Added component token `components.tourStepIndicatorInactiveColor` and `components.tourStepIndicatorActiveColor` ([#9271](https://github.com/elastic/eui/pull/9271))
- Remapped `EuiBeacon` component `success` variant to use `success` color token instead of `accentSecondary` ([#9271](https://github.com/elastic/eui/pull/9271))
- Added `EuiSplitButton` and its respective sub-components `EuiSplitButton.ActionPrimary` and `EuiSplitButton.ActionSecondary` ([#9269](https://github.com/elastic/eui/pull/9269))
- Added `productRobot` icon ([#9259](https://github.com/elastic/eui/pull/9259))
- Added beta `euiContainer()`, `euiContainerCSS()`, and `euiContainerQuery()` Emotion utilities to help work with CSS Container Queries ([#9264](https://github.com/elastic/eui/pull/9264))
- Added `useEuiContainerQuery` hook to observe container query changes in JavaScript ([#9251](https://github.com/elastic/eui/pull/9251))
- Updated EuiFlexGroup's `gutterSize` from `l` to `m` ([#9132](https://github.com/elastic/eui/pull/9132))
- Updated EuiSpacer's `size` from `l` to `m` ([#9132](https://github.com/elastic/eui/pull/9132))
- Updated EuiHorizontalRule's `margin` from `l` to `m` ([#9132](https://github.com/elastic/eui/pull/9132))
- Updated EuiPageHeader's tab `size` from `l` to `m` ([#9132](https://github.com/elastic/eui/pull/9132))
- Updated EuiEmptyPrompt's spacer `size` between title and text from `m` to `s` ([#9132](https://github.com/elastic/eui/pull/9132))
- Updated EuiSearchBar's `gutterSize` from `m` to `s` ([#9132](https://github.com/elastic/eui/pull/9132))

**Bug fixes**

- Fixed flyout overlay masks not being visible for `EuiDataGrid`'s fullscreen mode by reducing the `z-index` of the fullscreen mode overlay ([#9267](https://github.com/elastic/eui/pull/9267))

**Accessibility**

- Added information about the empty state of `EuiBasicTable` in the table caption ([#9265](https://github.com/elastic/eui/pull/9265))
- Improved `EuiBasicTable` accessibility by ensuring  a fallback `tableCaption` is applied if none is provided ([#9254](https://github.com/elastic/eui/pull/9254))

