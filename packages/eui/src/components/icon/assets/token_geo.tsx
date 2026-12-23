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
const EuiIconTokenGeo = ({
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
      d="M8 3c1.636 0 3.088.785 4 2 .628.836 1 1.875 1 3a4.98 4.98 0 0 1-.999 3H12a5 5 0 0 1-4 2 5 5 0 0 1-4-1.999V11a5 5 0 0 1 4-8m.948 8H7.052c.277.626.623 1 .948 1s.67-.374.948-1M6 11l-.645.001q.413.364.914.606A6 6 0 0 1 6 11.001m4.645.001H10a6 6 0 0 1-.269.606q.501-.242.914-.606m-5.133-2.5H4.031c.068.54.243 1.048.505 1.5h1.172a9 9 0 0 1-.196-1.5m3.975 0H6.513c.03.544.104 1.05.21 1.5h2.553c.107-.45.182-.956.21-1.5m2.482 0h-1.481a9 9 0 0 1-.196 1.5h1.172c.262-.452.437-.96.505-1.5M5.708 6 4.535 6c-.261.452-.437.96-.504 1.5h1.481A9 9 0 0 1 5.708 6m3.568 0H6.724c-.107.449-.182.955-.21 1.499h2.973a8.5 8.5 0 0 0-.21-1.5M11.465 6h-1.173c.102.467.17.972.196 1.5h1.481a4 4 0 0 0-.504-1.5M6.269 4.393l-.124.062q-.43.226-.79.545H6a6 6 0 0 1 .269-.607M8 4c-.326 0-.671.375-.948 1h1.896C8.671 4.376 8.326 4 8 4m1.73.393.038.071q.125.252.232.536h.646a4 4 0 0 0-.915-.607"
    />
  </svg>
);
export const icon = EuiIconTokenGeo;
