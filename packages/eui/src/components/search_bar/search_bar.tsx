/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { ReactElement, useState } from 'react';

import { useEuiTheme, useGeneratedHtmlId } from '../../services';
import { isString } from '../../services/predicate';
import { EuiFlexGroup, EuiFlexItem } from '../flex';
import { EuiToolTip } from '../tool_tip';
import { EuiSearchBox } from './search_box';
import { EuiSearchBarFilters, SearchFilterConfig } from './search_filters';
import { Query } from './query';
import { CommonProps } from '../common';
import { EuiFieldSearchProps } from '../form/field_search';
import { EuiInputPopoverProps } from '../popover';

import {
  euiSearchBar__searchHolder,
  euiSearchBar__filtersHolder,
} from './search_bar.styles';
export { Query, AST as Ast } from './query';

export type QueryType = Query | string;

type Tools = ReactElement | ReactElement[];

interface ArgsWithQuery {
  query: Query;
  queryText: string;
  error: null;
}

/**
 * When `searchFormat` is 'text', `query` is null and the search is performed
 * on the `queryText` directly without EQL parsing
 */
interface ArgsWithPlainText {
  query: null;
  queryText: string;
  error: null;
}

interface ArgsWithError {
  query: null;
  queryText: string;
  error: Error;
}

export interface SchemaType {
  strict?: boolean;
  fields?: any;
  flags?: string[];
  // Controls which phrases will be parsed as field clauses
  recognizedFields?: string[];
}

export type EuiSearchBarOnChangeArgs =
  | ArgsWithQuery
  | ArgsWithPlainText
  | ArgsWithError;

type HintPopOverProps = Partial<
  Pick<
    EuiInputPopoverProps,
    | 'isOpen'
    | 'closePopover'
    | 'fullWidth'
    | 'disableFocusTrap'
    | 'panelClassName'
    | 'panelPaddingSize'
    | 'panelStyle'
    | 'panelProps'
    | 'popoverScreenReaderText'
    | 'repositionOnScroll'
    | 'zIndex'
    | 'data-test-subj'
  >
>;

export interface EuiSearchBarProps extends CommonProps {
  /**
   * Called when the query text or the parse error changes, with the parsed `query`, the `queryText` and an `error` (`null` when valid). Fires on submit, on each keystroke with `box.incremental`, and when a filter changes.
   */
  onChange?: (args: EuiSearchBarOnChangeArgs) => void | boolean;

  /**
   * The initial query the bar will hold when first mounted
   */
  defaultQuery?: QueryType;

  /**
   * If you wish to use the search bar as a controlled component, continuously pass the query via this prop.
   */
  query?: QueryType;

  /**
   * Configures the search box. Set `placeholder` to change the placeholder text in the box and `incremental` to support incremental (as you type) search.
   */
  box?: EuiFieldSearchProps & {
    // Boolean values are not meaningful to this EuiSearchBox, but are allowed so that other
    // components can use e.g. a true value to mean "auto-derive a schema". See EuiInMemoryTable.
    // Admittedly, this is a bit of a hack.
    schema?: SchemaType | boolean;
  };

  /**
   * An array of search filters. See {@link SearchFilterConfig}.
   */
  filters?: SearchFilterConfig[];

  /**
   * Tools which go to the left of the search bar.
   */
  toolsLeft?: Tools;

  /**
   * Tools which go to the right of the search bar.
   */
  toolsRight?: Tools;

  /**
   * Custom date formatter, an object with `parse` and `print` methods, used to read and write date values in the query. Defaults to the built-in formatter.
   */
  dateFormat?: object;

  /**
   * Renders `content` in a popover below the search box while it is focused. Use `popoverProps` to customize or control the popover.
   */
  hint?: {
    content: React.ReactNode;
    popoverProps?: HintPopOverProps;
  };

  /**
   * When `true`, creates a shorter height search bar and filters
   */
  compressed?: boolean;

  /**
   * Shows a built-in tooltip when an invalid query is typed.
   * If set to `false`, consumers should provide an alternative way to surface and announce parse errors.
   */
  showErrorTooltip?: boolean;
}

const parseQuery = (
  query: QueryType | undefined,
  props: EuiSearchBarProps
): Query => {
  let schema: SchemaType | undefined = undefined;
  if (props.box?.schema && typeof props.box?.schema === 'object') {
    schema = props.box.schema;
  }
  const dateFormat = props.dateFormat;
  const parseOptions = { schema, dateFormat };
  if (!query) {
    return Query.parse('', parseOptions);
  }
  return isString(query) ? Query.parse(query, parseOptions) : query;
};

interface State {
  query: Query;
  queryText: string;
  error: null | Error;
  isHintVisible: boolean;
}

type NotifyControllingParent = Pick<State, 'queryText' | 'error'> & {
  query: Query | null; // `state.query` is never null, but can be passed as `null` when an error is present
};

function renderTools(tools?: Tools) {
  if (!tools) {
    return undefined;
  }

  if (Array.isArray(tools)) {
    return tools.map((tool) => (
      <EuiFlexItem grow={false} key={tool.key == null ? undefined : tool.key}>
        {tool}
      </EuiFlexItem>
    ));
  }

  return <EuiFlexItem grow={false}>{tools}</EuiFlexItem>;
}

function notifyControllingParent(
  oldState: NotifyControllingParent,
  newState: NotifyControllingParent,
  onChange?: EuiSearchBarProps['onChange']
) {
  if (!onChange) {
    return;
  }
  const { query, queryText, error } = newState;

  const isQueryDifferent = oldState.queryText !== queryText;

  const oldError = oldState.error ? oldState.error.message : null;
  const newError = error ? error.message : null;
  const isErrorDifferent = oldError !== newError;

  if (isQueryDifferent || isErrorDifferent) {
    if (error == null) {
      onChange({ query: query!, queryText, error });
    } else {
      onChange({ query: null, queryText, error });
    }
  }
}

/**
 * A search box with optional filters and tools that parses the typed text into a structured query.
 *
 * @example
 * ```tsx
 * <EuiSearchBar
 *   box={{ placeholder: 'Search, for example: is:active owner:dewey' }}
 *   filters={[
 *     {
 *       type: 'is',
 *       field: 'active',
 *       name: 'Active',
 *       negatedName: 'Inactive',
 *     },
 *     {
 *       type: 'field_value_toggle',
 *       name: 'Mine',
 *       field: 'owner',
 *       value: 'dewey',
 *     },
 *   ]}
 *   onChange={() => {}}
 * />
 * ```
 * @see {@link https://eui.elastic.co/docs/components/search-bar/|EuiSearchBar documentation}
 * @see {@link https://eui.elastic.co/docs/components/search-bar.md|EuiSearchBar documentation as Markdown, for agents}
 */
export const EuiSearchBar = (props: EuiSearchBarProps) => {
  const {
    box: { schema, 'aria-describedby': boxAriaDescribedBy, ...box } = {
      schema: '',
    }, // strip `schema` out to prevent passing it to EuiSearchBox
    filters,
    toolsLeft,
    toolsRight,
    hint,
    compressed,
    showErrorTooltip = true,
  } = props;

  const theme = useEuiTheme();
  const hintId = useGeneratedHtmlId({ prefix: '__hint' });
  const [query, setQuery] = useState<Query>(() =>
    parseQuery(props.defaultQuery || props.query, props)
  );
  const [queryText, setQueryText] = useState<string>(query.text);
  const [error, setError] = useState<null | Error>(null);
  const [isHintVisibleState, setIsHintVisibleState] = useState<boolean>(false);
  const [prevPropsQuery, setPrevPropsQuery] = useState(props.query);

  if (props.query !== prevPropsQuery) {
    const nextQuery = props.query;
    const prevQuery = query;

    const shouldUpdate =
      (nextQuery || nextQuery === '') &&
      ((typeof nextQuery !== 'string' && nextQuery.text !== prevQuery.text) ||
        (typeof nextQuery === 'string' && nextQuery !== prevQuery.text));

    if (shouldUpdate) {
      setPrevPropsQuery(props.query);
      const parsedQuery = parseQuery(nextQuery, props);
      setQuery(parsedQuery);
      setQueryText(parsedQuery.text);
      setError(null);
    }
  }

  function onSearch(newQueryText: string) {
    const oldState: NotifyControllingParent = { query, queryText, error };

    try {
      const newQuery = parseQuery(newQueryText, props);

      notifyControllingParent(
        oldState,
        { query: newQuery, queryText: newQueryText, error: null },
        props.onChange
      );
      setQuery(newQuery);
      setQueryText(newQuery.text);
      setError(null);
    } catch (e) {
      const error: Error =
        e instanceof Error
          ? { name: e.name, message: e.message }
          : { name: 'Unexpected error', message: String(e) };
      notifyControllingParent(
        oldState,
        { query: null, queryText: newQueryText, error },
        props.onChange
      );
      setQueryText(newQueryText);
      setError(error);
    }
  }

  function onFiltersChange(newQuery: Query) {
    notifyControllingParent(
      { query, queryText, error },
      { query: newQuery, queryText: newQuery.text, error: null },
      props.onChange
    );
    setQuery(newQuery);
    setQueryText(newQuery.text);
    setError(null);
  }

  const isHintVisible = hint?.popoverProps?.isOpen ?? isHintVisibleState;
  const toolsLeftEl = renderTools(toolsLeft);
  const toolsRightEl = renderTools(toolsRight);

  const describedByIds = [
    boxAriaDescribedBy,
    isHintVisible ? hintId : undefined,
  ]
    .filter(Boolean)
    .join(' ');

  const searchBox = (
    <EuiSearchBox
      compressed={compressed}
      {...box}
      query={queryText}
      onSearch={onSearch}
      isInvalid={error != null}
      aria-describedby={describedByIds || undefined}
      hint={
        hint
          ? {
              isVisible: isHintVisible,
              setIsVisible: (isVisible: boolean) => {
                setIsHintVisibleState(isVisible);
              },
              id: hintId,
              ...hint,
            }
          : undefined
      }
    />
  );

  return (
    <EuiFlexGroup gutterSize="s" alignItems="center" wrap>
      {toolsLeftEl}
      <EuiFlexItem
        className="euiSearchBar__searchHolder"
        css={euiSearchBar__searchHolder(theme)}
        grow={true}
      >
        {showErrorTooltip ? (
          <EuiToolTip content={error?.message} display="block">
            {searchBox}
          </EuiToolTip>
        ) : (
          searchBox
        )}
      </EuiFlexItem>
      {filters && (
        <EuiFlexItem
          className="euiSearchBar__filtersHolder"
          css={euiSearchBar__filtersHolder(theme)}
          grow={false}
        >
          <EuiSearchBarFilters
            filters={filters}
            query={query}
            onChange={onFiltersChange}
            compressed={compressed}
          />
        </EuiFlexItem>
      )}
      {toolsRightEl}
    </EuiFlexGroup>
  );
};

EuiSearchBar.Query = Query;
