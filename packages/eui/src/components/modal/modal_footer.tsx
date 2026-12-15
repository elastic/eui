/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { FunctionComponent, HTMLAttributes } from 'react';
import classnames from 'classnames';
import { CommonProps } from '../common';

import { useEuiMemoizedStyles } from '../../services';
import { euiModalFooterStyles } from './modal_footer.styles';

export type EuiModalFooterProps = FunctionComponent<
  HTMLAttributes<HTMLDivElement> & CommonProps
>;

/**
 * Bottom section of a modal that holds its actions.
 *
 * @example
 * ```tsx
 * const [isOpen, setIsOpen] = useState(false);
 *
 * <>
 *   <EuiButton onClick={() => setIsOpen(true)}>Save dashboard</EuiButton>
 *   {isOpen && (
 *     <EuiModal
 *       aria-labelledby="modalTitleId"
 *       onClose={() => setIsOpen(false)}
 *     >
 *       <EuiModalHeader>
 *         <EuiModalHeaderTitle id="modalTitleId">
 *           Save dashboard
 *         </EuiModalHeaderTitle>
 *       </EuiModalHeader>
 *       <EuiModalBody>
 *         Name your dashboard so you can find it later.
 *       </EuiModalBody>
 *       <EuiModalFooter>
 *         <EuiButtonEmpty onClick={() => setIsOpen(false)}>
 *           Cancel
 *         </EuiButtonEmpty>
 *         <EuiButton fill onClick={() => setIsOpen(false)}>
 *           Save
 *         </EuiButton>
 *       </EuiModalFooter>
 *     </EuiModal>
 *   )}
 * </>
 * ```
 * @see {@link https://eui.elastic.co/docs/components/modal/|EuiModalFooter documentation}
 * @see {@link https://eui.elastic.co/docs/components/modal.md|EuiModalFooter documentation as Markdown, for agents}
 */
export const EuiModalFooter: EuiModalFooterProps = ({
  className,
  children,
  ...rest
}) => {
  const classes = classnames('euiModalFooter', className);

  const styles = useEuiMemoizedStyles(euiModalFooterStyles);
  const cssStyles = [styles.euiModalFooter];

  return (
    <div css={cssStyles} className={classes} {...rest}>
      {children}
    </div>
  );
};
