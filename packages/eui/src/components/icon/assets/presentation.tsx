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
const EuiIconPresentation = ({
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
      d="M6 13a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1v-3h1v3h3v-3h3.5a.5.5 0 0 0 0-1H4c-2 0-2 1-2 1-.995 0-1-.002-1-.002v-.015l.001-.018a1 1 0 0 1 .013-.15q.015-.122.069-.288a1.9 1.9 0 0 1 .46-.734q.347-.35.89-.552a2 2 0 0 1 .665-3.025l.05-.024q.07-.033.142-.06.038-.015.074-.028A2 2 0 0 1 4 5a2 2 0 0 1 1.73 3H8.5a1.5 1.5 0 0 1 .645.147l2.502-2.5.707.707-2.502 2.5A1.5 1.5 0 0 1 8.5 11H6zM4 6a1 1 0 1 0 0 2 1 1 0 0 0 0-2"
      clipRule="evenodd"
    />
    <path d="M14 3H4v1c-.351 0-.687.063-1 .174V2h12v11H7v-1h7z" />
  </svg>
);
export const icon = EuiIconPresentation;
