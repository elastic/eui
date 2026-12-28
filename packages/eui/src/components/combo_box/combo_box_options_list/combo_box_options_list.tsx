/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, {
  ReactElement,
  ReactNode,
  Ref,
  RefCallback,
  forwardRef,
  useCallback,
  useContext,
  useLayoutEffect,
  useMemo,
  useRef,
} from 'react';
import classNames from 'classnames';
import {
  ListProps,
  ListChildComponentProps,
  VariableSizeList,
  VariableSizeListProps,
} from 'react-window';

import {
  htmlIdGenerator,
  useCombinedRefs,
  useEuiMemoizedStyles,
} from '../../../services';
import { CommonProps } from '../../common';
import { EuiFlexGroup, EuiFlexItem } from '../../flex';
import { EuiHighlight } from '../../highlight';
import { EuiMark } from '../../mark';
import { EuiText } from '../../text';
import { EuiLoadingSpinner } from '../../loading';
import { EuiI18n } from '../../i18n';
import { FilterChecked } from '../../filter_group/filter_select_item';
import { euiSelectableListGroupLabelStyles } from '../../selectable/selectable_list/selectable_list.styles';
import { getListItemSize } from '../../selectable/selectable_list/utils/get_list_item_size';
import { EuiBadge } from '../../badge';
import { EuiTextTruncate } from '../../text_truncate';
import { EuiInputPopoverWidthContext } from '../../popover/input_popover';
import { EuiListItemLayout } from '../../list_item_layout';

import type { _EuiComboBoxProps } from '../combo_box';
import {
  EuiComboBoxOptionOption,
  EuiComboBoxSingleSelectionShape,
  OptionHandler,
} from '../types';
import {
  euiComboBoxOptionListStyles,
  LIST_MAX_HEIGHT,
} from './combo_box_options_list.styles';

export type EuiComboBoxOptionsListProps<T> = CommonProps & {
  activeOptionIndex?: number;
  areAllOptionsSelected?: boolean;
  listboxAriaLabel: string;
  /**
   * Creates a custom text option. You can use `{searchValue}` inside your string to better customize your text.
   * It won't show if there's no onCreateOption.
   */
  customOptionText?: string;
  fullWidth?: boolean;
  getSelectedOptionForSearchValue?: (params: {
    isCaseSensitive?: boolean;
    searchValue: string;
    selectedOptions: any[];
  }) => EuiComboBoxOptionOption<T> | undefined;
  isCaseSensitive?: boolean;
  isLoading?: boolean;
  listRef: RefCallback<HTMLDivElement>;
  setListOptionRefs: (ref: HTMLLIElement | null, index: number) => void;
  matchingOptions: Array<EuiComboBoxOptionOption<T>>;
  onCloseList: (event: Event) => void;
  onCreateOption?: (
    searchValue: string,
    options: Array<EuiComboBoxOptionOption<T>>
  ) => boolean | void;
  onOptionClick?: OptionHandler<T>;
  onOptionEnterKey?: OptionHandler<T>;
  onScroll?: ListProps['onScroll'];
  /**
   * Array of EuiComboBoxOptionOption objects. See {@link EuiComboBoxOptionOption}
   */
  options: Array<EuiComboBoxOptionOption<T>>;
  renderOption?: (
    option: EuiComboBoxOptionOption<T>,
    searchValue: string,
    OPTION_CONTENT_CLASSNAME: string
  ) => ReactNode;
  rootId: ReturnType<typeof htmlIdGenerator>;
  rowHeight: number | 'auto';
  scrollToIndex?: number;
  searchValue: string;
  selectedOptions: Array<EuiComboBoxOptionOption<T>>;
  singleSelection?: boolean | EuiComboBoxSingleSelectionShape;
  delimiter?: string;
  truncationProps?: _EuiComboBoxProps<T>['truncationProps'];
  onFocusBadge?: boolean;
};

const hitEnterBadge = (
  <EuiBadge
    className="euiComboBoxOption__enterBadge"
    color="hollow"
    iconType="return"
    aria-hidden="true"
  />
);

const EuiComboBoxOptionsListInner = <T,>(
  props: EuiComboBoxOptionsListProps<T>,
  ref: Ref<HTMLDivElement>
) => {
  const {
    'data-test-subj': dataTestSubj,
    activeOptionIndex,
    areAllOptionsSelected,
    customOptionText,
    fullWidth,
    getSelectedOptionForSearchValue,
    isCaseSensitive = false,
    isLoading,
    listRef,
    matchingOptions,
    onCloseList,
    onCreateOption,
    onOptionClick,
    onOptionEnterKey,
    onScroll,
    options,
    renderOption,
    rootId,
    rowHeight = 29, // row height of default option renderer
    scrollToIndex,
    searchValue,
    selectedOptions,
    singleSelection,
    delimiter,
    onFocusBadge,
    truncationProps,
    listboxAriaLabel,
    setListOptionRefs,
    ...rest
  } = props;

  const setCombinedRef = useCombinedRefs(
    useMemo(() => [listRef, ref], [listRef, ref])
  );
  const inputPopoverWidth = useContext(EuiInputPopoverWidthContext);
  const styles = useEuiMemoizedStyles(euiComboBoxOptionListStyles);
  const groupLabelStyles = useEuiMemoizedStyles(
    euiSelectableListGroupLabelStyles
  );

  const virtualizedListRef = useRef<VariableSizeList | null>(null);
  const optionRefs = useRef<Record<number, HTMLLIElement | null>>({});
  const optionWidth = useRef<number | undefined>(undefined);

  // `VariableSizeList` renders `ListRow` and `ListInnerElement` as component types,
  // so they must keep the same identity across renders or every row remounts.
  // They read the latest props from this ref instead.
  const latestProps = {
    ...props,
    rowHeight,
    isCaseSensitive,
    groupLabelStyles,
  };
  const latest = useRef(latestProps);
  latest.current = latestProps;

  const hasMounted = useRef(false);
  // Reset on unmount so StrictMode's replayed mount doesn't count as an update
  useLayoutEffect(
    () => () => {
      hasMounted.current = false;
    },
    []
  );
  const prevActiveOptionIndex = useRef(activeOptionIndex);
  // A layout effect, like the `componentDidUpdate` it replaces: with `useEffect`,
  // arrowing back up the virtualized list can leave the active option out of view
  useLayoutEffect(() => {
    const prevIndex = prevActiveOptionIndex.current;
    prevActiveOptionIndex.current = activeOptionIndex;

    if (!hasMounted.current) {
      hasMounted.current = true;
      return;
    }

    if (
      virtualizedListRef.current &&
      typeof activeOptionIndex !== 'undefined' &&
      activeOptionIndex !== prevIndex &&
      rowHeight !== 'auto'
    ) {
      // NOTE: The 'auto' setting results in the item being scrolled to the top/end edge;
      // We could consider changing it to 'center' to keep items further way from the listbox edges.
      virtualizedListRef.current.scrollToItem(activeOptionIndex, 'auto');
    } else if (rowHeight === 'auto') {
      optionRefs.current[activeOptionIndex ?? 0]?.scrollIntoView?.({
        block: 'nearest',
      });
    }
  });

  const setOptionRef = useCallback(
    (ref: HTMLLIElement | null, index: number) => {
      optionRefs.current[index] = ref;
      latest.current.setListOptionRefs?.(ref, index);
    },
    []
  );

  const setOptionWidth = useCallback((width: number) => {
    optionWidth.current = width;
  }, []);

  const getListInnerElementProps = useCallback(() => {
    return {
      'aria-label': latest.current.listboxAriaLabel,
      id: latest.current.rootId('listbox'),
      role: 'listbox',
      'aria-multiselectable':
        latest.current.singleSelection === false ? true : undefined,
      tabIndex: 0,
    };
  }, []);

  const ListInnerElement = useMemo<VariableSizeListProps['innerElementType']>(
    () =>
      ({ children, ...rest }) => {
        return (
          <ul {...rest} {...getListInnerElementProps()}>
            {children}
          </ul>
        );
      },
    [getListInnerElementProps]
  );

  const ListRow = useCallback(
    ({ data, index, style }: ListChildComponentProps) => {
      const option = data[index];
      const {
        key,
        className,
        isGroupLabelOption,
        label,
        value,
        prepend,
        append,
        truncationProps: _truncationProps,
        toolTipContent,
        toolTipProps,
        title,
        ...rest
      } = option;
      const {
        options,
        singleSelection,
        selectedOptions,
        onOptionClick,
        activeOptionIndex,
        renderOption,
        searchValue,
        isCaseSensitive,
        rootId,
        matchingOptions,
        onFocusBadge,
        rowHeight,
        groupLabelStyles,
      } = latest.current;

      const optionIndex = matchingOptions.indexOf(option);

      const hasTruncationProps =
        latest.current.truncationProps || _truncationProps;
      const truncationProps = hasTruncationProps
        ? // Individual truncation settings should override component prop
          { ...latest.current.truncationProps, ..._truncationProps }
        : undefined;

      if (isGroupLabelOption) {
        return (
          <li
            key={key ?? label}
            style={style}
            role="presentation"
            className="euiComboBoxTitle"
            css={groupLabelStyles.groupLabel}
          >
            {prepend}
            {label}
            {append}
          </li>
        );
      }

      let checked: FilterChecked | undefined = undefined;
      if (
        singleSelection &&
        selectedOptions.length &&
        selectedOptions[0].label === label &&
        selectedOptions[0].key === key
      ) {
        checked = 'on';
      }

      const optionIsFocused = activeOptionIndex === index;
      const optionIsDisabled =
        option.hasOwnProperty('disabled') && option.disabled === true;
      const hasOnFocusBadge =
        onFocusBadge && optionIsFocused && !optionIsDisabled;

      const hasNativeTruncation =
        !hasTruncationProps && !searchValue && rowHeight !== 'auto';

      const renderHighlightedOptionText = (
        text: string,
        searchValue: string
      ) => {
        return (
          <>
            {text.length >= searchValue.length ? (
              <EuiHighlight search={searchValue} strict={isCaseSensitive}>
                {text}
              </EuiHighlight>
            ) : (
              // If the available truncated text is shorter than the full search string,
              // just highlight the entire truncated text
              <EuiMark>{text}</EuiMark>
            )}
          </>
        );
      };

      const renderTruncatedOption = (
        text: string,
        truncationProps?: EuiComboBoxOptionsListProps<T>['truncationProps']
      ) => {
        const trimmedSearchValue = searchValue.trim();

        if (!truncationProps && !trimmedSearchValue) {
          // Default to CSS text-overflow
          return text;
        }

        if (!trimmedSearchValue) {
          return (
            <EuiTextTruncate
              width={optionWidth.current}
              onResize={setOptionWidth}
              {...truncationProps}
              text={text}
            >
              {(text) => text}
            </EuiTextTruncate>
          );
        }

        const searchPositionStart = isCaseSensitive
          ? text.indexOf(trimmedSearchValue)
          : text.toLowerCase().indexOf(trimmedSearchValue.toLowerCase());
        const searchPositionCenter =
          searchPositionStart + Math.floor(trimmedSearchValue.length / 2);

        return (
          <EuiTextTruncate
            width={optionWidth.current}
            onResize={setOptionWidth}
            {...truncationProps}
            // When searching, don't allow overriding the truncation settings
            truncation="startEnd"
            truncationPosition={searchPositionCenter}
            text={text}
          >
            {(text) => renderHighlightedOptionText(text, trimmedSearchValue)}
          </EuiTextTruncate>
        );
      };

      const renderVariableHeightOption = (text: string) => {
        const trimmedSearchValue = searchValue.trim();

        if (!trimmedSearchValue) {
          return text;
        }

        return renderHighlightedOptionText(text, trimmedSearchValue);
      };

      return (
        <EuiListItemLayout
          element="li"
          role="option"
          // uses `aria-selected` over `aria-checked` for multi-selection as the selected options are removed from the list
          selectionMode="selected"
          className={classNames('euiComboBoxOption', className)}
          ref={(node: HTMLLIElement | null) => setOptionRef(node, index)}
          // uses the original `options` array for the index to ensure a stable `id`, otherwise `aria-activedescendant`
          // loses focus on selecting an option (due to actively removing it from the list)
          id={rootId(`_option-${options.indexOf(option)}`)}
          key={option.key ?? option.label}
          prepend={option.prepend}
          append={
            hasOnFocusBadge ? (
              <>
                {option.append}
                {hitEnterBadge}
              </>
            ) : (
              option.append
            )
          }
          checked={checked}
          isFocused={optionIsFocused}
          isSelected={!optionIsDisabled && checked !== undefined}
          isDisabled={optionIsDisabled}
          isSingleSelection={!!singleSelection}
          showIndicator={!!singleSelection}
          textWrap={rowHeight !== 'auto' ? 'truncate' : 'wrap'}
          tooltipProps={
            toolTipContent && !optionIsDisabled
              ? {
                  ...toolTipProps,
                  content: toolTipContent,
                }
              : undefined
          }
          style={style}
          aria-setsize={matchingOptions.length}
          aria-posinset={optionIndex + 1}
          contentProps={{
            className: 'euiComboBoxOption__content',
          }}
          textProps={{
            // `title` must not be set on the option element itself - it would
            // become the option's accessible description, causing screen readers
            // to announce the option name twice
            title:
              title ??
              (hasNativeTruncation && !toolTipContent ? label : undefined),
          }}
          onClick={() => {
            if (onOptionClick) {
              onOptionClick(option);
            }
          }}
          {...rest}
        >
          {renderOption
            ? renderOption(
                option,
                searchValue,
                'euiComboBoxOption__renderOption'
              )
            : rowHeight === 'auto'
            ? renderVariableHeightOption(label)
            : renderTruncatedOption(label, truncationProps)}
        </EuiListItemLayout>
      );
    },
    [setOptionRef, setOptionWidth]
  );

  const getItemSize = useCallback((index: number): number => {
    const { rowHeight, matchingOptions } = latest.current as {
      rowHeight: number;
      matchingOptions: Array<EuiComboBoxOptionOption<T>>;
    };
    const option = matchingOptions[index];

    return getListItemSize(index, rowHeight, !!option?.isGroupLabelOption);
  }, []);

  let emptyStateContent: ReactNode;

  if (isLoading) {
    emptyStateContent = (
      <EuiFlexGroup gutterSize="s" justifyContent="center" responsive={false}>
        <EuiFlexItem grow={false}>
          <EuiLoadingSpinner size="m" />
        </EuiFlexItem>
        <EuiFlexItem grow={false}>
          <EuiI18n
            token="euiComboBoxOptionsList.loadingOptions"
            default="Loading options"
          />
        </EuiFlexItem>
      </EuiFlexGroup>
    );
  } else if (searchValue && matchingOptions && matchingOptions.length === 0) {
    if (onCreateOption && getSelectedOptionForSearchValue) {
      if (delimiter && searchValue.includes(delimiter)) {
        emptyStateContent = (
          <div className="euiComboBoxOption__contentWrapper">
            <p className="euiComboBoxOption__emptyStateText">
              <EuiI18n
                token="euiComboBoxOptionsList.delimiterMessage"
                default="Add each item separated by {delimiter}"
                values={{ delimiter: <strong>{delimiter}</strong> }}
              />
            </p>
            {hitEnterBadge}
          </div>
        );
      } else {
        const selectedOptionForValue = getSelectedOptionForSearchValue({
          isCaseSensitive,
          searchValue,
          selectedOptions,
        });
        if (selectedOptionForValue) {
          // Disallow duplicate custom options.
          emptyStateContent = (
            <p>
              <EuiI18n
                token="euiComboBoxOptionsList.alreadyAdded"
                default="{label} has already been added"
                values={{
                  label: <strong>{selectedOptionForValue.label}</strong>,
                }}
              />
            </p>
          );
        } else {
          const highlightSearchValue = (text: string, searchValue: string) => {
            const reg = new RegExp(/(\{searchValue})/, 'gi');
            const parts = text.split(reg);
            return (
              <p className="euiComboBoxOption__emptyStateText">
                {parts.map((part, idx) =>
                  part.match(reg) ? (
                    <strong key={idx}>{searchValue}</strong>
                  ) : (
                    part
                  )
                )}
              </p>
            );
          };

          emptyStateContent = (
            <div className="euiComboBoxOption__contentWrapper">
              {customOptionText ? (
                highlightSearchValue(customOptionText, searchValue)
              ) : (
                <p className="euiComboBoxOption__emptyStateText">
                  <EuiI18n
                    token="euiComboBoxOptionsList.createCustomOption"
                    default="Add {searchValue} as a custom option"
                    values={{
                      searchValue: <strong>{searchValue}</strong>,
                    }}
                  />
                </p>
              )}
              {hitEnterBadge}
            </div>
          );
        }
      }
    } else {
      emptyStateContent = (
        <p>
          <EuiI18n
            token="euiComboBoxOptionsList.noMatchingOptions"
            default="{searchValue} doesn't match any options"
            values={{ searchValue: <strong>{searchValue}</strong> }}
          />
        </p>
      );
    }
  } else if (!options.length) {
    emptyStateContent = (
      <p>
        <EuiI18n
          token="euiComboBoxOptionsList.noAvailableOptions"
          default="There aren't any options available"
        />
      </p>
    );
  } else if (areAllOptionsSelected) {
    emptyStateContent = (
      <p>
        <EuiI18n
          token="euiComboBoxOptionsList.allOptionsSelected"
          default="You've selected all available options"
        />
      </p>
    );
  }

  let boundedHeight: number = LIST_MAX_HEIGHT;

  if (rowHeight !== 'auto') {
    const numVisibleOptions =
      matchingOptions.length < 7 ? matchingOptions.length : 7;
    const height = numVisibleOptions * (rowHeight + 1); // Add one for the border
    // bounded by max-height of .euiComboBoxOptionsList
    boundedHeight = height > LIST_MAX_HEIGHT ? LIST_MAX_HEIGHT : height;
  }

  /* We need to consider the panel padding (2 * 8px) but should only subtract it if
  the panel width has already been set. */
  const listWidth =
    inputPopoverWidth && inputPopoverWidth > 0
      ? inputPopoverWidth - 16
      : inputPopoverWidth;

  return (
    <div
      css={[
        styles.euiComboBoxOptionList,
        rowHeight === 'auto' && styles.hasRowHeightAuto,
      ]}
      className="euiComboBoxOptionsList"
      data-test-subj={classNames('comboBoxOptionsList', dataTestSubj)}
      ref={setCombinedRef}
      {...rest}
      onMouseDown={(e) => {
        // prevent focus shifting; expected behavior to keep focus in the input
        e.preventDefault();
      }}
    >
      {emptyStateContent ? (
        <EuiText
          size="xs"
          css={styles.euiComboBoxOptionsList__empty}
          className="euiComboBoxOptionsList__empty"
        >
          {emptyStateContent}
        </EuiText>
      ) : rowHeight === 'auto' ? (
        <ul {...getListInnerElementProps()}>
          {matchingOptions.map((_, index) => (
            <ListRow
              data={matchingOptions}
              index={index}
              key={index} // same as VariableSizeList's default
              style={{}}
            />
          ))}
        </ul>
      ) : (
        <VariableSizeList
          css={styles.euiComboBoxOptionList__virtualization}
          className="euiComboBoxOptionsList__virtualization"
          height={boundedHeight}
          onScroll={onScroll}
          itemCount={matchingOptions.length}
          itemSize={getItemSize}
          itemData={matchingOptions}
          // Prevents scrollbar jump before VariableSizeList populates the cached size
          estimatedItemSize={rowHeight}
          ref={virtualizedListRef}
          innerElementType={ListInnerElement}
          width={listWidth}
        >
          {ListRow}
        </VariableSizeList>
      )}
    </div>
  );
};

export const EuiComboBoxOptionsList = forwardRef(
  EuiComboBoxOptionsListInner
) as (<T>(
  props: Omit<EuiComboBoxOptionsListProps<T>, 'rowHeight'> &
    Partial<Pick<EuiComboBoxOptionsListProps<T>, 'rowHeight'>> & {
      ref?: Ref<HTMLDivElement>;
    }
) => ReactElement) & { displayName?: string };

EuiComboBoxOptionsList.displayName = 'EuiComboBoxOptionsList';
