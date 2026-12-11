/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import { AccessibleInteractiveElements } from './rules/a11y/accessible_interactive_element';
import { CallOutAnnounceOnMount } from './rules/a11y/callout_announce_on_mount';
import { CallOutPreferPropsForContent } from './rules/callout_prefer_props_for_content';
import { ConsistentIsInvalidProps } from './rules/a11y/consistent_is_invalid_props';
import { HrefOnClick } from './rules/href_or_on_click';
import { RequireHrefForLink } from './rules/require_href_for_link';
import { NoCssColor } from './rules/no_css_color';
import { NoNestedCopyTooltip } from './rules/a11y/no_nested_copy_tooltip';
import { NoNestedInteractiveElement } from './rules/a11y/no_nested_interactive_element';
import { NoRestrictedEuiImports } from './rules/no_restricted_eui_imports';
import { NoStaticZIndex } from './rules/no_static_z_index';
import { NoUnnamedInteractiveElement } from './rules/a11y/no_unnamed_interactive_element';
import { NoUnnamedRadioGroup } from './rules/a11y/no_unnamed_radio_group';
import { PreferEuiIconTip } from './rules/a11y/prefer_eui_icon_tip';
import { RequireAriaLabelForModals } from './rules/a11y/require_aria_label_for_modals';
import { RequireTableCaption } from './rules/a11y/require_table_caption';
import { ScreenReaderOutputDisabledTooltip } from './rules/a11y/sr_output_disabled_tooltip';
import { TooltipFocusableAnchor } from './rules/a11y/tooltip_focusable_anchor';
import { PreferTooltipTriggerFocusTestUtility } from './rules/prefer_tooltip_trigger_focus_test_utility';
import { EuiBadgeAccessibilityRules } from './rules/a11y/badge_accessibility_rules';
import { EuiIconAccessibilityRules } from './rules/a11y/icon_accessibility_rules';
import { TooltipNoInteractiveContent } from './rules/a11y/tooltip_no_interactive_content';
import { TooltipButtonIconWrap } from './rules/a11y/tooltip_button_icon_wrap';
import { NoDeprecatedFlyoutMaxWidth } from './rules/no_deprecated_flyout_max_width';
import { NoDeprecatedIconAliases } from './rules/no_deprecated_icon_aliases';
import { NoRemovedIcons } from './rules/no_removed_icons';
import { ButtonGroupNoInvalidChildren } from './rules/button_group_no_invalid_children';
import { ButtonGroupSelectionRequireId } from './rules/button_group_selection_require_id';

const config = {
  rules: {
    'accessible-interactive-element': AccessibleInteractiveElements,
    'callout-announce-on-mount': CallOutAnnounceOnMount,
    'callout-prefer-props-for-content': CallOutPreferPropsForContent,
    'consistent-is-invalid-props': ConsistentIsInvalidProps,
    'href-or-on-click': HrefOnClick,
    'no-css-color': NoCssColor,
    'no-deprecated-flyout-max-width': NoDeprecatedFlyoutMaxWidth,
    'no-deprecated-icon-aliases': NoDeprecatedIconAliases,
    'no-nested-copy-tooltip': NoNestedCopyTooltip,
    'no-nested-interactive-element': NoNestedInteractiveElement,
    'no-removed-icons': NoRemovedIcons,
    'no-restricted-eui-imports': NoRestrictedEuiImports,
    'no-static-z-index': NoStaticZIndex,
    'no-unnamed-interactive-element': NoUnnamedInteractiveElement,
    'no-unnamed-radio-group': NoUnnamedRadioGroup,
    'prefer-eui-icon-tip': PreferEuiIconTip,
    'require-aria-label-for-modals': RequireAriaLabelForModals,
    'require-table-caption': RequireTableCaption,
    'sr-output-disabled-tooltip': ScreenReaderOutputDisabledTooltip,
    'tooltip-focusable-anchor': TooltipFocusableAnchor,
    'prefer-tooltip-trigger-focus-test-utility':
      PreferTooltipTriggerFocusTestUtility,
    'badge-accessibility-rules': EuiBadgeAccessibilityRules,
    'icon-accessibility-rules': EuiIconAccessibilityRules,
    'require-href-for-link': RequireHrefForLink,
    'tooltip-no-interactive-content': TooltipNoInteractiveContent,
    'tooltip-button-icon-wrap': TooltipButtonIconWrap,
    'button-group-no-invalid-children': ButtonGroupNoInvalidChildren,
    'button-group-selection-require-id': ButtonGroupSelectionRequireId,
  },
  configs: {
    recommended: {
      plugins: ['@elastic/eslint-plugin-eui'],
      rules: {
        '@elastic/eui/accessible-interactive-element': 'warn',
        '@elastic/eui/button-group-no-invalid-children': 'error',
        '@elastic/eui/button-group-selection-require-id': 'error',
        '@elastic/eui/callout-announce-on-mount': 'warn',
        '@elastic/eui/callout-prefer-props-for-content': 'warn',
        '@elastic/eui/consistent-is-invalid-props': 'warn',
        '@elastic/eui/href-or-on-click': 'warn',
        '@elastic/eui/no-css-color': 'warn',
        '@elastic/eui/no-deprecated-flyout-max-width': 'warn',
        '@elastic/eui/no-deprecated-icon-aliases': 'warn',
        '@elastic/eui/no-nested-copy-tooltip': 'warn',
        '@elastic/eui/no-nested-interactive-element': 'warn',
        '@elastic/eui/no-removed-icons': 'error',
        '@elastic/eui/no-restricted-eui-imports': 'warn',
        '@elastic/eui/no-static-z-index': 'warn',
        '@elastic/eui/no-unnamed-interactive-element': 'warn',
        '@elastic/eui/no-unnamed-radio-group': 'warn',
        '@elastic/eui/prefer-eui-icon-tip': 'warn',
        '@elastic/eui/require-aria-label-for-modals': 'warn',
        '@elastic/eui/require-table-caption': 'warn',
        '@elastic/eui/sr-output-disabled-tooltip': 'warn',
        '@elastic/eui/tooltip-focusable-anchor': 'warn',
        '@elastic/eui/prefer-tooltip-trigger-focus-test-utility': 'warn',
        '@elastic/eui/badge-accessibility-rules': 'warn',
        '@elastic/eui/icon-accessibility-rules': 'warn',
        '@elastic/eui/require-href-for-link': 'warn',
        '@elastic/eui/tooltip-no-interactive-content': 'warn',
        '@elastic/eui/tooltip-button-icon-wrap': 'warn',
      },
    },
  },
};

module.exports = config;
