/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { PropsWithChildren } from 'react';

import { useEuiTheme } from '../../services';
import { logicalStyle } from '../../global_styling';

import { EuiComboBoxOptionOption } from './types';

/**
 * DRY util for rendering an option with its prepend and append properties
 */
export const EuiComboBoxOptionAppendPrepend = <T,>({
  children,
  option,
  classNamePrefix,
  marginSize = 'xs',
}: PropsWithChildren & {
  option?: EuiComboBoxOptionOption<T>;
  classNamePrefix?: string;
  marginSize?: 's' | 'xs' | 'xxs';
}) => {
  const { euiTheme } = useEuiTheme();
  const margin = euiTheme.size[marginSize];

  return (
    <>
      {option?.prepend && (
        <span
          className={`${classNamePrefix}__prepend`}
          css={{ ...logicalStyle('margin-right', margin), ...centerIcons }}
        >
          {option.prepend}
        </span>
      )}
      {children}
      {option?.append && (
        <span
          className={`${classNamePrefix}__append`}
          css={{ ...logicalStyle('margin-left', margin), ...centerIcons }}
        >
          {option.append}
        </span>
      )}
    </>
  );
};

// Fix vertical alignment of EuiIcons in prepend/append nodes
const centerIcons = { '.euiIcon': { display: 'block' } };

/**
 * Calls the callback when web fonts finish loading. That changes the width of
 * text that was measured before, without anything being resized.
 * `cleanup` stops listening.
 */
export const onFontsLoaded = (
  callback: () => void
): { cleanup: () => void } => {
  // No FontFaceSet during SSR or in jsdom: nothing to wait for
  if (typeof document === 'undefined' || !document.fonts) {
    return { cleanup: () => {} };
  }

  const { fonts } = document;
  fonts.addEventListener('loadingdone', callback);

  return { cleanup: () => fonts.removeEventListener('loadingdone', callback) };
};
