/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { FunctionComponent, HTMLAttributes } from 'react';
import classNames from 'classnames';

import { useEuiMemoizedStyles } from '../../../services';
import { CommonProps } from '../../common';

import { euiHeaderSectionStyles } from './header_section.styles';

export type EuiHeaderSectionProps = CommonProps &
  HTMLAttributes<HTMLDivElement> & {
    /**
     * Pushes the section to one side of the header. `right` adds an auto start margin. `left` adds nothing, as sections align left by default.
     */
    side?: 'left' | 'right';
    /**
     * Lets the section take up the remaining space in the header instead of only its content width.
     */
    grow?: boolean;
  };

/**
 * Flex container that groups {@link EuiHeaderSectionItem}s on one side of an `EuiHeader`.
 *
 * @see {@link https://eui.elastic.co/docs/components/header/|EuiHeaderSection documentation}
 * @see {@link https://eui.elastic.co/docs/components/header.md|EuiHeaderSection documentation as Markdown, for agents}
 */
export const EuiHeaderSection: FunctionComponent<EuiHeaderSectionProps> = ({
  side,
  children,
  className,
  grow = false,
  ...rest
}) => {
  const styles = useEuiMemoizedStyles(euiHeaderSectionStyles);
  const cssStyles = [
    styles.euiHeaderSection,
    grow && styles.grow,
    side && styles[side],
  ];

  const classes = classNames('euiHeaderSection', className);

  return (
    <div className={classes} css={cssStyles} {...rest}>
      {children}
    </div>
  );
};
