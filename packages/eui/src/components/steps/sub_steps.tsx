/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { HTMLAttributes, FunctionComponent } from 'react';
import classNames from 'classnames';
import { CommonProps } from '../common';
import { useEuiMemoizedStyles } from '../../services';
import { euiSubStepsStyles } from './sub_steps.styles';

export type EuiSubStepsProps = FunctionComponent<
  HTMLAttributes<HTMLDivElement> & CommonProps
>;

/**
 * A shaded container for sub-steps inside an `EuiStep`. Ordered lists in it use lowercase letters.
 *
 * @example
 * ```tsx
 * const steps = [
 *   {
 *     title: 'Install the package',
 *     children: (
 *       <EuiText>
 *         <p>Complete these steps in order.</p>
 *         <EuiSubSteps>
 *           <ol>
 *             <li>Open a terminal.</li>
 *             <li>Run the install command.</li>
 *           </ol>
 *         </EuiSubSteps>
 *       </EuiText>
 *     ),
 *   },
 *   {
 *     title: 'Start the server',
 *     children: (
 *       <EuiText>
 *         <p>Run the start command.</p>
 *       </EuiText>
 *     ),
 *   },
 * ];
 *
 * <EuiSteps steps={steps} />
 * ```
 * @see {@link https://eui.elastic.co/docs/components/steps/|EuiSubSteps documentation}
 * @see {@link https://eui.elastic.co/docs/components/steps.md|EuiSubSteps documentation as Markdown, for agents}
 */
export const EuiSubSteps: EuiSubStepsProps = ({
  children,
  className,
  ...rest
}) => {
  const classes = classNames('euiSubSteps', className);
  const styles = useEuiMemoizedStyles(euiSubStepsStyles);
  const cssStyles = [styles.euiSubSteps];

  return (
    <div className={classes} css={cssStyles} {...rest}>
      {children}
    </div>
  );
};
