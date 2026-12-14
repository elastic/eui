---
title: Data grid
description: 'Display large tabular data with schemas, sorting, column controls and cell actions.'
docs_path: data-grid
---

# Data grid

`EuiDataGrid` shows large amounts of tabular data. Prefer it over an EUI table when there are many columns, the data is fairly uniform, and schemas and sorting matter for comparison. It resembles spreadsheet software, but it is stronger at rendering content than at creating it.

<!-- eui-story id="tabular-content-euidatagrid--basic" label="EuiDataGrid" height="190" width="1024" -->

## Usage

A few ideas shape every grid:

- Unlike tables, the grid forces truncation. Show more content and actions through cell popovers.
- Schemas set how each column renders and sorts. The grid ships with a few and detects them in memory mode, and you can add your own.
- The optional `inMemory` prop lets the grid manage schemas, sorting and pagination for you. The level you pick decides what your app still owns.
- Your app styles the grid with `gridStyle`. Users can adjust some of it through the toolbar.
- Control columns add repeated controls such as checkboxes or buttons.
- The toolbar lets users change the display and order of the data.

### Required props and columns

`columns`, `columnVisibility`, `rowCount`, `renderCellValue` and an accessible name (`aria-label` or `aria-labelledby`) are required.

`columnVisibility.visibleColumns` lists the ids of the columns that are initially visible, and their order. Users change both through the column selector, and the grid reports it through `setVisibleColumns`. Keep the visible columns in state so the grid stays in sync. Only the first column with a given `id` is used.

`onColumnResize` and `onFullScreenChange` report changes users make to column widths and to full screen.

### Cell content and rendering

`renderCellValue` renders every cell. The grid treats it as a React component, so it can use hooks and context. It receives `rowIndex`, `colIndex`, `columnId`, `schema`, `isExpandable`, `isExpanded`, `isDetails` and `setCellProps`.

`rowIndex` includes the pagination offset (the first row of page 2 with a page size of 10 is `10`). `colIndex` follows the visible columns, so it changes when users hide or reorder columns. Adjust both to fit your data.

`setCellProps` sets props on the cell wrapper, such as `className`, `style` or `isExpandable`. Call it inside a `useEffect`.

When users focus a cell and nothing is selected, `Ctrl/Cmd+C` copies the cell's visible text. A text selection is copied instead. Control columns are skipped. The copied value is the rendered text, not the raw data.

Define `renderCellValue` outside your component when you can, so the grid does not re-render when other state changes. Pass any data it needs through `cellContext`, an object the grid spreads into the props of `renderCellValue`. Keys cannot collide with the props the grid passes.

### Schemas

A schema is a data type that you give a column. It changes how the column and its popover render, and lets a column define its own sort comparator. Built-in schemas are `numeric`, `currency`, `datetime`, `boolean` and `json`.

Set `columns.schema` when you know the type of your data ahead of time. This is better than relying on auto-detection. With `inMemory` set, the grid detects the schema from the rendered values of columns that have none, so you must then provide and manage the sort order yourself for any level lower than `sorting`.

Every schema adds the class `euiDataGridRowCell--schemaName` to its cells and `euiDataGridHeaderCell--schemaName` to its header cell. Use them to style a column.

### Custom schemas

Pass custom schemas as an array of `EuiDataGridSchemaDetector` objects to `schemaDetectors`. Each one needs a `type`, a `detector` that scores a cell value from 0 to 1, an `icon`, and `sortTextAsc` and `sortTextDesc` labels. An optional `comparator` defines the in-memory sort, and `textTransform`, `color`, `isSortable` and `defaultSortDirection` adjust display and sorting. The last column below uses a custom schema.

<!-- eui-story id="tabular-content-euidatagrid--schemas" label="EuiDataGrid schemas" height="230" width="1024" -->

### Column configuration

By default, visible columns share the width equally and users can resize them. `initialWidth` sets the starting width in pixels, and `isResizable={false}` stops users resizing a column.

`display` renders custom header content and `displayAsText` is the plain-text name. The grid shows `displayAsText` in the column selector, the sort fields and as a `title` on the header. When you set `display`, also set `displayAsText` so the column keeps an accessible label. Use CSS to respect truncation in complex header content. `displayHeaderCellProps` passes props to the header cell.

`isSortable` and `defaultSortDirection` set sorting per column. A schema sets the same defaults for all its columns, and the column values win.

By default each header has a menu with actions to sort, move and hide the column. `columns.actions` customizes it. Set it to `false` to remove the menu. In an object, set `showHide`, `showMoveLeft`, `showMoveRight`, `showSortAsc` or `showSortDesc` to `false` to remove an action, or pass `EuiListGroupItemProps` to change its label or icon. Use `additional` to append your own actions.

`columnVisibility.canDragAndDropColumns` lets users reorder columns by dragging the header. The example below removes menus, disables resizing, adds and renames actions and turns on dragging.

<!-- eui-story id="tabular-content-euidatagrid--column-options" label="EuiDataGrid column options" height="200" width="1024" -->

### Sorting and pagination

Without `inMemory`, your app owns schemas, sorting and pagination. You pass `sorting` with the sorted `columns` and an `onSort` callback, and `pagination` with the `pageIndex` and the change callbacks. Omit `pagination` to turn it off. Omit `sorting` to turn it off too, and hide the sort control in the toolbar.

`pagination.pageSize` defaults to 10 and `pageSizeOptions` to `[10, 25, 50]`. Use `0` as a page size or option for a "Show all" choice, and an empty `pageSizeOptions` array to hide the rows-per-page control.

Without schemas, the grid applies JavaScript's default array sort. That sorts numbers badly and cannot sort React elements such as links. Schemas, or the in-memory sorting below, avoid this.

### In-memory levels

Set `inMemory` to move work from your app into the grid. Use the highest level that performance allows, ideally `sorting`. `inMemory` needs the `sorting` prop. Skip columns with `inMemory.skipColumns`.

- `undefined` (default): the grid does not detect schemas. Your app sorts and paginates.
- `enhancements`: no in-memory operations. The grid detects schemas from the content it has, which is the current page of data.
- `pagination`: schemas are detected, and the grid paginates. Pagination callbacks still fire on user actions. Your app still sorts the data.
- `sorting`: schemas are detected, and the grid paginates and sorts. `onSort` still fires and your app owns the sort state, but the grid sorts the data using the defined or detected schemas.

In-memory mode renders every cell off-screen and uses the rendered values to detect schemas and sort. The grid never sees your backing data, only what `renderCellValue` returns. The example below sorts and paginates in memory.

<!-- eui-story id="tabular-content-euidatagrid--in-memory-sorting" label="EuiDataGrid in-memory sorting" height="335" width="1024" -->

### Leading and trailing controls

Control columns hold cells that are not part of your data, such as selection checkboxes or action buttons. Pass `EuiDataGridControlColumn` objects to `leadingControlColumns` and `trailingControlColumns`. Users cannot resize, sort or move control columns. Each needs an `id` and a fixed `width`, and `headerCellRender` and `rowCellRender` render the header and the cells.

Like `renderCellValue`, `headerCellRender`, `rowCellRender` and `footerCellRender` are treated as React components. Use `headerCellProps` and `footerCellProps` to pass props to the cells.

<!-- eui-story id="tabular-content-euidatagrid--leading-controls" label="EuiDataGrid control columns" height="230" width="1024" -->

### Footer row

`renderFooterCellValue` adds a footer row, for example to show sums, averages, minimums or maximums. It works like `renderCellValue` and receives the same props. Control columns render empty footer cells unless you set `footerCellRender`. The footer row is sticky by default. Style it through `gridStyle.footer` and `gridStyle.stickyFooter`. The style example below has a footer.

Turn off expansion for footer cells that have no content with `setCellProps({ isExpandable: false })`.

### Cell actions

`columns.cellActions` adds actions to every cell of a column. Each action is a render function, treated as a React component. It receives `rowIndex`, `colIndex`, `columnId`, `isExpanded` and a `Component`. You must render `Component`, which is a button icon in the cell and a full button in the cell popover. In the cell you can only change its icon. In the popover you can change its size, color and text.

By default only the first 2 actions show beside the expand button. Extra actions show in the popover footer. `columns.visibleCellActions` changes that number. Raise it with caution, because more buttons crowd out the content.

To close the popover when an action runs, call `closeCellPopover` from the grid `ref`.

:::{warning} Cells with actions are always expandable
If `columns.cellActions` is set, `isExpandable` is always `true`. This lets keyboard and screen reader users reach all cell actions.
:::

<!-- eui-story id="tabular-content-euidatagrid--column-cell-actions" label="EuiDataGrid cell actions" height="300" width="1024" -->

### Cell expansion and popovers

Every cell has an expand button that opens a popover with the full content. This is how users read truncated content.

To render something different in the popover, check `isDetails` in `renderCellValue`. It is `true` when the grid renders the popover. This is the simplest way to change popover content by schema or column. The popover wraps content in `EuiText` and shows the cell actions in an `EuiPopoverFooter`. Columns with a `json` schema also format and indent the content in an `EuiCodeBlock`.

Disable the popover for a column with `columns.isExpandable={false}`. To disable it for single cells, set `isExpandable` with `setCellProps` in `renderCellValue`.

:::{warning} Don't turn off cell expansion when the width of the column is unknown
Set `isExpandable` to `false` only when you know the exact width and number of items in a cell. Control columns with row actions are a good example. Otherwise, several interactive elements in a truncated cell can hide focus.
:::

<!-- eui-story id="tabular-content-euidatagrid--cell-popover" label="EuiDataGrid cell popover" height="300" width="1024" -->

### Custom cell popovers

Use `renderCellPopover` to control the whole popover, for example to add your own wrapper or actions. It is treated as a React component and receives these props:

- `children`: the output of `renderCellValue`. Use it to wrap the default content.
- `cellContentsElement`: the cell's DOM node, to read raw text such as its `innerText`.
- `cellActions`: the default footer with the cell actions. Use it to keep the default actions with custom content.
- `DefaultCellPopover`: the default popover. Render it for columns or schemas you do not customize.
- `setCellPopoverProps`: customizes the popover. It accepts any `EuiPopover` prop except `button` and `closePopover`, which the grid controls. Call it in a `useEffect`.

It also receives `rowIndex`, `colIndex`, `columnId` and `schema`.

:::{important} Keep the cell actions in a custom popover
If you leave out the default `cellActions`, you must render your actions in the popover yourself. Actions that exist in the cell but not in the popover are inconsistent and confuse users.
:::

For a column whose popover shows other content, such as a non-JSON column that you want to show as JSON, pass `schema="json"` to `DefaultCellPopover` to force that format.

<!-- eui-story id="tabular-content-euidatagrid--custom-cell-popover" label="EuiDataGrid custom cell popover" height="300" width="1024" -->

### Focus and keyboard navigation

The grid manages focus based on the content of each cell. Tabbing into the grid for the first time focuses the header cell. Tabbing away and back restores the last focused cell. If that cell scrolled out of view, the first header cell takes focus.

- Clicking an interactive cell or its content focuses the cell.
- Arrow keys move between cells. `Home` and `End` go to the first and last cell of the row, and `Ctrl+Home` and `Ctrl+End` to the first and last cell of the page. `Page Up` and `Page Down` go to the previous and next page.
- In an expandable cell, `Enter` or `F2` toggles the popover and `Escape` closes it.
- In a non-expandable cell with interactive content, `Enter` or `F2` enters a focus trap so users can tab through the content, and `Escape` leaves it.
- A non-expandable cell without interactive content only takes focus.

### Toolbar

`toolbarVisibility` set to a boolean shows or hides the whole toolbar. As an object, it controls each part:

| Key | Default | Effect |
| --- | --- | --- |
| `showColumnSelector` | `true` | The column visibility and order control. Pass `{ allowHide, allowReorder }` to turn off hiding or reordering. |
| `showSortSelector` | `true` | The sort fields control. |
| `showDisplaySelector` | `true` | The density and row height control. Pass an object to configure it (see below). |
| `showKeyboardShortcuts` | `true` | The keyboard shortcuts popover. When `false`, the button is visually hidden but keyboard and screen reader users can still reach it. |
| `showFullScreenSelector` | `true` | The full screen toggle. When `false`, make sure the grid sits in a panel wide enough to show the other controls. |
| `additionalControls` | none | Your own controls. |

The display selector object takes `allowDensity`, `allowRowHeight` and `allowResetButton` (each `false` removes that part), `additionalDisplaySettings` to append content to the popover, and `customRender` to render the popover yourself from the default controls.

The keyboard shortcuts popover lists the arrow, `Home`, `End`, `Page Up`, `Page Down`, `Enter`, `Escape` and copy shortcuts.

A node passed to `additionalControls` goes on the left, after the column and sort controls. For more control, pass an object:

- `left.prepend` adds a node on the left, before the column and sort controls.
- `left.append` adds a node on the left, after them.
- `right` adds a node on the right, before the density and full screen controls.

Although any node works, use `EuiDataGridToolbarControl` on the left and `EuiButtonIcon` with `size="xs"` on the right.

<!-- eui-story id="tabular-content-euidatagrid--toolbar" label="EuiDataGrid toolbar" height="200" width="1024" -->

Use `renderCustomToolbar` only for a very custom layout, such as moving default buttons between sides, mixing custom controls between the default ones or changing the responsive behavior. It receives the default controls (`columnControl`, `columnSortingControl`, `displayControl`, `fullScreenControl`, `keyboardShortcutsControl`) and `hasRoomForGridControls`. Render custom controls with `EuiDataGridToolbarControl` for consistent visuals.

:::{warning} Keep consistency in mind when customizing the toolbar
If you use several grids in an app, users expect the same controls in each. Inconsistent controls can frustrate users.
:::

### Style and display

`gridStyle` sets the look of the grid.

| Option | Values | Default |
| --- | --- | --- |
| `border` | `all`, `horizontal`, `none` | `all` |
| `cellPadding` | `s`, `m`, `l` | `m` |
| `fontSize` | `s`, `m`, `l` | `m` |
| `stripes` | `true`, `false` | `false` |
| `rowHover` | `highlight`, `none` | `highlight` |
| `header` | `shade`, `underline` | `shade` |
| `footer` | `shade`, `overline`, `striped` | `overline` |
| `stickyFooter` | `true`, `false` | `true` |
| `rowClasses` | object of row index to class name | none |
| `onChange` | callback | none |

Use `header: 'underline'` when the toolbar is hidden. The `striped` footer shades by whether it is an even or odd row among the grid rows, so it needs `stripes: true`.

:::{tip} Memoize grid styles
Memoize `gridStyle` or define it outside the component to reduce grid re-renders.
:::

:::{note} Density selector and grid styles
With `toolbarVisibility.showDisplaySelector.allowDensity`, users can override the `cellPadding` and `fontSize` you set. The font size override only works with text that inherits the parent font size, or with elements that use units relative to the parent container.
:::

`rowClasses` maps a row index to a class name, to highlight rows or style them. Separate several classes with spaces. Update the object when state changes, for example to mark selected rows.

:::{tip} Styling utility classes
The `euiDataGridRow--marked` and `euiDataGridRow--selected` classes highlight rows. Add them to specific rows with `gridStyle.rowClasses`. Both also define hover styles when `rowHover` is `highlight`.
:::

`headerVisibility={false}` hides the header row.

<!-- eui-story id="tabular-content-euidatagrid--grid-style" label="EuiDataGrid style" height="280" width="1024" -->

### Row heights

`rowHeightsOptions` sets row heights. Rows are 34px tall by default.

- `defaultHeight` sets the height of every row. It takes a pixel value, `{ lineCount }` or `'auto'`, which fits the content.
- `rowHeights` overrides the height of single rows, keyed by row index. It takes the same values.
- `lineHeight` sets the line height for all cells, used to calculate row height. It takes any CSS `line-height` value.
- `scrollAnchorRow` (`'start'` or `'center'`) keeps the topmost or middle visible row stable if rows above it change height. It helps most with `'auto'` rows, which are measured as they render and can shift the rows after them.
- `onChange` reports changes users make in the toolbar, so you can store their preferences.
- `autoBelowLineCount` is a beta flag that makes `lineCount` a maximum. It has performance costs, so avoid it in heavy production use.

:::{warning} Rows have minimum height requirements
Rows cannot be shorter than 34px, so they can show a line of text. Smaller values are raised to 34px.
:::

Users can toggle the row height between single rows, a line count and `'auto'` in the display selector, which overrides your `defaultHeight`. If you set `lineHeight`, and cell content sets its own line height (for example in an `EuiText`), row heights are miscalculated. Make `lineHeight` match the real one.

:::{warning} Disabling the row height toolbar control
Individual row heights in `rowHeights` are overridden by the toolbar display controls. To stop users from changing them, set `toolbarVisibility.showDisplaySelector.allowRowHeight` to `false`.
:::

<!-- eui-story id="tabular-content-euidatagrid--row-heights" label="EuiDataGrid row heights" height="325" width="1024" -->

### Reacting to display changes

`gridStyle.onChange` and `rowHeightsOptions.onChange` report the settings users pick in the toolbar. Use them to adjust the content, for example to resize it when the density becomes compact, or to save the settings in local storage and restore them when the page loads.

### Container constraints and virtualization

Creating many DOM nodes is costly, and each cell uses a few wrapping elements. Constrain the grid's height or width to turn on cell virtualization, so only visible cells render. There are two ways:

- Pass `height` and `width` props, which the grid applies to its container.
- Let the DOM constrain it. If the grid cannot render at the size it needs because of screen space or its parent, it scrolls inside a container and only renders visible cells.

:::{warning} Never toggle the height between a value and `undefined`
The grid does not support its height switching to or from `undefined`. This works like React's rule against switching between controlled and uncontrolled inputs. If you must change it, remount the grid with a `key`.
:::

<!-- eui-story id="tabular-content-euidatagrid--container-height" label="EuiDataGrid height" height="350" width="1024" -->

When the grid sits in a container, such as a dashboard panel, it hides controls and uses a stricter flex layout. `minSizeForControls` is the minimum width at which the left toolbar controls show. It defaults to `479`. Below it, only the right icon buttons remain, unless the grid is in full screen.

Inside `EuiFlexGroup` and `EuiFlexItem`, the grid struggles to shrink. Add `min-width: 0` to the `EuiFlexItem` that holds the grid.

<!-- eui-story id="tabular-content-euidatagrid--container-constraints" label="EuiDataGrid container" height="350" width="1024" -->

`virtualizationOptions` passes options to the underlying react-window grid. It accepts `className`, `style`, `direction`, `estimatedRowHeight`, `estimatedColumnWidth`, `overscanRowCount`, `overscanColumnCount`, `initialScrollTop`, `initialScrollLeft`, `onItemsRendered`, `itemKey` and `outerElementType`. The grid reserves other options.

To read the scroll position of a virtualized grid, use `virtualizationOptions.onScroll`. Besides the react-window scroll data, it passes `scrollHeight`, `scrollWidth`, `clientHeight`, `clientWidth` and `isScrolledToBlockStart`, `isScrolledToBlockEnd`, `isScrolledToInlineStart` and `isScrolledToInlineEnd`.

### Imperative methods

For advanced cases, such as a grid that opens a modal or flyout, the `ref` exposes these methods:

- `setIsFullScreen(isFullScreen)` sets the full screen state.
- `setFocusedCell({ rowIndex, colIndex })` focuses a cell.
- `openCellPopover({ rowIndex, colIndex })` opens the popover of a cell.
- `closeCellPopover()` closes the open popover.
- `scrollTo({ scrollLeft, scrollTop })` scrolls to pixel offsets.
- `scrollToItem({ align, columnIndex, rowIndex })` scrolls to a row and column. `align` is `"auto"` by default.

`scrollTo` and `scrollToItem` come from [react-window's `VariableSizeGrid`](https://react-window.vercel.app/#/api/VariableSizeGrid).

:::{accessibility} Restore focus with `setFocusedCell`
If your grid opens a modal or flyout, using `setFocusedCell` is an accessibility requirement. Restore focus into the grid when the modal or flyout closes, so keyboard and screen reader users are not stranded.
:::

:::{note} Handling cell location
For `setFocusedCell` and `openCellPopover`, `colIndex` changes when users reorder or hide columns. Indices outside the row count or visible column count throw an error. In paginated or sorted grids, the grid finds the correct row for `rowIndex`.
:::

:::{note} react-window vs. EUI
Unlike EUI's ref methods, `rowIndex` in the react-window `scrollToItem` refers to the visible row. `scrollToItem({ rowIndex: 50 })` scrolls to the 51st visible row on the current page. `setFocusedCell({ rowIndex: 50 })` uses the 51st row in your data, which can differ when the grid is paginated or sorted.
:::

<!-- eui-story id="tabular-content-euidatagrid--ref-methods" label="EuiDataGrid ref methods" height="400" width="1024" -->

### Custom body

`renderCustomGridBody` replaces the grid body. Use it when the default virtualized rendering is not what you want, or when you need custom row layouts, such as a conditional row details cell. It is an escape hatch for very advanced cases.

It receives these props:

- `Cell`: the grid's cell component. Render it with a valid `colIndex` and `visibleRowIndex`. It accepts other cell props, such as `isExpandable` or `renderCellValue`.
- `visibleColumns`: the visible columns, so your body follows hiding and reordering.
- `visibleRowData`: `startRow`, `endRow` and `visibleRowCount`. Slice your data with `startRow` and `endRow` to follow pagination.
- `headerRow` and `footerRow`: render them yourself.
- `gridWidth`: the grid width, for layout.
- `setCustomGridBodyProps`: sets props on the wrapping `div` of the body. Call it in a `useEffect`.

:::{accessibility} Provide the grid semantics yourself
After you use a custom renderer, you must provide the grid's semantics and aria labels required by the [data grid spec](https://www.w3.org/WAI/ARIA/apg/patterns/grid). Keyboard focus and navigation must still work in an accessible way.
:::

<!-- eui-story id="tabular-content-euidatagrid--custom-body" label="EuiDataGrid custom body" height="230" width="1024" -->

## Guidelines

### Choose a grid or a table

Use a data grid for many columns of fairly uniform data where schemas and sorting help users compare. Otherwise use a [table](/docs/components/basic-table/).

### Provide schemas and in-memory levels

Pass `columns.schema` when you know your data types, instead of relying on detection. Use the highest `inMemory` level that performance allows.

### Handle truncation

The grid always truncates cells. Use popovers, through `isDetails` or `renderCellPopover`, to show full content and actions. Turn off expansion only for cells of known size.

### Accessibility

- Always give the grid an accessible name with `aria-label` or `aria-labelledby`.
- Give control columns a header that screen readers can read. Hide it visually with the `euiScreenReaderOnly` class when it needs no visible label.
- Give icon-only cell actions and control buttons an `aria-label`.
- Restore focus into the grid, with `setFocusedCell`, when a modal or flyout that it opened closes.
- A custom body must keep the grid semantics, aria labels and keyboard navigation.

## API

<!-- eui-api definitions="EuiDataGrid:datagrid/data_grid,EuiDataGridColumn:datagrid/data_grid_types.docgen,EuiDataGridColumnActions:datagrid/data_grid_types.docgen,EuiDataGridColumnCellActionProps:datagrid/data_grid_types.docgen,EuiDataGridColumnVisibility:datagrid/data_grid_types.docgen,EuiDataGridControlColumn:datagrid/data_grid_types.docgen,EuiDataGridSchemaDetector:datagrid/data_grid_types.docgen,EuiDataGridCellValueElementProps:datagrid/data_grid_types.docgen,EuiDataGridCellPopoverElementProps:datagrid/data_grid_types.docgen,EuiDataGridInMemory:datagrid/data_grid_types.docgen,EuiDataGridPaginationProps:datagrid/data_grid_types.docgen,EuiDataGridSorting:datagrid/data_grid_types.docgen,EuiDataGridToolBarVisibilityOptions:datagrid/data_grid_types.docgen,EuiDataGridToolBarAdditionalControlsOptions:datagrid/data_grid_types.docgen,EuiDataGridToolBarAdditionalControlsLeftOptions:datagrid/data_grid_types.docgen,EuiDataGridToolBarVisibilityColumnSelectorOptions:datagrid/data_grid_types.docgen,EuiDataGridToolBarVisibilityDisplaySelectorOptions:datagrid/data_grid_types.docgen,EuiDataGridDisplaySelectorCustomRenderProps:datagrid/data_grid_types.docgen,EuiDataGridCustomToolbarProps:datagrid/data_grid_types.docgen,EuiDataGridToolbarControl:datagrid/data_grid_types.docgen,EuiDataGridStyle:datagrid/data_grid_types.docgen,EuiDataGridRowHeightsOptions:datagrid/data_grid_types.docgen,EuiDataGridVirtualizationOptions:datagrid/data_grid_types.docgen,EuiDataGridRefProps:datagrid/data_grid_types.docgen,EuiDataGridCustomBodyProps:datagrid/data_grid_types.docgen" -->

## Related guidance

- [Tables](/docs/components/basic-table/)
