/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, {
  FunctionComponent,
  ReactElement,
  ReactNode,
  useMemo,
} from 'react';
import classNames from 'classnames';

import { useEuiMemoizedStyles } from '../../services';
import { CommonProps } from '../common';
import { EuiTitle, EuiTitleSize } from '../title';
import { EuiFlexGroup, EuiFlexItem } from '../flex';
import { EuiSpacer } from '../spacer';
import { EuiIcon, IconColor, IconType } from '../icon';
import { isNamedColor } from '../icon/named_colors';
import { EuiText } from '../text';
import { EuiPanel, _EuiPanelDivlike } from '../panel/panel';

import { euiEmptyPromptStyles } from './empty_prompt.styles';

export const PADDING_SIZES = ['none', 's', 'm', 'l'] as const;
export type PaddingSize = (typeof PADDING_SIZES)[number];

export type EuiEmptyPromptProps = CommonProps &
  Omit<
    _EuiPanelDivlike,
    'borderRadius' | 'grow' | 'panelRef' | 'paddingSize' | 'title' | 'element'
  > & {
    /**
     * Icon shown above (vertical layout) or beside the content. Accepts any `type` of EuiIcon and is rendered at the `xxl` size.
     */
    iconType?: IconType;
    /**
     * Color of the `iconType` icon. Defaults to the panel `color` when it is a named color, otherwise `subdued`.
     */
    iconColor?: IconColor;
    /**
     * Custom node (for example an image) shown instead of the `iconType` icon. Ignored when `iconType` is set.
     */
    icon?: ReactNode;
    /**
     * A single element, usually a heading such as `<h2>`, which is wrapped in an EuiTitle that sets its style.
     */
    title?: ReactElement<any>;
    /**
     * Size of the title, from the `EuiTitle` size options.
     */
    titleSize?: EuiTitleSize;
    /**
     * Content shown below the title, wrapped in a subdued EuiText block. Typically text elements like `<p>`.
     */
    body?: ReactNode;
    /**
     * A single action or an array of actions (buttons) shown below the content. An array is stacked in a column in the vertical layout and laid out in a row in the horizontal one. Put the primary action first.
     */
    actions?: ReactNode;
    /**
     * Content shown in a footer below the main content, with a background and border depending on `color`.
     */
    footer?: ReactNode;
    /**
     * With `horizontal`, the icon moves to the right of the content on large screens. On smaller screens it stays stacked.
     */
    layout?: 'vertical' | 'horizontal';

    /**
     * Padding applied around the main content and the footer.
     */
    paddingSize?: PaddingSize;
  };

/**
 * Placeholder panel with an icon, title, body and actions, shown when a page or section has no content to display.
 *
 * @example
 * ```tsx
 * <EuiEmptyPrompt
 *   actions={
 *     <EuiButton color="primary" fill>
 *       Add a case
 *     </EuiButton>
 *   }
 *   body={<p>Add a new case or change your filter settings.</p>}
 *   footer={
 *     <>
 *       <EuiTitle size="xxs">
 *         <h3>Want to learn more?</h3>
 *       </EuiTitle>
 *       <EuiLink href="#" target="_blank">
 *         Read the docs
 *       </EuiLink>
 *     </>
 *   }
 *   iconType="logoSecurity"
 *   title={<h2>Start adding cases</h2>}
 * />
 * ```
 * @see {@link https://eui.elastic.co/docs/components/empty-prompt/|EuiEmptyPrompt documentation}
 * @see {@link https://eui.elastic.co/docs/components/empty-prompt.md|EuiEmptyPrompt documentation as Markdown, for agents}
 */
export const EuiEmptyPrompt: FunctionComponent<EuiEmptyPromptProps> = ({
  icon,
  iconType,
  iconColor: _iconColor,
  title,
  titleSize = 'm',
  paddingSize = 'l',
  body,
  actions,
  className,
  layout = 'vertical',
  hasBorder: _hasBorder,
  color = 'transparent',
  footer,
  ...rest
}) => {
  const hasBorder = _hasBorder ?? color === 'plain';

  const classes = classNames('euiEmptyPrompt', className);
  const styles = useEuiMemoizedStyles(euiEmptyPromptStyles);
  const cssStyles = [styles.euiEmptyPrompt, styles[layout]];
  const mainStyles = [
    styles.main.euiEmptyPrompt__main,
    styles.main[layout],
    styles.main[paddingSize],
    layout === 'horizontal' && styles.main.horizontalPadding[paddingSize],
  ];
  const contentStyles = [
    styles.content.euiEmptyPrompt__content,
    styles.content[layout],
  ];

  // Default the iconColor to `subdued`,
  // otherwise try to match the iconColor with the panel color unless iconColor is specified
  const iconColor = _iconColor ?? (isNamedColor(color) ? color : 'subdued');
  const iconNode = useMemo(() => {
    if (!iconType && !icon) return null;

    const iconStyles = [styles.icon.euiEmptyPrompt__icon, styles.icon[layout]];
    return (
      <div className="euiEmptyPrompt__icon" css={iconStyles}>
        {iconType ? (
          <EuiIcon
            type={iconType}
            size="xxl"
            color={iconColor}
            aria-hidden={true}
          />
        ) : (
          icon
        )}
      </div>
    );
  }, [icon, iconType, iconColor, layout, styles.icon]);

  const actionsNode = useMemo(() => {
    if (!actions) return null;

    if (Array.isArray(actions)) {
      const actionStyles = [
        styles.actions.euiEmptyPrompt__actions,
        styles.actions[layout],
      ];
      return (
        <EuiFlexGroup
          className="euiEmptyPrompt__actions"
          css={actionStyles}
          gutterSize="m"
          alignItems="center"
          justifyContent="center"
          direction={layout === 'vertical' ? 'column' : 'row'}
        >
          {actions.map((action, index) => (
            <EuiFlexItem key={index} grow={false}>
              {action}
            </EuiFlexItem>
          ))}
        </EuiFlexGroup>
      );
    } else {
      return actions;
    }
  }, [actions, layout, styles.actions]);

  const footerNode = useMemo(() => {
    if (!footer) return null;
    const footerStyles = [
      styles.footer.euiEmptyPrompt__footer,
      styles.footer[paddingSize],
      styles.footer[color],
      color === 'transparent' && !hasBorder && styles.footer.roundedBorders,
    ];
    return (
      <div className="euiEmptyPrompt__footer" css={footerStyles}>
        {footer}
      </div>
    );
  }, [footer, paddingSize, color, hasBorder, styles.footer]);

  return (
    <EuiPanel
      css={cssStyles}
      className={classes}
      color={color}
      paddingSize="none"
      grow={false}
      hasBorder={hasBorder}
      {...rest}
    >
      <div className="euiEmptyPrompt__main" css={mainStyles}>
        {iconNode}
        <div className="euiEmptyPrompt__content" css={contentStyles}>
          {title && <EuiTitle size={titleSize}>{title}</EuiTitle>}
          {title && body && <EuiSpacer size="s" />}
          {body && <EuiText color="subdued">{body}</EuiText>}
          {actionsNode && (body || title) && <EuiSpacer size="l" />}
          {actionsNode}
        </div>
      </div>
      {footerNode}
    </EuiPanel>
  );
};
EuiEmptyPrompt.displayName = 'EuiEmptyPrompt';
