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
import { euiFlyoutHeaderStyles } from './flyout_header.styles';

export type EuiFlyoutHeaderProps = HTMLAttributes<HTMLDivElement> &
  CommonProps & {
    /**
     * Adds a bottom border that separates the header from the body.
     */
    hasBorder?: boolean;
  };

/**
 * Header section of a flyout, usually holding the title.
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
 * @see {@link https://eui.elastic.co/docs/components/flyout/|EuiFlyoutHeader documentation}
 * @see {@link https://eui.elastic.co/docs/components/flyout.md|EuiFlyoutHeader documentation as Markdown, for agents}
 */
export const EuiFlyoutHeader = forwardRef<HTMLDivElement, EuiFlyoutHeaderProps>(
  ({ children, className, hasBorder = false, ...rest }, ref) => {
    const classes = classNames('euiFlyoutHeader', className);

    const styles = useEuiMemoizedStyles(euiFlyoutHeaderStyles);
    const cssStyles = [styles.euiFlyoutHeader, hasBorder && styles.hasBorder];

    return (
      <div className={classes} css={cssStyles} {...rest} ref={ref}>
        {children}
      </div>
    );
  }
);

EuiFlyoutHeader.displayName = 'EuiFlyoutHeader';
