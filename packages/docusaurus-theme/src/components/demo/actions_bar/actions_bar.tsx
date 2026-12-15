/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import { EuiFlexGroup, useEuiMemoizedStyles, UseEuiTheme } from '@elastic/eui';
import { css } from '@emotion/react';
import { extraActions } from '@theme/Demo/actions';
import { DemoSourceMeta, ExtraFiles } from '../demo';

export interface DemoActionsBarProps {
  activeSource: DemoSourceMeta | null;
  sources: DemoSourceMeta[];
  extraFiles?: ExtraFiles;
  previewWrapperSource?: string;
}

const getDemoActionsBarStyles = ({ euiTheme }: UseEuiTheme) => ({
  actionsBar: css`
    padding: 0 ${euiTheme.size.s} ${euiTheme.size.xs};
  `,
});

export const DemoActionsBar = ({
  activeSource,
  sources,
  extraFiles,
  previewWrapperSource,
}: DemoActionsBarProps) => {
  const styles = useEuiMemoizedStyles(getDemoActionsBarStyles);

  return (
    <EuiFlexGroup
      alignItems="center"
      justifyContent="flexEnd"
      css={styles.actionsBar}
      gutterSize="s"
    >
      {extraActions.map((ActionComponent) => (
        <ActionComponent
          key={ActionComponent.displayName ?? ActionComponent.name}
          sources={sources}
          extraFiles={extraFiles}
          previewWrapperSource={previewWrapperSource}
          activeSource={activeSource}
        />
      ))}
    </EuiFlexGroup>
  );
};
