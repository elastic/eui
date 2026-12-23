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
const EuiIconTextStrike = ({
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
    <path d="M10.834 9.5q.061.154.097.323c.088.435.028.897-.182 1.377A2.993 2.993 0 0 1 6 12.231V13H5v-2.977L4.999 10H6v.019c.005.545.227 1.037.585 1.395A2 2 0 0 0 7.999 12a2.01 2.01 0 0 0 1.834-1.2c.142-.324.158-.577.117-.777a1.14 1.14 0 0 0-.278-.523zM14 8.5H2v-1h12zM11 6H9.999a1.995 1.995 0 0 0-2-2 2.01 2.01 0 0 0-1.834 1.2c-.142.324-.158.577-.117.778q.055.268.278.522H5.164a2 2 0 0 1-.097-.323C4.98 5.742 5.04 5.28 5.25 4.8A3.01 3.01 0 0 1 7.999 3c.77 0 1.47.292 2.001.769V3h1z" />
  </svg>
);
export const icon = EuiIconTextStrike;
