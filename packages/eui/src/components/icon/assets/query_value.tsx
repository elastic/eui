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
const EuiIconQueryValue = ({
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
    <path d="M9.5 6h-.786L10 9.537 11.286 6H10.5V5H13v1h-.65l-1.818 5H9.468L7.65 6H7V5h2.5z" />
    <path
      fillRule="evenodd"
      d="M10 2a6 6 0 1 1-4.499 2.031l.014-.015q.077-.087.158-.17l.053-.055q.205-.21.431-.398l.013-.012A5.98 5.98 0 0 1 10 2m0 1a5 5 0 1 0 0 10 5 5 0 0 0 0-10"
      clipRule="evenodd"
    />
    <path d="M5.099 3.002a7 7 0 0 0-.9 1.078 4.001 4.001 0 0 0 0 7.839q.397.586.9 1.078L5 13A5 5 0 0 1 5 3z" />
  </svg>
);
export const icon = EuiIconQueryValue;
