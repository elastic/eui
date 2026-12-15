/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { FunctionComponent, HTMLAttributes, ReactNode } from 'react';
import classNames from 'classnames';

import { CommonProps } from '../../common';

import { EuiFlexGroup, EuiFlexItem } from '../../flex';
import { useEuiMemoizedStyles, useGeneratedHtmlId } from '../../../services';

import { euiHeaderAlertStyles } from './header_alert.styles';

export type EuiHeaderAlertProps = CommonProps &
  Omit<HTMLAttributes<HTMLDivElement>, 'title'> & {
    /**
     * Adds a link to the alert.
     */
    action?: ReactNode;
    /**
     * Date or time the alert was created, shown above the title in small gray text.
     */
    date: ReactNode;
    /**
     * Body text of the alert, shown below the title.
     */
    text?: ReactNode;
    /**
     * Title of the alert, rendered as an `h3`. Also names the alert's `article` element.
     */
    title: ReactNode;
    /**
     * Badge shown next to the date, for example an `EuiBadge`.
     */
    badge?: ReactNode;
  };

/**
 * Single notification entry, typically listed in a flyout or popover opened from the header.
 *
 * @see {@link https://eui.elastic.co/docs/components/header/|EuiHeaderAlert documentation}
 * @see {@link https://eui.elastic.co/docs/components/header.md|EuiHeaderAlert documentation as Markdown, for agents}
 */
export const EuiHeaderAlert: FunctionComponent<EuiHeaderAlertProps> = ({
  action,
  className,
  date,
  text,
  title,
  badge,
  ...rest
}) => {
  const styles = useEuiMemoizedStyles(euiHeaderAlertStyles);

  const classes = classNames('euiHeaderAlert', className);

  const ariaId = useGeneratedHtmlId();

  return (
    <article
      aria-labelledby={`${ariaId}-title`}
      className={classes}
      css={styles.euiHeaderAlert}
      {...rest}
    >
      <EuiFlexGroup justifyContent="spaceBetween">
        <EuiFlexItem>
          <div
            className="euiHeaderAlert__date"
            css={styles.euiHeaderAlert__date}
          >
            {date}
          </div>
        </EuiFlexItem>
        {badge && <EuiFlexItem grow={false}>{badge}</EuiFlexItem>}
      </EuiFlexGroup>

      <h3
        id={`${ariaId}-title`}
        className="euiHeaderAlert__title"
        css={styles.euiHeaderAlert__title}
      >
        {title}
      </h3>
      <div className="euiHeaderAlert__text" css={styles.euiHeaderAlert__text}>
        {text}
      </div>
      {action && (
        <div
          className="euiHeaderAlert__action"
          css={styles.euiHeaderAlert__action}
        >
          {action}
        </div>
      )}
    </article>
  );
};
