/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { AnchorHTMLAttributes } from 'react';
import classNames from 'classnames';

import {
  useEuiMemoizedStyles,
  getSecureRelForTarget,
  useEuiTheme,
} from '../../../services';
import { validateHref } from '../../../services/security/href_validator';
import { useEuiButtonColorCSS } from '../../../global_styling';

import { EuiIcon } from '../../icon';
import { CommonProps } from '../../common';

import { euiHeaderLogoStyles } from './header_logo.styles';
import SvgElasticLogoFull from './elastic_logo_full';

export type EuiHeaderLogoProps = CommonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'children'> & {
    /**
     * URL the logo links to. Invalid or unsafe URLs are replaced with an empty `href`.
     */
    href?: string;
    /**
     * Link `rel` attribute. `noreferrer` is always added, plus `noopener` for `target="_blank"`.
     */
    rel?: string;
    /**
     * Where the link opens, for example `_blank`.
     */
    target?: string;
    /**
     * Accessible name of the logo, used as the icon label or SVG title. Defaults to `Elastic`.
     */
    iconTitle?: string;
    /**
     * Renders the single-color outlined version of the logo.
     */
    logoMono?: boolean;
    /**
     * `glyph` renders the symbol only. `horizontal` renders the symbol with the Elastic wordmark.
     */
    logoType?: 'glyph' | 'horizontal';
  };

/**
 * Elastic logo link for the start of an `EuiHeader`.
 *
 * @example
 * ```tsx
 * <EuiHeader
 *   sections={[
 *     {
 *       items: [<EuiHeaderLogo href="#" aria-label="Go to home page" />],
 *       breadcrumbs: [{ text: 'Management', href: '#' }, { text: 'Users' }],
 *     },
 *     {
 *       items: [
 *         <EuiHeaderLinks>
 *           <EuiHeaderLink>Docs</EuiHeaderLink>
 *           <EuiHeaderLink>Support</EuiHeaderLink>
 *         </EuiHeaderLinks>,
 *       ],
 *     },
 *   ]}
 * />
 * ```
 * @see {@link https://eui.elastic.co/docs/components/header/|EuiHeaderLogo documentation}
 * @see {@link https://eui.elastic.co/docs/components/header.md|EuiHeaderLogo documentation as Markdown, for agents}
 */
export const EuiHeaderLogo = ({
  iconTitle = 'Elastic',
  href,
  rel,
  target,
  className,
  logoType = 'glyph',
  logoMono = false,
  ...rest
}: EuiHeaderLogoProps) => {
  // Keep this to prevent legacy runtime `iconType` props from being forwarded to the anchor.
  const { iconType: _ignoredIconType, ...anchorProps } = rest as typeof rest & {
    iconType?: unknown;
  };

  const classes = classNames('euiHeaderLogo', className);
  const { euiTheme } = useEuiTheme();
  const styles = useEuiMemoizedStyles(euiHeaderLogoStyles);
  const buttonColorStyles = useEuiButtonColorCSS({ display: 'empty' });
  const cssStyles = [styles.euiHeaderLogo, buttonColorStyles.text];

  const secureRel = getSecureRelForTarget({ href, rel, target });
  const isHrefValid = !href || validateHref(href);

  return (
    <a
      href={isHrefValid ? href : ''}
      rel={secureRel}
      target={target}
      css={cssStyles}
      className={classes}
      {...anchorProps}
    >
      {logoType === 'glyph' && (
        <EuiIcon
          aria-label={iconTitle}
          className="euiHeaderLogo__icon"
          size="l"
          type={logoMono ? 'logoElasticMono' : 'logoElastic'}
        />
      )}
      {logoType === 'horizontal' && (
        <SvgElasticLogoFull
          title={iconTitle}
          style={{ maxHeight: euiTheme.size.l, width: 'auto' }}
          className="euiHeaderLogo__image"
          mono={logoMono}
        />
      )}
    </a>
  );
};
