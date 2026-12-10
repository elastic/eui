/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, {
  FC,
  ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';

import { useEuiMemoizedStyles } from '../../../services';
import { isArray, isNil } from '../../../services/predicate';
import { ExclusiveUnion } from '../../common';
import { EuiPopover, EuiPopoverTitle } from '../../popover';
import { EuiFilterButton } from '../../filter_group';
import { euiFilterGroupStyles } from '../../filter_group/filter_group.styles';
import { EuiSelectable, EuiSelectableProps } from '../../selectable';
import { EuiSelectableOptionCheckedType } from '../../../components/selectable/selectable_option';
import { EuiI18n } from '../../i18n';
import { Query } from '../query';
import { Clause, Operator, OperatorType, Value } from '../query/ast';

export interface FieldValueOptionType {
  field?: string;
  value: Value;
  name?: string;
  view?: ReactNode;
}

type OptionsLoader = () => Promise<FieldValueOptionType[]>;

type OptionsFilter = (
  name: string,
  query: string,
  options?: FieldValueOptionType[]
) => boolean;

type MultiSelect = boolean | 'and' | 'or';

export interface FieldValueSelectionFilterConfigType {
  type: 'field_value_selection';
  field?: string;
  name: string;
  /**
   * See {@link FieldValueOptionType}
   */
  options: FieldValueOptionType[] | OptionsLoader;
  filterWith?: 'prefix' | 'includes' | OptionsFilter;
  cache?: number;
  multiSelect?: MultiSelect;
  loadingMessage?: string;
  noOptionsMessage?: string;
  searchThreshold?: number;
  available?: () => boolean;
  autoClose?: boolean;
  operator?: OperatorType;
  autoSortOptions?: boolean;
}

export interface FieldValueSelectionFilterProps {
  index: number;
  config: FieldValueSelectionFilterConfigType;
  query: Query;
  onChange: (query: Query) => void;
}

const defaults = {
  config: {
    multiSelect: true,
    filterWith: 'prefix',
    searchThreshold: 10,
    autoSortOptions: true,
  },
};

interface OptionsState {
  unsorted: FieldValueOptionType[];
  sorted: FieldValueOptionType[];
}

const resolveOptionName = (option: FieldValueOptionType) =>
  option.name || option.value.toString();

const resolveChecked = (
  clause: Clause | undefined
): 'on' | 'off' | undefined => {
  if (clause) {
    return Query.isMust(clause) ? 'on' : 'off';
  }
};

export const FieldValueSelectionFilter: FC<FieldValueSelectionFilterProps> = ({
  config,
  query,
  onChange,
}) => {
  const styles = useEuiMemoizedStyles(euiFilterGroupStyles);

  const selectableClassRef = useRef<EuiSelectable>(null);
  const cachedOptionsRef = useRef<FieldValueOptionType[] | null | undefined>(
    undefined
  );
  const cacheTimeoutRef = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined
  );
  const rafIdRef = useRef<number | undefined>(undefined);
  const lastCheckedValueRef = useRef<Value | undefined>(undefined);
  const hasMountedRef = useRef(false);
  const prevQueryRef = useRef(query);

  const [popoverOpen, setPopoverOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [options, setOptions] = useState<OptionsState | null>(() =>
    isArray(config.options)
      ? {
          unsorted: config.options,
          sorted: config.options,
        }
      : null
  );
  const [activeItemsCount, setActiveItemsCount] = useState(0);

  const autoSortOptions =
    config.autoSortOptions ?? defaults.config.autoSortOptions;
  const multiSelect: MultiSelect =
    config.multiSelect ?? defaults.config.multiSelect;

  const closePopover = useCallback(() => {
    setPopoverOpen(false);
  }, []);

  const loadOptions = useCallback(async () => {
    let loadedOptions: FieldValueOptionType[];
    setOptions(null);
    setError(null);

    const { options: configOptions, cache } = config;
    try {
      if (isArray(configOptions)) {
        // Synchronous options, already loaded
        loadedOptions = configOptions;
      } else if (cachedOptionsRef.current != null) {
        // Reuse cached async options while cache TTL is active
        loadedOptions = cachedOptionsRef.current;
      } else {
        // Async options loader fn, potentially with a cache
        loadedOptions = await configOptions();

        // If a cache time is set, populate the cache and schedule a cache reset
        if (cache != null && cache > 0) {
          cachedOptionsRef.current = loadedOptions;
          clearTimeout(cacheTimeoutRef.current);
          cacheTimeoutRef.current = setTimeout(() => {
            cachedOptionsRef.current = null;
          }, cache);
        }
      }
    } catch {
      setOptions(null);
      setError('Could not load options');
      return;
    }

    const items: Record<string, FieldValueOptionType[]> = {
      on: [],
      off: [],
      rest: [],
    };

    if (loadedOptions) {
      loadedOptions.forEach((op) => {
        const optionField = op.field || config.field;
        if (optionField) {
          const clause =
            multiSelect === 'or'
              ? query.getOrFieldClause(optionField, op.value)
              : query.getSimpleFieldClause(optionField, op.value);
          const checked = resolveChecked(clause);
          if (!checked) {
            items.rest.push(op);
          } else if (checked === 'on') {
            items.on.push(op);
          } else {
            items.off.push(op);
          }
        }
      });
    }

    setError(null);
    setActiveItemsCount(items.on.length);
    setOptions({
      unsorted: loadedOptions,
      sorted: [...items.on, ...items.off, ...items.rest],
    });
  }, [config, multiSelect, query]);

  const onButtonClick = useCallback(() => {
    if (!popoverOpen) {
      // loading options updates the state, so we'll do that in the animation frame
      if (rafIdRef.current !== undefined) {
        window.cancelAnimationFrame(rafIdRef.current);
      }
      rafIdRef.current = window.requestAnimationFrame(() => {
        rafIdRef.current = undefined;
        loadOptions();
      });
    }
    setOptions(null);
    setError(null);
    setPopoverOpen((prevOpen) => !prevOpen);
  }, [loadOptions, popoverOpen]);

  const onOptionClick = useCallback(
    (
      field: string,
      value: Value,
      checked?: Omit<EuiSelectableOptionCheckedType, 'mixed'>
    ) => {
      const { autoClose, operator = Operator.EQ } = config;

      if (checked && autoSortOptions) {
        lastCheckedValueRef.current = value;
      }

      // If the consumer explicitly sets `autoClose`, always defer to that.
      // Otherwise, default to auto-closing for single selections and leaving the
      // popover open for multi-select (so users can continue selecting options)
      const shouldClosePopover = autoClose ?? !multiSelect;
      if (shouldClosePopover) {
        closePopover();
      }

      if (!multiSelect) {
        const nextQuery = checked
          ? query
              .removeSimpleFieldClauses(field)
              .addSimpleFieldValue(field, value, true, operator)
          : query.removeSimpleFieldClauses(field);

        onChange(nextQuery);
      } else if (multiSelect === 'or') {
        const nextQuery = checked
          ? query.addOrFieldValue(field, value, true, operator)
          : query.removeOrFieldValue(field, value);

        onChange(nextQuery);
      } else {
        const nextQuery = checked
          ? query.addSimpleFieldValue(field, value, true, operator)
          : query.removeSimpleFieldValue(field, value);

        onChange(nextQuery);
      }
    },
    [autoSortOptions, closePopover, config, multiSelect, onChange, query]
  );

  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      if (query.text.length) {
        loadOptions();
      }
    } else if (prevQueryRef.current !== query) {
      prevQueryRef.current = query;
      loadOptions();
    }
  }, [loadOptions, query]);

  useEffect(() => {
    if (!autoSortOptions || !options) return;

    const lastCheckedValue = lastCheckedValueRef.current;
    if (lastCheckedValue !== undefined) {
      const sortedIndex = options.sorted.findIndex(
        (option) => option.value === lastCheckedValue
      );
      if (sortedIndex >= 0) {
        // EuiSelectable should automatically handle scrolling its list to the new index
        selectableClassRef.current?.setState({
          activeOptionIndex: sortedIndex,
        });
      }
      lastCheckedValueRef.current = undefined;
    }
  }, [autoSortOptions, options]);

  useEffect(() => {
    return () => {
      hasMountedRef.current = false;
      clearTimeout(cacheTimeoutRef.current);
      if (rafIdRef.current !== undefined) {
        window.cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, []);

  const isActiveField = (field: string | undefined): boolean => {
    if (typeof field !== 'string') {
      return false;
    }

    if (multiSelect === 'or') {
      return query.hasOrFieldClause(field);
    }

    return query.hasSimpleFieldClause(field);
  };

  const displayedOptions = autoSortOptions
    ? options?.sorted
    : options?.unsorted;

  const activeTop = isActiveField(config.field);
  const activeItem = displayedOptions
    ? displayedOptions.some((item) => isActiveField(item.field))
    : false;

  const active = (activeTop || activeItem) && activeItemsCount > 0;

  const button = (
    <EuiI18n
      token="euiFieldValueSelectionFilter.buttonLabelHint"
      default="Selection"
    >
      {(buttonLabelHint: string) => {
        const ariaLabel = `${config.name} ${buttonLabelHint}`;
        return (
          <EuiFilterButton
            iconType="chevronSingleDown"
            iconSide="right"
            isSelected={popoverOpen}
            hasActiveFilters={active}
            numActiveFilters={active ? activeItemsCount : undefined}
            grow
            aria-label={ariaLabel}
            onClick={onButtonClick}
          >
            {config.name}
          </EuiFilterButton>
        );
      }}
    </EuiI18n>
  );

  const items = displayedOptions
    ? displayedOptions.map((option) => {
        const optionField = option.field || config.field;

        if (optionField == null) {
          throw new Error(
            'option.field or field should be provided in <FieldValueSelectionFilter/>'
          );
        }

        const clause =
          multiSelect === 'or'
            ? query.getOrFieldClause(optionField, option.value)
            : query.getSimpleFieldClause(optionField, option.value);

        const label = resolveOptionName(option);

        const checked = resolveChecked(clause);
        return {
          label,
          checked,
          data: {
            view: option.view ?? label,
            value: option.value,
            optionField,
          },
        };
      })
    : [];

  const threshold = config.searchThreshold || defaults.config.searchThreshold;
  const isOverSearchThreshold =
    displayedOptions && displayedOptions.length >= threshold;

  let searchProps: ExclusiveUnion<
    { searchable: false },
    {
      searchable: true;
      searchProps: EuiSelectableProps['searchProps'];
    }
  > = {
    searchable: false,
  };

  if (isOverSearchThreshold) {
    searchProps = {
      searchable: true,
      searchProps: {
        compressed: true,
        disabled: error != null,
      },
    };
  }

  return (
    <EuiPopover
      button={button}
      isOpen={popoverOpen}
      closePopover={closePopover}
      panelPaddingSize="none"
      anchorPosition="downCenter"
      panelProps={{
        css: styles.euiFilterGroup__popoverPanel,
      }}
    >
      <EuiSelectable<Partial<(typeof items)[number]['data']>>
        ref={selectableClassRef}
        singleSelection={!multiSelect}
        aria-label={config.name}
        options={items}
        renderOption={(option) => option.view}
        isLoading={isNil(displayedOptions)}
        loadingMessage={config.loadingMessage}
        emptyMessage={config.noOptionsMessage}
        errorMessage={error}
        noMatchesMessage={config.noOptionsMessage}
        listProps={{
          isVirtualized: isOverSearchThreshold || false,
          autoFocus: true,
          paddingSize: 's',
        }}
        onChange={(options, event, changedOption) => {
          if (changedOption.data) {
            onOptionClick(
              changedOption.data.optionField,
              changedOption.data.value,
              changedOption.checked
            );
          }
        }}
        {...searchProps}
      >
        {(list, search) => (
          <>
            {isOverSearchThreshold && (
              <EuiPopoverTitle paddingSize="s">{search}</EuiPopoverTitle>
            )}
            {list}
          </>
        )}
      </EuiSelectable>
    </EuiPopover>
  );
};
