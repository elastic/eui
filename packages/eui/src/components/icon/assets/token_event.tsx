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
const EuiIconTokenEvent = ({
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
      d="M11.225 5.656q0 .634-.318 1.102-.316.467-.898.775a5.4 5.4 0 0 1-1.392.485q-.81.175-1.798.229a6.047 6.047 0 0 0-.035.67q0 .387.062.757.06.37.22.652.159.282.432.458t.696.176q.317 0 .766-.132.45-.132.96-.467.16-.105.256-.176a.37.37 0 0 1 .22-.07q.177 0 .238.185a1 1 0 0 1 .062.255 7 7 0 0 1-.573.467 5 5 0 0 1-.775.467q-.433.211-.934.361t-1.03.15q-.812 0-1.322-.264a2.1 2.1 0 0 1-.793-.688 2.6 2.6 0 0 1-.388-.933 5 5 0 0 1-.106-1.005q0-.951.309-1.868.308-.916.88-1.638.574-.723 1.366-1.163A3.57 3.57 0 0 1 9.093 4q.899 0 1.515.379.617.378.617 1.277m-2.467-.951q-.335 0-.635.238-.3.237-.546.643-.246.405-.423.925a6.4 6.4 0 0 0-.264 1.101q.705-.07 1.18-.264.476-.195.758-.467.282-.273.405-.617t.124-.713q0-.405-.168-.626a.52.52 0 0 0-.431-.22"
    />
  </svg>
);
export const icon = EuiIconTokenEvent;
