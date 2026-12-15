/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { forwardRef, HTMLAttributes } from 'react';
import classNames from 'classnames';
import { CommonProps } from '../common';
import { useEuiMemoizedStyles } from '../../services';
import { euiFlyoutFooterStyles } from './flyout_footer.styles';

export type EuiFlyoutFooterProps = HTMLAttributes<HTMLDivElement> & CommonProps;

/**
 * Footer section of a flyout, usually holding the actions.
 *
 * @example
 * ```tsx
 * const [isOpen, setIsOpen] = useState(false);
 *
 * const titleId = useGeneratedHtmlId({ prefix: 'flyoutTitle' });
 *
 * <>
 *   <EuiButton onClick={() => setIsOpen(true)}>Show flyout</EuiButton>
 *   {isOpen && (
 *     <EuiFlyout
 *       aria-labelledby={titleId}
 *       onClose={() => setIsOpen(false)}
 *     >
 *       <EuiFlyoutHeader hasBorder>
 *         <EuiTitle size="m">
 *           <h2 id={titleId}>Flyout title</h2>
 *         </EuiTitle>
 *       </EuiFlyoutHeader>
 *       <EuiFlyoutBody>Flyout body</EuiFlyoutBody>
 *       <EuiFlyoutFooter>
 *         <EuiButton onClick={() => setIsOpen(false)}>Close</EuiButton>
 *       </EuiFlyoutFooter>
 *     </EuiFlyout>
 *   )}
 * </>
 * ```
 * @see {@link https://eui.elastic.co/docs/components/flyout/|EuiFlyoutFooter documentation}
 * @see {@link https://eui.elastic.co/docs/components/flyout.md|EuiFlyoutFooter documentation as Markdown, for agents}
 */
export const EuiFlyoutFooter = forwardRef<HTMLDivElement, EuiFlyoutFooterProps>(
  ({ children, className, ...rest }, ref) => {
    const classes = classNames('euiFlyoutFooter', className);

    const styles = useEuiMemoizedStyles(euiFlyoutFooterStyles);

    return (
      <div className={classes} css={styles.euiFlyoutFooter} {...rest} ref={ref}>
        {children}
      </div>
    );
  }
);

EuiFlyoutFooter.displayName = 'EuiFlyoutFooter';
