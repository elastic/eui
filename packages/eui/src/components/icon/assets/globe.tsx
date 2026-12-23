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
const EuiIconGlobe = ({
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
      d="M15 8A7 7 0 1 1 1 8a7 7 0 0 1 14 0M7.397 2.347C7.64 2.08 7.844 2 8 2s.36.08.603.347.485.682.698 1.236q.077.2.146.417H6.553q.07-.218.146-.417c.213-.554.455-.969.698-1.236M6.007 7.5c.028-.907.129-1.753.285-2.5h3.416c.156.747.257 1.593.284 2.5H6.008Zm-.241-4.276A9 9 0 0 0 5.508 4h-1.98a6 6 0 0 1 2.695-1.733 6 6 0 0 0-.457.957M5.272 5h-2.47a6 6 0 0 0-.781 2.5h2.986A15.6 15.6 0 0 1 5.272 5m7.925 0h-2.47c.149.768.24 1.612.266 2.5h2.986a6 6 0 0 0-.782-2.5m-2.705-1h1.98a6 6 0 0 0-2.695-1.733c.17.285.323.608.457.957q.141.365.258.776M2.02 8.5h2.986c.025.888.117 1.732.265 2.5h-2.47a6 6 0 0 1-.781-2.5M3.528 12a6 6 0 0 0 2.695 1.733 6 6 0 0 1-.457-.957A9 9 0 0 1 5.508 12zm3.025 0q.07.218.146.417c.213.554.455.969.698 1.236S7.844 14 8 14s.36-.08.603-.347.485-.682.698-1.236q.077-.2.146-.417zm3.939 0a9 9 0 0 1-.258.776 6 6 0 0 1-.457.957A6 6 0 0 0 12.472 12zm2.705-1h-2.47c.149-.768.24-1.612.266-2.5h2.986a6 6 0 0 1-.782 2.5m-3.489 0H6.292a14.4 14.4 0 0 1-.284-2.5h3.984a14.4 14.4 0 0 1-.284 2.5"
      clipRule="evenodd"
    />
  </svg>
);
export const icon = EuiIconGlobe;
