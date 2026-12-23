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
const EuiIconRocket = ({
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
    <path d="m3.854 12.854-2.5 2.5-.708-.707 2.5-2.5zm2.11-.169-1 2.5-.928-.37 1-2.5z" />
    <path
      fillRule="evenodd"
      d="M15 2c0 2.2-1 4.281-2.718 5.655L12 7.881V11a1 1 0 0 1-.293.707l-2.98 2.981-1.498-2.992-.104.085A1 1 0 0 1 6.5 12h-.018l-.02-.001q-.023 0-.05-.002a2.3 2.3 0 0 1-.54-.111 2.76 2.76 0 0 1-1.079-.679 2.76 2.76 0 0 1-.679-1.078 2.3 2.3 0 0 1-.111-.54L4 9.539v-.038L5 9.5s0 .5.5 1 1 .5 1 .5l5.157-4.126A6.2 6.2 0 0 0 13.35 4.77l.04-.083.075-.162.036-.085.063-.15.04-.11a6 6 0 0 0 .136-.405l.022-.072A6.2 6.2 0 0 0 14 2q-.508 0-1.001.081l-.282.052a6 6 0 0 0-.41.101l-.092.027q-.083.025-.164.052l-.09.03-.143.052-.118.044-.141.06q-.053.021-.107.046-.07.03-.14.064l-.09.044q-.08.04-.16.081l-.03.019a6.2 6.2 0 0 0-1.906 1.59L5.218 9.227 5 9.5H4a1 1 0 0 1 .219-.625l.084-.105-2.991-1.496 2.981-2.981A1 1 0 0 1 5 4h3.12l.225-.282A7.24 7.24 0 0 1 14 1h1zm-6.972 9.058L9 13l2-2V8.68zM3 7l1.941.97L7.32 5H5z"
      clipRule="evenodd"
    />
    <path d="m3.686 10.964-2.5 1-.372-.928 2.5-1zM11 4a1 1 0 1 1 0 2 1 1 0 0 1 0-2" />
  </svg>
);
export const icon = EuiIconRocket;
