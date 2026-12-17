/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, {
  ComponentPropsWithoutRef,
  ComponentRef,
  ElementType,
  ForwardedRef,
  forwardRef,
  FunctionComponent,
  PropsWithChildren,
  ReactElement,
  Ref,
  useContext,
  useMemo,
  useState,
} from 'react';
import { Global } from '@emotion/react';
import classNames from 'classnames';

import { euiContainerCSS } from '../../global_styling/mixins/_container_query';
import {
  EUI_BREAKPOINT_CONTAINER,
  EUI_BREAKPOINT_CONTAINER_ATTRIBUTE,
  EuiBreakpointContainerContext,
  EuiBreakpointContainerEnabledContext,
} from '../../services/breakpoint';
import { useCombinedRefs } from '../../services';
import { CommonProps } from '../common';
import { BreakpointScopeProviders } from './breakpoint_scope';

const breakpointContainerCSS = euiContainerCSS(
  'inline-size',
  EUI_BREAKPOINT_CONTAINER
);
const bodyFallbackStyles = {
  body: { container: `${EUI_BREAKPOINT_CONTAINER} / inline-size` },
};

/**
 * @beta
 */
export type EuiBreakpointContainerProps<
  TComponent extends ElementType = 'div'
> = PropsWithChildren &
  CommonProps &
  ComponentPropsWithoutRef<TComponent> & {
    /**
     * HTML element or React component rendered as the breakpoint container.
     * Its inline size must be determined from outside (not shrink-to-fit
     * content), and callers should wrap rather than overriding `container-name`
     * on this element.
     */
    component?: TComponent;
  };

const EuiBreakpointContainerInternal = <TComponent extends ElementType>(
  {
    children,
    className,
    component = 'div' as TComponent,
    ...rest
  }: EuiBreakpointContainerProps<TComponent>,
  ref: ForwardedRef<ComponentRef<TComponent>>
): ReactElement<EuiBreakpointContainerProps<TComponent>, TComponent> => {
  const parentEnabled = useContext(EuiBreakpointContainerEnabledContext);
  const parentContainer = useContext(EuiBreakpointContainerContext);
  const [containerElement, setContainerElement] = useState<HTMLElement | null>(
    null
  );

  const refs = useMemo(
    () => [setContainerElement as Ref<HTMLElement>, ref as Ref<HTMLElement>],
    [ref]
  );
  const combinedRef = useCombinedRefs(refs);

  const classes = classNames('euiBreakpointContainer', className);
  const Component = component as FunctionComponent<CommonProps & typeof rest>;

  return (
    <Component
      {...rest}
      {...{ [EUI_BREAKPOINT_CONTAINER_ATTRIBUTE]: '' }}
      ref={combinedRef}
      className={classes}
      css={breakpointContainerCSS}
    >
      {!parentEnabled && <Global styles={bodyFallbackStyles} />}
      <BreakpointScopeProviders
        enabled={true}
        container={containerElement ?? parentContainer}
      >
        {children}
      </BreakpointScopeProviders>
    </Component>
  );
};

/**
 * Makes an element an `euiBreakpointContainer` inline-size container and scopes
 * descendant EUI CSS breakpoint mixins and JS breakpoint hooks to its width.
 *
 * @see {@link https://eui.elastic.co/docs/utilities/container-queries/#breakpoint-containers|EuiBreakpointContainer documentation}
 * @beta
 */
export const EuiBreakpointContainer = forwardRef(
  EuiBreakpointContainerInternal
) as (<
  TComponent extends ElementType = 'div',
  TComponentRef = ComponentRef<TComponent>
>(
  props: EuiBreakpointContainerProps<TComponent> & {
    ref?: Ref<TComponentRef>;
  }
) => ReactElement) & { displayName?: string };

EuiBreakpointContainer.displayName = 'EuiBreakpointContainer';
