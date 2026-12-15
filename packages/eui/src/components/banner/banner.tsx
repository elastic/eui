/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, {
  forwardRef,
  ReactNode,
  useEffect,
  useRef,
  useState,
} from 'react';
import classNames from 'classnames';

import { useEuiMemoizedStyles } from '../../services';
import { useEuiBackgroundColorCSS } from '../../global_styling';
import { CommonProps, DistributiveOmit } from '../common';
import { useEuiI18n } from '../i18n';
import { EuiTitle } from '../title';
import {
  EuiButton,
  EuiButtonEmpty,
  EuiButtonEmptyProps,
  EuiButtonIcon,
  EuiButtonIconProps,
} from '../button';
import { Props as EuiButtonProps } from '../button/button';
import { EuiText } from '../text';
import { EuiLiveAnnouncer } from '../accessibility';

import { EuiBannerSize, euiBannerStyles } from './banner.styles';

export type EuiBannerActionPrimaryProps = DistributiveOmit<
  EuiButtonProps,
  'color' | 'size'
>;

export type EuiBannerActionSecondaryProps = DistributiveOmit<
  EuiButtonEmptyProps,
  'color' | 'size' | 'flush'
>;

export type EuiBannerProps = CommonProps & {
  /** Heading shown at the top. Also used in the default accessible name of the dismiss button. */
  title: string;
  /**
   * HTML element used to render the title.
   * @default 'h2'
   */
  headingElement?: 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  /** Supporting copy rendered below the title. */
  text?: ReactNode;
  /** Extra content rendered directly below `text`. */
  children?: ReactNode;
  /** Illustration slot. Wrapped in a square (1:1) container. */
  media: ReactNode;
  /**
   * Size of the banner. `s` uses a smaller title, media and padding than `m`.
   * @default 'm'
   */
  size?: EuiBannerSize;
  /**
   * Background color of the banner. `highlighted` uses the highlighted background, `plain` the plain one.
   * @default 'highlighted'
   */
  color?: 'highlighted' | 'plain';
  /** Action buttons rendered below the content. Each key takes the props of the button it renders. */
  actionProps?: {
    /** Primary call-to-action, rendered as an `EuiButton`. */
    primary?: EuiBannerActionPrimaryProps;
    /** Secondary action, rendered as an `EuiButtonEmpty`. */
    secondary?: EuiBannerActionSecondaryProps;
  };
  /**
   * When provided, a dismiss button is rendered in the top-right corner and
   * this callback fires when the user activates it.
   */
  onDismiss?: () => void;
  /** Extra props spread onto the dismiss `EuiButtonIcon`, for example to override its default `aria-label`. */
  dismissButtonProps?: Omit<
    EuiButtonIconProps,
    'onClick' | 'iconType' | 'color'
  >;
  /**
   * When set to `true`, the content is announced by screen readers on mount.
   * Use only when the announcement is immediately relevant, e.g. as feedback to user actions.
   * Avoid using on initial page load as it may create noise for assistive technology users.
   *
   * @default false
   */
  announceOnMount?: boolean;
};

/**
 * A full-width announcement with a title, text, media and optional actions and dismiss button.
 *
 * @example
 * ```tsx
 * <EuiBanner
 *   actionProps={{
 *     primary: { children: 'Get started', onClick: () => {} },
 *     secondary: { children: 'Learn more', onClick: () => {} },
 *   }}
 *   media={<img src="https://placehold.co/80x80" alt="" aria-hidden="true" />}
 *   text="Get more done with the latest improvements to your workspace."
 *   title="Introducing a new feature"
 * />
 * ```
 * @see {@link https://eui.elastic.co/docs/components/banner/|EuiBanner documentation}
 * @see {@link https://eui.elastic.co/docs/components/banner.md|EuiBanner documentation as Markdown, for agents}
 */
export const EuiBanner = forwardRef<HTMLDivElement, EuiBannerProps>(
  (
    {
      title,
      headingElement = 'h2',
      text,
      size = 'm',
      color = 'highlighted',
      actionProps,
      media,
      onDismiss,
      dismissButtonProps,
      children,
      className,
      announceOnMount = false,
      'data-test-subj': dataTestSubj = 'euiBanner',
      ...rest
    },
    ref
  ) => {
    const styles = useEuiMemoizedStyles(euiBannerStyles);

    const dismissAriaLabel = useEuiI18n(
      'euiBanner.dismissAriaLabel',
      'Dismiss "{title}" announcement',
      { title }
    );

    const Heading = headingElement;
    const headingSize = size === 's' ? 'xxs' : 'xs';

    const primaryActionProps = actionProps?.primary;
    const secondaryActionProps = actionProps?.secondary;
    const hasActions =
      Boolean(primaryActionProps) || Boolean(secondaryActionProps);

    const titleRef = useRef<HTMLHeadingElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);
    const [announcement, setAnnouncement] = useState('');

    useEffect(() => {
      const content = contentRef.current;
      if (!announceOnMount || !content) {
        setAnnouncement('');
        return;
      }

      // `EuiText` does not forward refs. The text slot is the first direct
      // `.euiText` child, since `children` render after it.
      const textNode = text
        ? Array.from(content.children).find((node) =>
            node.classList.contains('euiText')
          )
        : undefined;
      const childrenText = Array.from(content.childNodes)
        .filter((node) => node !== titleRef.current && node !== textNode)
        .map(readText)
        .filter(Boolean)
        .join(' ');

      setAnnouncement(
        [readText(titleRef.current), readText(textNode), childrenText]
          .filter(Boolean)
          .join(',\u00A0')
      );
    }, [announceOnMount, title, text, children]);

    const componentClass = 'euiBanner';
    const classes = classNames(componentClass, className);

    const backgroundColorStyles = useEuiBackgroundColorCSS()[color];
    const cssStyles = [styles.euiBanner, backgroundColorStyles];
    const containerCssStyles = [
      styles.container,
      onDismiss && styles.hasDismiss,
    ];

    return (
      <div
        ref={ref}
        className={classes}
        css={cssStyles}
        data-size={size}
        data-color={color}
        data-test-subj={dataTestSubj}
        {...rest}
      >
        <div
          className={`${componentClass}__container`}
          css={containerCssStyles}
        >
          {media ? (
            <div
              className={`${componentClass}__media`}
              css={styles.media}
              data-test-subj={`${dataTestSubj}-media`}
            >
              {media}
            </div>
          ) : null}

          <div className={`${componentClass}__body`} css={styles.body}>
            <div
              ref={contentRef}
              className={`${componentClass}__content`}
              css={styles.content}
            >
              <EuiTitle size={headingSize}>
                <Heading
                  ref={titleRef}
                  css={styles.title}
                  data-test-subj={`${dataTestSubj}-title`}
                >
                  {title}
                </Heading>
              </EuiTitle>

              {/* make the dismiss button discoverable early for screen readers,
            but ensure the title is rendered before to provide a meaningful context */}
              {onDismiss ? (
                <EuiButtonIcon
                  iconType="cross"
                  color="text"
                  aria-label={dismissAriaLabel}
                  data-test-subj={`${dataTestSubj}-dismiss`}
                  {...dismissButtonProps}
                  css={[styles.dismiss, dismissButtonProps?.css]}
                  onClick={onDismiss}
                />
              ) : null}

              {text ? (
                <EuiText
                  css={styles.text}
                  size="s"
                  color="subdued"
                  data-test-subj={`${dataTestSubj}-text`}
                >
                  {text}
                </EuiText>
              ) : null}

              {children && children}
            </div>

            {hasActions ? (
              <div
                className={`${componentClass}__actions`}
                css={styles.actions}
                data-test-subj={`${dataTestSubj}-actions`}
              >
                {primaryActionProps ? (
                  <EuiButton
                    data-test-subj={`${dataTestSubj}-primaryAction`}
                    {...primaryActionProps}
                    color="primary"
                    size="s"
                  />
                ) : null}
                {secondaryActionProps ? (
                  <EuiButtonEmpty
                    data-test-subj={`${dataTestSubj}-secondaryAction`}
                    {...secondaryActionProps}
                    color="primary"
                    size="s"
                  />
                ) : null}
              </div>
            ) : null}
          </div>
        </div>

        {announcement ? (
          <EuiLiveAnnouncer>{announcement}</EuiLiveAnnouncer>
        ) : null}
      </div>
    );
  }
);

EuiBanner.displayName = 'EuiBanner';

// jsdom has no `innerText`, so tests read `textContent`
const readText = (node: Node | null | undefined) =>
  (
    (node as HTMLElement | null | undefined)?.innerText ?? node?.textContent
  )?.trim();
