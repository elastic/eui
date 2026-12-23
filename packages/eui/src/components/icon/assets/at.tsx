/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

// THIS IS A GENERATED FILE. DO NOT MODIFY MANUALLY. @see scripts/compile-icons.js

import * as React from 'react';
import type { SVGProps } from 'react';
interface SVGRProps {
  title?: string;
  titleId?: string;
}
const EuiIconAt = ({
  title,
  titleId,
  ...props
}: SVGProps<SVGSVGElement> & SVGRProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={16}
    height={16}
    viewBox="0 0 16 16"
    aria-labelledby={titleId}
    {...props}
  >
    {title ? <title id={titleId}>{title}</title> : null}
    <path
      fillRule="evenodd"
      d="M8.001 1a6.98 6.98 0 0 1 4.95 2.05A6.98 6.98 0 0 1 15 8v.014l-.001.033q0 .044-.003.123a8 8 0 0 1-.264 1.717c-.134.47-.348.985-.695 1.39a2 2 0 0 1-.143.153 2 2 0 0 1-.921.515A2 2 0 0 1 12.5 12c-.668 0-1.175-.3-1.535-.72a3.4 3.4 0 0 1-.575-1.025C9.77 11.294 8.732 12 7.5 12 5.497 12 4 10.134 4 8s1.497-4 3.5-4c1 0 1.875.466 2.5 1.198V4h1v4.03l.004.1a6.3 6.3 0 0 0 .228 1.482c.115.404.277.765.493 1.016.202.236.445.372.776.372s.574-.136.776-.372c.215-.25.378-.61.494-1.015a6.4 6.4 0 0 0 .2-1.114c.014-.153.022-.281.026-.37q.004-.064.003-.099V8h-.001a5.98 5.98 0 0 0-1.756-4.242A5.98 5.98 0 0 0 8.001 2a5.98 5.98 0 0 0-4.243 1.758A5.98 5.98 0 0 0 2 8c0 1.536.585 3.07 1.757 4.242A5.98 5.98 0 0 0 8 14a6 6 0 0 0 3.539-1.156c.291.098.611.156.96.156l.187-.005q.123-.008.242-.025A6.98 6.98 0 0 1 8 15a6.98 6.98 0 0 1-4.95-2.05A6.98 6.98 0 0 1 .999 8c0-1.79.685-3.583 2.052-4.95A6.98 6.98 0 0 1 8 1ZM7.5 5C6.189 5 5 6.268 5 8s1.189 3 2.5 3S10 9.732 10 8 8.811 5 7.5 5"
      clipRule="evenodd"
    />
  </svg>
);
export const icon = EuiIconAt;
