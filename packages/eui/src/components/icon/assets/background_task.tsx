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
const EuiIconBackgroundTask = ({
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
      d="M11.157 9.013a1 1 0 0 1 .373.14l4 2.5a1 1 0 0 1 0 1.695l-4 2.5A1 1 0 0 1 10 15v-5l.009-.135a1 1 0 0 1 .407-.677l.1-.063a1 1 0 0 1 .641-.112M11 15l4-2.5-1.122-.702-.849-.53L11 10z"
      clipRule="evenodd"
    />
    <path d="M6.45 13.794a6 6 0 0 0 1.55.205v1a7 7 0 0 1-1.81-.24zm-2.692-1.552c.373.373.792.692 1.243.952l-.5.866a7 7 0 0 1-1.45-1.11zM2.205 9.55a6 6 0 0 0 .6 1.449l-.433.249-.433.25a7 7 0 0 1-.7-1.688l.483-.13zM8.001.999a7 7 0 0 1 7 7c0 .683-.1 1.342-.284 1.966l-.887-.555a6 6 0 0 0 .171-1.411 6 6 0 0 0-6-6zM2.805 4.997A6 6 0 0 0 2 7.998L1.001 8a7 7 0 0 1 .937-3.502l.867.5ZM6.45 2.201a6.04 6.04 0 0 0-2.692 1.554L3.405 3.4l-.353-.353a7.04 7.04 0 0 1 3.137-1.812l.26.966Z" />
  </svg>
);
export const icon = EuiIconBackgroundTask;
