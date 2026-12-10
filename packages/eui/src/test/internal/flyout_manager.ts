/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import { act } from '@testing-library/react';

import { getFlyoutManagerStore } from '../../components/flyout/manager/store';

/**
 * Lets store-driven re-renders settle across the separate React roots that
 * portalled flyouts render in.
 */
export const flushCrossRoot = async () => {
  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 0));
  });
};

/** The `mainFlyoutId` of every session in the flyout manager store, oldest first. */
export const sessionMainIds = () =>
  getFlyoutManagerStore()
    .getState()
    .sessions.map((session) => session.mainFlyoutId);
