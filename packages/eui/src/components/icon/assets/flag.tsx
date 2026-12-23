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
const EuiIconFlag = ({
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
      d="M2 1h1v1.27c.918-.27 2.658-.516 5.147.252 1.726.533 3.025.527 3.877.4.427-.064.744-.16.949-.235a3 3 0 0 0 .271-.116l.007-.004L14 2.13v7.157l-.249.145L13.5 9l.251.433-.002.001-.003.002-.009.005a1 1 0 0 1-.111.056q-.108.054-.307.128a6 6 0 0 1-1.147.285c-1 .15-2.451.144-4.32-.432-1.725-.533-3.024-.527-3.876-.4A5 5 0 0 0 3 9.325V15H2zm1 7.27a6 6 0 0 1 .828-.18c1-.15 2.451-.144 4.32.432 1.725.533 3.024.527 3.876.4.427-.064.744-.16.949-.235l.027-.01V3.73a6 6 0 0 1-.828.18c-1 .15-2.451.144-4.32-.432-2.611-.806-4.256-.38-4.852-.154z"
      clipRule="evenodd"
    />
  </svg>
);
export const icon = EuiIconFlag;
