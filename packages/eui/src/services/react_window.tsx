/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { forwardRef, HTMLAttributes, UIEvent } from 'react';
import { flushSync } from 'react-dom';

// Scroll is a continuous event, so a concurrent root renders react-window's
// update after paint and newly scrolled-in rows show up blank for a frame.
// Render them before paint, like a legacy root.
export const flushSyncScroll = <T extends Element>(
  onScroll?: (event: UIEvent<T>) => void
) =>
  onScroll
    ? (event: UIEvent<T>) => flushSync(() => onScroll(event))
    : undefined;

export const FlushSyncOuterElement = forwardRef<
  HTMLDivElement,
  HTMLAttributes<HTMLDivElement>
>(({ onScroll, ...rest }, ref) => (
  <div ref={ref} {...rest} onScroll={flushSyncScroll(onScroll)} />
));
FlushSyncOuterElement.displayName = 'EuiFlushSyncOuterElement';
