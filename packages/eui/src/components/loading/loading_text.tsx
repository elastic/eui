/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, {
  ElementType,
  FunctionComponent,
  HTMLAttributes,
  ReactNode,
  useEffect,
  useRef,
  useState,
} from 'react';
import classNames from 'classnames';

import { useEuiMemoizedStyles } from '../../services';
import { EuiLiveAnnouncer } from '../accessibility';
import { CommonProps } from '../common';
import { useEuiI18n } from '../i18n';

import { euiLoadingTextStyles } from './loading_text.styles';

export const COMPONENTS = ['span', 'p', 'div'] as const;
export type EuiLoadingTextComponent = (typeof COMPONENTS)[number];

export type EuiLoadingTextProps = CommonProps &
  Omit<HTMLAttributes<HTMLElement>, 'color'> & {
    /**
     * The element to render. Use `p` or `div` when the text is its own block,
     * for example a step in a list of steps. A block element is only as wide
     * as its text, so the sweep stays on the text.
     * @default span
     */
    component?: EuiLoadingTextComponent;
    /**
     * Text shown inside the sweep. Size, color, and wrapping come from the parent.
     */
    children?: ReactNode;
    /**
     * Sweeps a highlight across the text.
     * @default true
     */
    isLoading?: boolean;
    /**
     * Names what is loading in the screen reader announcements, for example
     * "Search agent: Reading files". Use it when several loading texts sit
     * together, so each announcement says where it belongs.
     * @default 'Loading'
     */
    announcementLabel?: string;
    /**
     * Disables the screen reader output.
     * Enable this prop only when the announcements are manually handled otherwise,
     * e.g. in a live region outside this component.
     * @default false
     */
    disableScreenReaderOutput?: boolean;
  };

/**
 * A text run with a highlight sweeping across it while something is still in progress.
 * The sweep uses the parent text color, and the text stays in normal flow.
 *
 * @see {@link https://eui.elastic.co/docs/components/display/loading/|EuiLoadingText documentation}
 */
export const EuiLoadingText: FunctionComponent<EuiLoadingTextProps> = ({
  children,
  isLoading = true,
  component = 'span',
  disableScreenReaderOutput = false,
  announcementLabel,
  className,
  ...rest
}) => {
  // A union of intrinsic elements can't take one shared `ref` type
  const Component = component as ElementType;
  const styles = useEuiMemoizedStyles(euiLoadingTextStyles);
  const classes = classNames(
    'euiLoadingText',
    { 'euiLoadingText-isLoading': isLoading },
    className
  );
  const cssStyles = [
    styles.euiLoadingText,
    component !== 'span' && styles.fitContent,
    isLoading && styles.loading,
  ];

  const defaultLabel = useEuiI18n('euiLoadingText.loading', 'Loading');
  const label = announcementLabel || defaultLabel;
  const finishedLabel = useEuiI18n(
    'euiLoadingText.finished',
    '{label} finished',
    { label }
  );

  // The announcement uses the rendered text, so `children` can be any node.
  // It starts with the label, and then only the text when it changes.
  // When loading ends it says so, and never announces it when it mounts as finished.
  const textRef = useRef<HTMLElement>(null);
  const previous = useRef<{ isLoading: boolean; text: string } | undefined>(
    undefined
  );
  const [announcement, setAnnouncement] = useState('');

  useEffect(() => {
    if (disableScreenReaderOutput) return;

    const text = textRef.current?.textContent ?? '';
    const before = previous.current;
    if (!text) return;
    previous.current = { isLoading, text };

    if (isLoading) {
      if (!before?.isLoading) {
        setAnnouncement(`${label}: ${text}`);
      } else if (before.text !== text) {
        setAnnouncement(announcementLabel ? `${label}: ${text}` : text);
      }
    } else if (before?.isLoading) {
      setAnnouncement(
        before.text !== text ? `${finishedLabel}: ${text}` : finishedLabel
      );
    }
  }, [
    disableScreenReaderOutput,
    isLoading,
    children,
    label,
    announcementLabel,
    finishedLabel,
  ]);

  return (
    <>
      <Component ref={textRef} className={classes} css={cssStyles} {...rest}>
        {children}
      </Component>
      {!disableScreenReaderOutput && (
        <EuiLiveAnnouncer component="span">{announcement}</EuiLiveAnnouncer>
      )}
    </>
  );
};
