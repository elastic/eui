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
const EuiIconDashedCircle = ({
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
      d="M1 8q.001-.56.086-1.096l.987.156a6 6 0 0 0 0 1.88l-.987.155A7 7 0 0 1 1 8m14 0q0 .56-.087 1.095l-.986-.155a6 6 0 0 0 0-1.88l.986-.156Q14.999 7.44 15 8M3.886 2.337l.588.808c-.51.37-.959.82-1.33 1.329l-.807-.588a7 7 0 0 1 1.549-1.55Zm8.227 0a7 7 0 0 1 1.55 1.549l-.808.588c-.37-.51-.82-.959-1.329-1.33zM8 1q.559.001 1.095.086l-.155.987a6 6 0 0 0-1.88 0l-.156-.987A7 7 0 0 1 8 1M3.145 11.526c.37.51.82.959 1.329 1.33l-.588.806a7 7 0 0 1-1.55-1.549z"
      clipRule="evenodd"
    />
    <path d="M8 14q.481 0 .94-.073l.155.986A7 7 0 0 1 8 15q-.56 0-1.096-.087l.156-.986q.459.072.94.073m5.662-1.887a7 7 0 0 1-1.549 1.55l-.587-.808c.51-.37.959-.82 1.33-1.329z" />
  </svg>
);
export const icon = EuiIconDashedCircle;
