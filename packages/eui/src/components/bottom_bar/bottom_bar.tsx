/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import classNames from 'classnames';
import React, {
  CSSProperties,
  forwardRef,
  HTMLAttributes,
  useEffect,
  useState,
} from 'react';

import {
  useCombinedRefs,
  useEuiMemoizedStyles,
  useEuiThemeCSSVariables,
  EuiThemeProvider,
} from '../../services';
import { EuiScreenReaderOnly } from '../accessibility';
import { CommonProps, ExclusiveUnion } from '../common';
import { EuiI18n } from '../i18n';
import { useResizeObserver } from '../observer/resize_observer';
import { EuiPortal, EuiPortalProps } from '../portal';

import { euiBottomBarStyles } from './bottom_bar.styles';

export const PADDING_SIZES = ['none', 's', 'm', 'l'] as const;
type BottomBarPaddingSize = (typeof PADDING_SIZES)[number];

export const POSITIONS = ['static', 'fixed', 'sticky'] as const;
export type _BottomBarPosition = (typeof POSITIONS)[number];

type _BottomBarExclusivePositions = ExclusiveUnion<
  {
    position?: 'fixed';
    /**
     * Renders the bar in an `EuiPortal` appended to the document body. Pass an object to forward props to the portal.
     * Only works if `position` is `fixed`; other positions never use a portal.
     */
    usePortal?: boolean | EuiPortalProps;
    /**
     * Adds bottom padding to the document body equal to the bar height so the bar does not cover page content. Also sets the `--euiBottomBarOffset` CSS variable.
     * Only works if `usePortal` is true and `position` is `fixed`.
     */
    affordForDisplacement?: boolean;
  },
  {
    /**
     * CSS positioning of the bar. `static` and `sticky` keep it in the page flow, so `usePortal` and `affordForDisplacement` are ignored.
     */
    position: 'static' | 'sticky';
  }
>;
export type EuiBottomBarProps = CommonProps &
  HTMLAttributes<HTMLElement> &
  _BottomBarExclusivePositions & {
    /**
     * Padding inside the bar. Default is 'm'.
     */
    paddingSize?: BottomBarPaddingSize;
    /**
     * Class added to the document body while the bar is mounted and removed on unmount.
     */
    bodyClassName?: string;
    /**
     * Replaces the landmark label, the screen reader heading and the announcement shown when the bar mounts. Use a short description of the controls.
     *
     * @default Page level controls
     */
    landmarkHeading?: string;
    /**
     * Distance from the top edge when `fixed`, or the offset from the top of the window at which it sticks when `sticky`. Unset by default.
     * Has no effect on `static` positions.
     */
    top?: CSSProperties['top'];
    /**
     * Distance from the right edge when `fixed`.
     * Has no effect on `static` or `sticky` positions.
     */
    right?: CSSProperties['right'];
    /**
     * Distance from the bottom edge when `fixed`, or the offset from the bottom of the window at which it sticks when `sticky`.
     * Has no effect on `static` positions.
     */
    bottom?: CSSProperties['bottom'];
    /**
     * Distance from the left edge when `fixed`.
     * Has no effect on `static` or `sticky` positions.
     */
    left?: CSSProperties['left'];
  };

const _EuiBottomBar = forwardRef<
  HTMLElement, // type of element or component the ref will be passed to
  EuiBottomBarProps // what properties apart from `ref` the component accepts
>(
  (
    {
      position = 'fixed',
      paddingSize = 'm',
      affordForDisplacement = true,
      children,
      className,
      bodyClassName,
      landmarkHeading,
      usePortal = true,
      left = 0,
      right = 0,
      bottom = 0,
      top,
      style,
      ...rest
    },
    ref
  ) => {
    const styles = useEuiMemoizedStyles(euiBottomBarStyles);
    const { setGlobalCSSVariables } = useEuiThemeCSSVariables();

    // Force some props if `fixed` position, but not if the user has supplied these
    affordForDisplacement =
      position !== 'fixed' ? false : affordForDisplacement;
    usePortal = position !== 'fixed' ? false : usePortal;

    const [resizeRef, setResizeRef] = useState<HTMLElement | null>(null);
    const setRef = useCombinedRefs([setResizeRef, ref]);
    // TODO: Allow this hooke to be conditional
    const dimensions = useResizeObserver(resizeRef);

    useEffect(() => {
      if (affordForDisplacement && usePortal) {
        document.body.style.paddingBottom = `${dimensions.height}px`;

        // EUI doesn't use this css variable, but it is useful for consumers
        setGlobalCSSVariables({
          '--euiBottomBarOffset': `${dimensions.height}px`,
        });
      }

      if (bodyClassName) {
        document.body.classList.add(bodyClassName);
      }

      return () => {
        if (affordForDisplacement && usePortal) {
          document.body.style.paddingBottom = '';
          setGlobalCSSVariables({
            '--euiBottomBarOffset': null,
          });
        }

        if (bodyClassName) {
          document.body.classList.remove(bodyClassName);
        }
      };
    }, [
      affordForDisplacement,
      usePortal,
      dimensions,
      bodyClassName,
      setGlobalCSSVariables,
    ]);

    const classes = classNames(
      'euiBottomBar',
      `euiBottomBar--${position}`,
      className
    );

    const cssStyles = [
      styles.euiBottomBar,
      styles[position],
      styles[paddingSize],
    ];

    const newStyle = {
      left,
      right,
      bottom,
      top,
      ...style,
    };

    const bar = (
      <>
        <EuiI18n
          token="euiBottomBar.screenReaderHeading"
          default="Page level controls"
        >
          {(screenReaderHeading: string) => (
            // Though it would be better to use aria-labelledby than aria-label and not repeat the same string twice
            // A bug in voiceover won't list some landmarks in the rotor without an aria-label

            <section
              aria-label={
                landmarkHeading ? landmarkHeading : screenReaderHeading
              }
              className={classes}
              css={cssStyles}
              ref={setRef}
              style={newStyle}
              {...rest}
            >
              <EuiScreenReaderOnly>
                <h2>
                  {landmarkHeading ? landmarkHeading : screenReaderHeading}
                </h2>
              </EuiScreenReaderOnly>
              {children}
            </section>
          )}
        </EuiI18n>
        <EuiScreenReaderOnly>
          <p aria-live="assertive">
            {landmarkHeading ? (
              <EuiI18n
                token="euiBottomBar.customScreenReaderAnnouncement"
                default="There is a new region landmark called {landmarkHeading} with page level controls at the end of the document."
                values={{ landmarkHeading }}
              />
            ) : (
              <EuiI18n
                token="euiBottomBar.screenReaderAnnouncement"
                default="There is a new region landmark with page level controls at the end of the document."
              />
            )}
          </p>
        </EuiScreenReaderOnly>
      </>
    );

    return usePortal ? (
      <EuiPortal {...(typeof usePortal !== 'boolean' ? usePortal : undefined)}>
        {bar}
      </EuiPortal>
    ) : (
      bar
    );
  }
);

/**
 * Dark bar of page-level actions pinned to the bottom of the page or its parent.
 *
 * @example
 * ```tsx
 * <EuiBottomBar>Bottom bar content</EuiBottomBar>
 * ```
 * @see {@link https://eui.elastic.co/docs/components/bottom-bar/|EuiBottomBar documentation}
 * @see {@link https://eui.elastic.co/docs/components/bottom-bar.md|EuiBottomBar documentation as Markdown, for agents}
 */
export const EuiBottomBar = forwardRef<HTMLElement, EuiBottomBarProps>(
  (props, ref) => {
    const BottomBar = _EuiBottomBar;
    return (
      <EuiThemeProvider colorMode="dark" wrapperProps={{ cloneElement: true }}>
        <BottomBar ref={ref} {...props} />
      </EuiThemeProvider>
    );
  }
);

EuiBottomBar.displayName = 'EuiBottomBar';
_EuiBottomBar.displayName = 'EuiBottomBar';
