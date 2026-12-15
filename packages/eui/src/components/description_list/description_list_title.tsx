/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { HTMLAttributes, FunctionComponent, useContext } from 'react';
import classNames from 'classnames';

import { useEuiMemoizedStyles } from '../../services';
import { CommonProps } from '../common';

import { EuiDescriptionListContext } from './description_list_context';
import { euiDescriptionListTitleStyles } from './description_list_title.styles';

// Export required for correct inference by HOCs
export interface EuiDescriptionListTitleProps
  extends CommonProps,
    HTMLAttributes<HTMLElement> {}

/**
 * A title (`<dt>`) inside `EuiDescriptionList`. Styled from the list's `type`, `textStyle`, `compressed` and `align`.
 *
 * @see {@link https://eui.elastic.co/docs/components/description-list/|EuiDescriptionListTitle documentation}
 * @see {@link https://eui.elastic.co/docs/components/description-list.md|EuiDescriptionListTitle documentation as Markdown, for agents}
 */
export const EuiDescriptionListTitle: FunctionComponent<
  EuiDescriptionListTitleProps
> = ({ children, className, ...rest }) => {
  const { type, textStyle, compressed, align, rowGutterSize } = useContext(
    EuiDescriptionListContext
  );

  const styles = useEuiMemoizedStyles(euiDescriptionListTitleStyles);

  let conditionalStyles = compressed
    ? [
        textStyle !== 'reverse'
          ? styles.fontStyles.compressed
          : styles.fontStyles.reverse,
      ]
    : [styles.fontStyles[textStyle]];

  switch (type) {
    case 'inline':
      conditionalStyles = compressed
        ? [styles.inlineStyles.compressed]
        : [styles.inlineStyles.normal];
      break;
    case 'row':
      conditionalStyles.push(styles[rowGutterSize]);
      break;
    case 'column':
      if (align === 'center') {
        conditionalStyles.push(styles.right);
      }
      break;
  }

  const cssStyles = [
    styles.euiDescriptionList__title,
    styles[type],
    ...conditionalStyles,
  ];

  const classes = classNames('euiDescriptionList__title', className);

  return (
    <dt className={classes} css={cssStyles} {...rest}>
      {children}
    </dt>
  );
};
EuiDescriptionListTitle.displayName = 'EuiDescriptionListTitle';
