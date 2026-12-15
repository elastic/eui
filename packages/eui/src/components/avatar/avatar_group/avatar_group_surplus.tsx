/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { FunctionComponent } from 'react';

import { useEuiMemoizedStyles } from '../../../services';
import { useEuiI18n } from '../../i18n';

import { EuiAvatarDisplay } from '../_avatar_display';
import type { EuiAvatarSize, EuiAvatarType } from '../avatar';
import { euiAvatarGroupStyles } from './avatar_group.styles';

const MAX_SURPLUS_DISPLAY = 99;

export interface EuiAvatarGroupSurplusProps {
  count: number;
  size: EuiAvatarSize;
  type: EuiAvatarType;
}

export const EuiAvatarGroupSurplus: FunctionComponent<
  EuiAvatarGroupSurplusProps
> = ({ count, size, type }) => {
  const groupStyles = useEuiMemoizedStyles(euiAvatarGroupStyles);

  const label = useEuiI18n(
    'euiAvatarGroupSurplus.overflowLabel',
    '{count} more',
    {
      count,
    }
  );
  const displayCount =
    count > MAX_SURPLUS_DISPLAY ? `${MAX_SURPLUS_DISPLAY}+` : `+${count}`;

  return (
    <EuiAvatarDisplay
      label={label}
      size={size}
      type={type}
      color="subdued"
      className="euiAvatarGroup__surplus"
      css={groupStyles.euiAvatarGroup__surplus}
      data-test-subj="euiAvatarGroup-surplus"
    >
      <span aria-hidden="true">{displayCount}</span>
    </EuiAvatarDisplay>
  );
};
