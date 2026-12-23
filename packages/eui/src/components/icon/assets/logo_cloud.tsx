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
const EuiIconLogoCloud = ({
  title,
  titleId,
  ...props
}: SVGProps<SVGSVGElement> & SVGRProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={32}
    height={32}
    viewBox="0 0 32 32"
    aria-labelledby={titleId}
    {...props}
  >
    {title ? <title id={titleId}>{title}</title> : null}
    <g fill="none" fillRule="evenodd">
      <path
        d="M12.37 18.353c.032-.012.066-.015.1-.024A6 6 0 0 1 18 10V0C9.163 0 2 7.164 2 16c0 2.794.72 5.417 1.976 7.702a18.95 18.95 0 0 1 8.393-5.349"
        className="euiIcon__fillNegative"
      />
      <path
        fill="#0080D5"
        d="M18 0A15.96 15.96 0 0 0 5.717 5.75a16 16 0 0 0 7.541 5.032c.71.22 1.477.135 2.146-.188A5.94 5.94 0 0 1 18 10a5.94 5.94 0 0 1 2.596.594c.669.323 1.436.408 2.146.188a16 16 0 0 0 7.541-5.032A15.96 15.96 0 0 0 18 0"
      />
      <path
        fill="#00BFB3"
        d="M22.742 21.218c-.71-.22-1.478-.135-2.146.188A5.95 5.95 0 0 1 18 22a5.94 5.94 0 0 1-2.596-.594c-.669-.323-1.436-.408-2.146-.188a16 16 0 0 0-7.54 5.032A15.96 15.96 0 0 0 18 32c4.936 0 9.348-2.236 12.283-5.75a16 16 0 0 0-7.54-5.032"
      />
    </g>
  </svg>
);
export const icon = EuiIconLogoCloud;
