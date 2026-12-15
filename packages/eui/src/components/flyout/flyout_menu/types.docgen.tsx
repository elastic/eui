/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

// This file only exists so that `eui-docgen` (website) and Storybook can find
// the props of plain TypeScript interfaces and their descriptions.
// NOTE: This file should *NOT* be exported publicly.
// @see packages/eui-docgen

import React, { FunctionComponent } from 'react';
import { EuiFlyoutMenuAction as EuiFlyoutMenuActionType } from './types';

/**
 * @see {@link https://eui.elastic.co/docs/components/flyout/|EuiFlyoutMenuAction documentation}
 * @see {@link https://eui.elastic.co/docs/components/flyout.md|EuiFlyoutMenuAction documentation as Markdown, for agents}
 */
export const EuiFlyoutMenuAction: FunctionComponent<
  EuiFlyoutMenuActionType
> = () => <></>;
