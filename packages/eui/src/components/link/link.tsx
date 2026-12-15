/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, {
  forwardRef,
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  MouseEventHandler,
} from 'react';
import classNames from 'classnames';

import { getSecureRelForTarget, useEuiMemoizedStyles } from '../../services';
import { CommonProps, ExclusiveUnion } from '../common';
import { validateHref } from '../../services/security/href_validator';

import { EuiExternalLinkIcon } from './external_link_icon';
import { euiLinkStyles } from './link.styles';

export type EuiLinkType = 'button' | 'reset' | 'submit';

export const COLORS = [
  'primary',
  'subdued',
  'success',
  'accent',
  'danger',
  'warning',
  'text',
  'ghost',
] as const;

export type EuiLinkColor = (typeof COLORS)[number];

export interface LinkButtonProps {
  /**
   * The HTML `type` of the rendered `<button>`. Ignored when `href` is set.
   */
  type?: EuiLinkType;
  /**
   * Named color of the link. A disabled link uses the disabled color instead.
   * @default text
   */
  color?: EuiLinkColor;
  /**
   * Called with the click event. Without `href` the link renders a `<button>`, so use this to handle the action.
   */
  onClick?: MouseEventHandler<HTMLButtonElement>;
}

export interface EuiLinkButtonProps
  extends CommonProps,
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type' | 'color' | 'onClick'>,
    LinkButtonProps {}

export interface LinkAnchorProps {
  /**
   * The HTML `type` of the rendered `<button>`. Ignored when `href` is set.
   */
  type?: EuiLinkType;
  /**
   * Named color of the link.
   * @default text
   */
  color?: EuiLinkColor;
  /**
   * Shows an external link icon and screen reader text. Defaults to `true` when `target="_blank"`, set to `false` to hide it there.
   */
  external?: boolean;
}

export interface EuiLinkAnchorProps
  extends CommonProps,
    Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'type' | 'color' | 'onClick'>,
    LinkAnchorProps {
  /**
   * Called with the click event when the link is clicked.
   */
  onClick?: MouseEventHandler<HTMLAnchorElement>;
}

export type EuiLinkProps = ExclusiveUnion<
  EuiLinkButtonProps,
  EuiLinkAnchorProps
>;

/**
 * A text link that renders an `<a>` when given an `href`, otherwise a `<button>` styled as a link.
 *
 * @example
 * ```tsx
 * <EuiLink href="http://www.elastic.co/">Elastic website</EuiLink>
 * ```
 * @see {@link https://eui.elastic.co/docs/components/link/|EuiLink documentation}
 * @see {@link https://eui.elastic.co/docs/components/link.md|EuiLink documentation as Markdown, for agents}
 */
const EuiLink = forwardRef<HTMLAnchorElement | HTMLButtonElement, EuiLinkProps>(
  (
    {
      children,
      color = 'text',
      className,
      href,
      external,
      target,
      rel,
      type = 'button',
      onClick,
      disabled: _disabled,
      ...rest
    },
    ref
  ) => {
    const styles = useEuiMemoizedStyles(euiLinkStyles);
    const cssStyles = [styles.euiLink];

    const isHrefValid = !href || validateHref(href);
    const disabled = _disabled || !isHrefValid;

    if (href === undefined || !isHrefValid) {
      const buttonProps = {
        className: classNames('euiLink', className),
        css: [cssStyles, disabled ? [styles.disabled] : styles[color]],
        type,
        onClick,
        disabled,
        ...rest,
      };

      return (
        <button
          ref={ref as React.Ref<HTMLButtonElement>}
          {...(buttonProps as EuiLinkButtonProps)}
        >
          {children}
        </button>
      );
    }

    const secureRel = getSecureRelForTarget({ href, target, rel });

    const anchorProps = {
      className: classNames('euiLink', className),
      css: [cssStyles, styles[color]],
      href,
      target,
      rel: secureRel,
      onClick,
      ...rest,
    };

    return (
      <a
        ref={ref as React.Ref<HTMLAnchorElement>}
        {...(anchorProps as EuiLinkAnchorProps)}
      >
        {children}
        <EuiExternalLinkIcon external={external} target={target} />
      </a>
    );
  }
);

EuiLink.displayName = 'EuiLink';
export { EuiLink };
