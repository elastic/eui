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
const EuiIconTokenDimension = ({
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
    <path d="M12 10.5a.5.5 0 0 0-1 0v1a.5.5 0 0 0 .5.5h1a.5.5 0 0 0 0-1H12z" />
    <path
      fillRule="evenodd"
      d="M3 12h3.078q1.093 0 1.924-.383a3.5 3.5 0 1 0 2.053-3.306q.008-.152.008-.311 0-1.25-.493-2.145A3.3 3.3 0 0 0 8.18 4.48Q7.28 4 6.047 4H3zm6.787-2.321A2.5 2.5 0 0 0 11.5 14a2.5 2.5 0 1 0-1.713-4.321M6 10.156h-.828V5.844h.766q.625 0 1.054.191.434.192.656.66.227.47.227 1.305t-.223 1.305a1.3 1.3 0 0 1-.64.66q-.418.19-1.012.191"
    />
  </svg>
);
export const icon = EuiIconTokenDimension;
