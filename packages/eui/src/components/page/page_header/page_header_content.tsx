/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { FunctionComponent, ReactNode, HTMLAttributes } from 'react';
import classNames from 'classnames';
import { CommonProps } from '../../common';
import { EuiIcon, EuiIconProps, IconType } from '../../icon';
import { EuiTab, EuiTabs, EuiTabsProps } from '../../tabs';
import { Props as EuiTabProps } from '../../tabs/tab';
import { EuiFlexGroup, EuiFlexItem, EuiFlexGroupProps } from '../../flex';
import { EuiSpacer } from '../../spacer';
import { EuiTitle, EuiTitleProps } from '../../title';
import { EuiText } from '../../text';
import {
  useIsWithinBreakpoints,
  useEuiMemoizedStyles,
} from '../../../services';
import { EuiScreenReaderOnly } from '../../accessibility';
import { EuiBreadcrumbs, EuiBreadcrumbsProps } from '../../breadcrumbs';
import {
  PADDING_SIZES,
  useEuiPaddingCSS,
  LogicalSides,
} from '../../../global_styling';
import {
  setStyleForRestrictedPageWidth,
  _EuiPageRestrictWidth,
} from '../_restrict_width';

import { euiPageHeaderStyles } from './page_header.styles';
import { euiPageHeaderContentStyles } from './page_header_content.styles';

export const ALIGN_ITEMS = ['top', 'bottom', 'center', 'stretch'] as const;

// Gets all the tab props including the button or link props
type Tab = EuiTabProps & {
  /**
   * Visible text of the tab
   */
  label: ReactNode;
};

export interface EuiPageHeaderContentTitle {
  /**
   * Title rendered inside an `h1`, so keep it short. A plain string works best.
   */
  pageTitle?: ReactNode;
  /**
   * Extra props passed to the `EuiTitle` wrapping the title. `size` is always `l`.
   */
  pageTitleProps?: Omit<EuiTitleProps, 'children' | 'size'>;
  /**
   * Icon rendered to the left of the title inside the `h1`. Needs `pageTitle`.
   */
  iconType?: IconType;
  /**
   * Extra props passed to the title icon, for example `color`. The icon `size` is `xl` unless set here. Needs `iconType`.
   */
  iconProps?: Partial<Omit<EuiIconProps, 'type'>>;
  /**
   * Breadcrumbs rendered above the title and the rest of the header content.
   */
  breadcrumbs?: EuiBreadcrumbsProps['breadcrumbs'];
  /**
   * Extra props passed to the `EuiBreadcrumbs` rendered from `breadcrumbs`.
   */
  breadcrumbProps?: Partial<Omit<EuiBreadcrumbsProps, 'breadcrumbs'>>;
}

export interface EuiPageHeaderContentTabs {
  /**
   * Tabs rendered as large borderless tabs. Each item takes `EuiTab` props plus a `label`. Without `pageTitle`, the tabs act as the title.
   */
  tabs?: Tab[];
  /**
   * Extra props passed to the `EuiTabs` container. `size` and `expand` are not configurable.
   */
  tabsProps?: Omit<EuiTabsProps, 'size' | 'expand'>;
}

/**
 * The left side can either be a title with optional description and/or icon;
 * Or a list of tabs,
 * Or a custom node
 */
interface EuiPageHeaderContentLeft
  extends EuiPageHeaderContentTitle,
    EuiPageHeaderContentTabs {
  /**
   * Text shown below the title or tabs, wrapped in a single `p` inside an `EuiText`.
   */
  description?: string | ReactNode;
}

export interface _EuiPageHeaderContentProps
  extends EuiPageHeaderContentLeft,
    _EuiPageRestrictWidth {
  /**
   * Adds a border below the content. Unset, it is shown only when `pageTitle` and `tabs` are both passed.
   */
  bottomBorder?: boolean;
  /**
   * Sets the vertical padding of the content. Padding is removed when only `tabs` are passed.
   */
  paddingSize?: (typeof PADDING_SIZES)[number];
  /**
   * When `false`, the left and right sides do not stack on small screens. `reverse` stacks them with the right side first.
   */
  responsive?: boolean | 'reverse';
  /**
   * Vertical alignment of the left and right side content. Unset, it is `stretch`, or `center` when only `children` are passed.
   */
  alignItems?: (typeof ALIGN_ITEMS)[number];
  /**
   * Items such as buttons rendered on the right side, usually up to 3. The first should be the primary action. Items render in reverse order on larger screens.
   */
  rightSideItems?: ReactNode[];
  /**
   * Extra props passed to the `EuiFlexGroup` wrapping the `rightSideItems`.
   */
  rightSideGroupProps?: Partial<EuiFlexGroupProps>;
  /**
   * Custom children will be rendered before the `tabs` unless no `pageTitle` is present, then it will be the last item
   */
  children?: ReactNode;
}

export interface EuiPageHeaderContentProps
  extends CommonProps,
    HTMLAttributes<HTMLDivElement>,
    _EuiPageHeaderContentProps {}

/**
 * Content of a page header: title, tabs, description, breadcrumbs and right side items. Use `EuiPageHeader` for the full header.
 *
 * @see {@link https://eui.elastic.co/docs/components/page-header/|EuiPageHeaderContent documentation}
 * @see {@link https://eui.elastic.co/docs/components/page-header.md|EuiPageHeaderContent documentation as Markdown, for agents}
 */
export const EuiPageHeaderContent: FunctionComponent<
  EuiPageHeaderContentProps
> = ({
  className,
  pageTitle,
  pageTitleProps,
  iconType,
  iconProps,
  tabs,
  tabsProps,
  description,
  breadcrumbs,
  breadcrumbProps,
  alignItems,
  responsive = true,
  rightSideItems,
  rightSideGroupProps,
  children,
  restrictWidth,
  paddingSize: _paddingSize = 'none',
  bottomBorder: _bottom_border,
  style,
  ...rest
}) => {
  const isResponsiveBreakpoint = useIsWithinBreakpoints(
    ['xs', 's'],
    !!responsive
  );

  const classes = classNames('euiPageHeaderContent', className);
  const pageHeaderStyles = useEuiMemoizedStyles(euiPageHeaderStyles);
  const contentStyles = useEuiMemoizedStyles(euiPageHeaderContentStyles);
  const styles = setStyleForRestrictedPageWidth(restrictWidth, style);

  let paddingSides: LogicalSides = 'vertical';
  let paddingSize = _paddingSize;
  let bottomBorder = _bottom_border;

  const onlyChildren =
    !tabs && !pageTitle && !rightSideItems && !description && children;
  const onlyTabs =
    tabs && !pageTitle && !rightSideItems && !description && !children;
  const tabsAsTitle = tabs && !pageTitle;
  const tabsAtTheBottom = pageTitle && tabs;
  const borderWithoutPadding =
    (!paddingSize || paddingSize === 'none') && bottomBorder;

  if (onlyTabs) {
    paddingSize = 'none';
  } else if (tabsAsTitle) {
    paddingSides = 'bottom';
  } else if (tabsAtTheBottom) {
    paddingSides = 'top';
    bottomBorder = bottomBorder === false ? false : true;
  } else if (borderWithoutPadding) {
    paddingSides = 'bottom';
    paddingSize = 'l';
  }

  const blockPadding = useEuiPaddingCSS(paddingSides);

  const cssStyles = [
    contentStyles.euiPageHeaderContent,
    bottomBorder && pageHeaderStyles.border,
    blockPadding[paddingSize],
  ];

  const childrenOnlyStyles = [
    contentStyles.childrenOnly.flex,
    contentStyles[alignItems || 'center'],
    isResponsiveBreakpoint &&
      responsive &&
      (responsive === 'reverse'
        ? contentStyles.childrenOnly.responsiveReverse
        : contentStyles.childrenOnly.responsive),
  ];

  // Don't go any further if there's no other content than children
  if (onlyChildren) {
    return (
      <div css={cssStyles} style={styles} {...rest}>
        <div css={childrenOnlyStyles}>{children}</div>
      </div>
    );
  }

  let descriptionNode;
  if (description) {
    descriptionNode = (
      <>
        {(pageTitle || tabs) && <EuiSpacer />}
        <EuiText grow={false}>
          <p>{description}</p>
        </EuiText>
      </>
    );
  }

  const optionalBreadcrumbs = breadcrumbs ? (
    <>
      <EuiBreadcrumbs breadcrumbs={breadcrumbs} {...breadcrumbProps} />
      <EuiSpacer size="s" />
    </>
  ) : undefined;

  let pageTitleNode;
  if (pageTitle) {
    const iconCssStyles = [
      contentStyles.euiPageHeaderContent__titleIcon,
      iconProps?.css,
    ];
    const icon = iconType ? (
      <EuiIcon size="xl" {...iconProps} css={iconCssStyles} type={iconType} />
    ) : undefined;

    pageTitleNode = (
      <EuiTitle {...pageTitleProps} size="l">
        <h1>
          {icon}
          {pageTitle}
        </h1>
      </EuiTitle>
    );
  }

  let tabsNode;
  if (tabs) {
    const renderTabs = () => {
      return tabs.map((tab, index) => {
        const { label, ...tabRest } = tab;
        return (
          <EuiTab key={index} {...tabRest}>
            {label}
          </EuiTab>
        );
      });
    };

    // When tabs exist without a pageTitle, we need to recreate an h1 based on the currently selected tab and visually hide it
    const screenReaderPageTitle = !pageTitle && (
      <EuiScreenReaderOnly>
        <h1>
          {
            tabs.find((obj) => {
              return obj.isSelected === true;
            })?.label
          }
        </h1>
      </EuiScreenReaderOnly>
    );

    tabsNode = (
      <>
        {pageTitleNode && <EuiSpacer />}
        {screenReaderPageTitle}
        <EuiTabs {...tabsProps} bottomBorder={false} size="m">
          {renderTabs()}
        </EuiTabs>
      </>
    );
  }

  const childrenNode = children && (
    <>
      <EuiSpacer />
      {children}
    </>
  );

  let bottomContentNode;
  if (tabsNode && pageTitleNode) {
    bottomContentNode = (
      <div className="euiPageHeaderContent__bottom">
        {pageTitleNode && tabsNode}
      </div>
    );
  }

  /**
   * The left side order depends on if a `pageTitle` was supplied.
   * If not, but there are `tabs`, then the tabs become the page title
   */
  let leftSideOrder;
  if (tabsNode && !pageTitleNode) {
    leftSideOrder = (
      <>
        {tabsNode}
        {descriptionNode}
        {childrenNode}
      </>
    );
  } else {
    leftSideOrder = (
      <>
        {pageTitleNode}
        {descriptionNode}
        {childrenNode}
      </>
    );
  }
  const leftSideFlexItem = (
    <EuiFlexItem
      grow={2}
      css={contentStyles.euiPageHeaderContent__leftSideItems}
    >
      {leftSideOrder}
    </EuiFlexItem>
  );

  let rightSideFlexItem;
  if (rightSideItems && rightSideItems.length) {
    const itemsToRender = isResponsiveBreakpoint
      ? rightSideItems
      : [...rightSideItems].reverse();

    const rightSideFlexItems = itemsToRender.map((item, index) => (
      <EuiFlexItem
        key={index}
        grow={false}
        css={contentStyles.euiPageHeaderContent__rightSideItem}
      >
        {item}
      </EuiFlexItem>
    ));

    const cssStyles = [
      contentStyles.euiPageHeaderContent__rightSideItems,
      rightSideGroupProps?.css,
    ];

    rightSideFlexItem = (
      <EuiFlexGroup
        gutterSize="m"
        responsive={false}
        wrap
        {...rightSideGroupProps}
        css={cssStyles}
      >
        {rightSideFlexItems}
      </EuiFlexGroup>
    );
  }

  return (
    <div className={classes} css={cssStyles} style={styles} {...rest}>
      {optionalBreadcrumbs}
      <EuiFlexGroup
        responsive={!!responsive}
        css={contentStyles.euiPageHeaderContent__top}
        className="euiPageHeaderContent__top"
        alignItems={
          alignItems === 'bottom'
            ? 'flexEnd'
            : alignItems === 'top'
            ? 'flexStart'
            : alignItems
        }
        gutterSize="l"
        wrap
      >
        {isResponsiveBreakpoint && responsive === 'reverse' ? (
          <>
            {rightSideFlexItem}
            {leftSideFlexItem}
          </>
        ) : (
          <>
            {leftSideFlexItem}
            {rightSideFlexItem}
          </>
        )}
      </EuiFlexGroup>
      {bottomContentNode}
    </div>
  );
};
