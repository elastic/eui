/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { Fragment, FunctionComponent, ReactElement } from 'react';
import { createFilter, SearchFilterConfig } from './filters';
import { Query } from './query';
import { EuiFilterGroup } from '../filter_group';

export type { SearchFilterConfig } from './filters';

export interface EuiSearchBarFiltersProps {
  /**
   * The current query, used to show which filters are active.
   */
  query: Query;
  /**
   * Called with the updated query when the user changes a filter.
   */
  onChange: (query: Query) => void;
  /**
   * The filters to render. Filters whose `available` function returns `false` are skipped.
   */
  filters: SearchFilterConfig[];
  /**
   * When `true`, creates a shorter height filter group
   */
  compressed?: boolean;
}

/**
 * Renders the filter buttons of an `EuiSearchBar` as a filter group.
 *
 * @see {@link https://eui.elastic.co/docs/components/search-bar/|EuiSearchBarFilters documentation}
 * @see {@link https://eui.elastic.co/docs/components/search-bar.md|EuiSearchBarFilters documentation as Markdown, for agents}
 */
export const EuiSearchBarFilters: FunctionComponent<
  EuiSearchBarFiltersProps
> = ({ filters = [], query, onChange, compressed }) => {
  const items = filters.reduce<ReactElement[]>((acc, filterConfig, index) => {
    if (filterConfig.available && !filterConfig.available()) {
      return acc;
    }
    const key = `filter_${index}`;
    const control = createFilter(index, filterConfig, query, onChange);
    acc.push(<Fragment key={key}>{control}</Fragment>);
    return acc;
  }, []);

  return <EuiFilterGroup compressed={compressed}>{items}</EuiFilterGroup>;
};
