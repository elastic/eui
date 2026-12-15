/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { FunctionComponent, isValidElement, ReactNode } from 'react';
import { IconType } from '../icon';
import { EuiAvatar } from '../avatar';
import { useEuiMemoizedStyles } from '../../services';
import { euiTimelineItemIconStyles } from './timeline_item_icon.styles';
import { EuiTimelineItemVerticalAlign } from './timeline_item';

export interface EuiTimelineItemIconProps {
  /**
   * Any `ReactNode`, but preferably `EuiAvatar`, or an `IconType` such as a `string`. An icon type is rendered inside a subdued `EuiAvatar`.
   */
  icon: ReactNode | IconType;
  /**
   * Aligns the icon vertically against the event: `top` or `center`.
   */
  verticalAlign?: EuiTimelineItemVerticalAlign;
  /**
   * Accessible name for the icon, used only when `icon` is an `IconType`. Used as the avatar's `name`, so set it when the icon conveys meaning.
   */
  iconAriaLabel?: string;
}

/**
 * The icon of an `EuiTimelineItem`, placed beside the event.
 *
 * @see {@link https://eui.elastic.co/docs/components/timeline/|EuiTimelineItemIcon documentation}
 * @see {@link https://eui.elastic.co/docs/components/timeline.md|EuiTimelineItemIcon documentation as Markdown, for agents}
 */
export const EuiTimelineItemIcon: FunctionComponent<
  EuiTimelineItemIconProps
> = ({ icon, verticalAlign = 'center', iconAriaLabel }) => {
  const styles = useEuiMemoizedStyles(euiTimelineItemIconStyles);

  const cssStyles = [styles.euiTimelineItemIcon, styles[verticalAlign]];
  const cssContentStyles = styles.euiTimelineItemIcon__content;

  const ariaLabel = iconAriaLabel ? iconAriaLabel : '';

  const iconRender = isValidElement(icon) ? (
    icon
  ) : (
    <EuiAvatar color="subdued" name={ariaLabel} iconType={icon as IconType} />
  );

  return (
    <div css={cssStyles}>
      <div css={cssContentStyles}>{iconRender}</div>
    </div>
  );
};
