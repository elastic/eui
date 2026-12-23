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
const EuiIconTableInfo = ({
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
    <path d="M12 13h1v1h-3v-1h1v-1h-.5v-1H12zm-.5-4a.5.5 0 1 1 0 1 .5.5 0 0 1 0-1" />
    <path
      fillRule="evenodd"
      d="M11.5 7a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9m0 1a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7"
      clipRule="evenodd"
    />
    <path
      fillRule="evenodd"
      d="M14 1a1 1 0 0 1 1 1v5.257a5.5 5.5 0 0 0-1-.656V5H2v9h4.602q.274.538.656 1H2a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1zM2 4h12V2H2z"
      clipRule="evenodd"
    />
    <path d="M5 13H3v-1h2zm0-3H3V9h2zm0-3H3V6h2zm3 0H6V6h2z" />
  </svg>
);
export const icon = EuiIconTableInfo;
