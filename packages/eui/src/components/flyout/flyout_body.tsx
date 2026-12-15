/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, {
  FunctionComponent,
  HTMLAttributes,
  ReactNode,
  Ref,
} from 'react';
import classNames from 'classnames';
import { CommonProps } from '../common';
import { useEuiMemoizedStyles } from '../../services';
import { euiFlyoutBodyStyles } from './flyout_body.styles';

export type EuiFlyoutBodyProps = HTMLAttributes<HTMLDivElement> &
  CommonProps & {
    /**
     * Use to display a banner at the top of the body. It is suggested to use `EuiCallOut` for it.
     */
    banner?: ReactNode;
    /**
     * Sets the `tabIndex` of the scrollable wrapper so keyboard users can scroll it with the arrow keys. Override the default `0` only if the content already has focusable children.
     */
    scrollableTabIndex?: number;
    /**
     * Ref to the scrollable wrapper element (`.euiFlyoutBody__overflow`) that holds the banner and the children.
     */
    scrollContainerRef?: Ref<HTMLDivElement>;
  };

/**
 * Scrollable content area of a flyout. Place it between `EuiFlyoutHeader` and `EuiFlyoutFooter`.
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
 * @see {@link https://eui.elastic.co/docs/components/flyout/|EuiFlyoutBody documentation}
 * @see {@link https://eui.elastic.co/docs/components/flyout.md|EuiFlyoutBody documentation as Markdown, for agents}
 */
export const EuiFlyoutBody: FunctionComponent<EuiFlyoutBodyProps> = ({
  children,
  className,
  banner,
  scrollableTabIndex = 0,
  scrollContainerRef,
  ...rest
}) => {
  const classes = classNames('euiFlyoutBody', className);

  const styles = useEuiMemoizedStyles(euiFlyoutBodyStyles);
  const overflowCssStyles = [
    styles.overflow.euiFlyoutBody__overflow,
    banner ? styles.overflow.hasBanner : styles.overflow.noBanner,
  ];

  return (
    <div className={classes} css={styles.euiFlyoutBody} {...rest}>
      <div
        tabIndex={scrollableTabIndex}
        className="euiFlyoutBody__overflow"
        css={overflowCssStyles}
        ref={scrollContainerRef}
        data-test-subj="euiFlyoutBodyOverflow"
      >
        {banner && (
          <div
            className="euiFlyoutBody__banner"
            css={styles.euiFlyoutBody__banner}
          >
            {banner}
          </div>
        )}
        <div className="euiFlyoutBody__overflowContent">{children}</div>
      </div>
    </div>
  );
};
