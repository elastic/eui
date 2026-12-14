# EUI Test Helpers

`@elastic/eui-test-helpers` provides helpers for interacting with EUI components reliably in
consumer tests — no more guessing at CSS selectors that only _seem_ right. Today it ships
**Playwright Component Objects** for [Scout]/[Playwright] consumers; [Cypress] and
[React Testing Library] helpers may follow.

> [!NOTE]
> This library is in early stages of development and is missing many useful utilities. Please contribute or
> [open a feature request](https://github.com/elastic/eui/issues/new?template=feature_request.md) if you notice
> anything missing!

This library provides utilities to EUI components that are non-trivial to write tests for. Please use the built-in
methods for testing simple, native-like components that are provided by your testing framework of choice.

## Installation

This library is versioned independently from `@elastic/eui`. Because the helpers target EUI's component DOM and `data-test-subj`s, pick a version compatible with the `@elastic/eui` version you're testing against.

```shell
yarn add --dev @elastic/eui-test-helpers
```

## Playwright Component Objects

For Playwright/Scout consumers, this package ships **Component Objects** —
semantic wrappers around a single Playwright `Locator` that encapsulate
user-like interactions for a specific EUI component.

```ts
import { EuiComboBoxObject } from '@elastic/eui-test-helpers';

const comboBox = new EuiComboBoxObject(page, 'dataViewSelector');
await comboBox.setSelectedOptions(['logs-*']);
expect(await comboBox.getSelectedOptions()).toEqual(['logs-*']);
```

Every Component Object constructor takes `(scope, testSubj)`:
- `scope` — a Playwright `Page` or `Locator` to search within
- `testSubj` — the `data-test-subj` value you set on the component's root element in your app

`@playwright/test` is declared as a `peerDependency` — consumers provide
their own version at runtime.

### Available Component Objects

| Component | Documentation |
|---|---|
| `EuiComboBoxObject` | [src/components/combo_box/README.md](src/components/combo_box/README.md) |
| `EuiDataGridObject` | [src/components/datagrid/README.md](src/components/datagrid/README.md) |
| `EuiSuperSelectObject` | [src/components/form/super_select/README.md](src/components/form/super_select/README.md) |
| `EuiGlobalToastListObject` | [src/components/toast/README.md](src/components/toast/README.md) |
| `EuiLinkObject` | [src/components/link/README.md](src/components/link/README.md) |
| `EuiSelectableObject` | [src/components/selectable/README.md](src/components/selectable/README.md) |
| `EuiSideNavObject` | [src/components/side_nav/README.md](src/components/side_nav/README.md) |
| `EuiDraggableObject` | [src/components/drag_and_drop/README.md](src/components/drag_and_drop/README.md) |
| `EuiFilterButtonObject` | [src/components/filter_button/README.md](src/components/filter_button/README.md) |
| `EuiFieldSearchObject` | [src/components/form/field_search/README.md](src/components/form/field_search/README.md) |
| `EuiSearchBarObject` | [src/components/search_bar/README.md](src/components/search_bar/README.md) |
| `EuiRangeObject` | [src/components/form/range/README.md](src/components/form/range/README.md) |
| `EuiCheckboxObject` | [src/components/form/checkbox/README.md](src/components/form/checkbox/README.md) |
| `EuiSwitchObject` | [src/components/form/switch/README.md](src/components/form/switch/README.md) |
| `EuiFieldTextObject` | [src/components/form/field_text/README.md](src/components/form/field_text/README.md) |
| `EuiTextAreaObject` | [src/components/form/text_area/README.md](src/components/form/text_area/README.md) |
| `EuiFieldNumberObject` | [src/components/form/field_number/README.md](src/components/form/field_number/README.md) |
| `EuiFieldPasswordObject` | [src/components/form/field_password/README.md](src/components/form/field_password/README.md) |
| `EuiRadioGroupObject` | [src/components/form/radio/README.md](src/components/form/radio/README.md) |
| `EuiFilePickerObject` | [src/components/form/file_picker/README.md](src/components/form/file_picker/README.md) |
| `EuiStepsObject` | [src/components/steps/README.md](src/components/steps/README.md) |
| `EuiFormRowObject` | [src/components/form/form_row/README.md](src/components/form/form_row/README.md) |
| `EuiSelectObject` | [src/components/form/select/README.md](src/components/form/select/README.md) |
| `EuiPopoverObject` | [src/components/popover/README.md](src/components/popover/README.md) |
| `EuiFlyoutObject` | [src/components/flyout/README.md](src/components/flyout/README.md) |
| `EuiAccordionObject` | [src/components/accordion/README.md](src/components/accordion/README.md) |
| `EuiContextMenuObject` | [src/components/context_menu/README.md](src/components/context_menu/README.md) |
| `EuiModalObject` | [src/components/modal/README.md](src/components/modal/README.md) |
| `EuiTableObject` | [src/components/table/README.md](src/components/table/README.md) |
| `EuiTabsObject` | [src/components/tabs/README.md](src/components/tabs/README.md) |
| `EuiMarkdownEditorObject` | [src/components/markdown_editor/README.md](src/components/markdown_editor/README.md) |
| `EuiPaginationObject` | [src/components/pagination/README.md](src/components/pagination/README.md) |
| `EuiBasicTableObject` | [src/components/basic_table/README.md](src/components/basic_table/README.md) |
| `EuiCallOutObject` | [src/components/call_out/README.md](src/components/call_out/README.md) |
| `EuiCardObject` | [src/components/card/README.md](src/components/card/README.md) |
| `EuiButtonObject` | [src/components/button/README.md](src/components/button/README.md) |
| `EuiButtonEmptyObject` | [src/components/button/button_empty/README.md](src/components/button/button_empty/README.md) |
| `EuiButtonGroupObject` | [src/components/button/button_group/README.md](src/components/button/button_group/README.md) |
| `EuiButtonIconObject` | [src/components/button/button_icon/README.md](src/components/button/button_icon/README.md) |
| `EuiEmptyPromptObject` | [src/components/empty_prompt/README.md](src/components/empty_prompt/README.md) |
| `EuiColorPickerObject` | [src/components/color_picker/README.md](src/components/color_picker/README.md) |
| `EuiTreeViewObject` | [src/components/tree_view/README.md](src/components/tree_view/README.md) |
| `EuiToolTipObject` | [src/components/tool_tip/README.md](src/components/tool_tip/README.md) |
| `EuiBadgeObject` | [src/components/badge/README.md](src/components/badge/README.md) |
| `EuiNotificationBadgeObject` | [src/components/badge/notification_badge/README.md](src/components/badge/notification_badge/README.md) |
| `EuiHealthObject` | [src/components/health/README.md](src/components/health/README.md) |
| `EuiStatObject` | [src/components/stat/README.md](src/components/stat/README.md) |
| `EuiDescriptionListObject` | [src/components/description_list/README.md](src/components/description_list/README.md) |
| `EuiInlineEditObject` | [src/components/inline_edit/README.md](src/components/inline_edit/README.md) |
| `EuiDatePickerObject` | [src/components/date_picker/README.md](src/components/date_picker/README.md) |
| `EuiSuperDatePickerObject` | [src/components/date_picker/super_date_picker/README.md](src/components/date_picker/super_date_picker/README.md) |

### Selectors

Each Component Object's stable selectors are exported under one `selectors`
object, keyed by component (`selectors.comboBox`, `selectors.dataGrid`, and so
on). `*_SELECTOR` values are CSS class selectors, `*_TEST_SUBJ` values are
`data-test-subj` names EUI sets itself.

```ts
import { selectors } from '@elastic/eui-test-helpers';

page.locator(selectors.basicTable.ROW_SELECTOR);
```

Prefer the Component Objects. The selectors exist for tooling, such as lint
rules that flag hand-written EUI selectors in consumer tests, and for the rare
scoping need an object does not cover yet.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for design principles, directory structure, and how to add new Component Objects.

[Playwright]: https://playwright.dev
[Cypress]: https://github.com/cypress-io/cypress
[React Testing Library]: https://github.com/testing-library/react-testing-library
[Scout]: https://github.com/elastic/kibana/tree/main/src/platform/packages/shared/kbn-scout
