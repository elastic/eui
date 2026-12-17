/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

/// <reference types="cypress" />
/// <reference types="cypress-real-events" />
/// <reference types="../../../cypress/support" />

import React, { ComponentProps, useState } from 'react';

import { EuiButton, EuiButtonIcon } from '../button';
import { EuiFlyout } from '../flyout';
import { EuiModal } from '../modal';
import { EuiPopover } from '../popover';
import { EuiToolTip } from './tool_tip';
import { testRepositionOnScroll } from '../../test/cypress/test_reposition_on_scroll';
import {
  setStableScrollbarGutter,
  resetScrollbarGutter,
} from '../../test/cypress/scrollbar_gutter';

describe('EuiToolTip', () => {
  it('shows the tooltip on hover and hides it on mouseout', () => {
    cy.mount(
      <EuiToolTip content="Tooltip text here" data-test-subj="tooltip">
        <EuiButton data-test-subj="toggleToolTip">Show tooltip</EuiButton>
      </EuiToolTip>
    );
    cy.get('[data-test-subj="tooltip"]').should('not.exist');

    cy.get('[data-test-subj="toggleToolTip"]').trigger('mouseover');
    cy.get('[data-test-subj="tooltip"]').should('exist');

    cy.get('[data-test-subj="toggleToolTip"]').trigger('mouseout');
    cy.get('[data-test-subj="tooltip"]').should('not.exist');
  });

  it('does not intercept pointer events on the trigger while visible', () => {
    const onClick = cy.stub().as('onClick');
    cy.mount(
      <EuiToolTip content="Tooltip text here" data-test-subj="tooltip">
        <EuiButton data-test-subj="trigger" onClick={onClick}>
          Show tooltip
        </EuiButton>
      </EuiToolTip>
    );

    cy.get('[data-test-subj="trigger"]').trigger('mouseover');
    cy.get('[data-test-subj="tooltip"]').should('exist');
    cy.get('[data-test-subj="tooltip"]').should(
      'have.css',
      'pointer-events',
      'none'
    );
    cy.get('[data-test-subj="trigger"]').click();
    cy.get('@onClick').should('have.been.calledOnce');
  });

  it('shows the tooltip on hover and hides it on mouseout for a custom disabled trigger button', () => {
    cy.mount(
      <EuiToolTip
        content="Tooltip text here"
        data-test-subj="tooltip"
        anchorProps={{ 'data-test-subj': 'tooltipAnchor' }}
      >
        <EuiButton data-test-subj="toggleToolTip" hasAriaDisabled isDisabled>
          Show tooltip
        </EuiButton>
      </EuiToolTip>
    );
    cy.get('[data-test-subj="tooltip"]').should('not.exist');

    // using the anchor wrapper as the mouse events are added there and the disabled button does't support them
    cy.get('[data-test-subj="tooltipAnchor"]').trigger('mouseover');
    cy.get('[data-test-subj="tooltip"]').should('exist');

    cy.get('[data-test-subj="tooltipAnchor"]').trigger('mouseout');
    cy.get('[data-test-subj="tooltip"]').should('not.exist');
  });

  it('hides the tooltip on mouse-out of an aria-disabled child', () => {
    cy.realMount(
      <>
        <EuiToolTip content="Tooltip text here" data-test-subj="tooltip">
          <EuiButtonIcon
            data-test-subj="toggleToolTip"
            iconType="lock"
            aria-label="Locked"
            hasAriaDisabled
            isDisabled
          />
        </EuiToolTip>
        <EuiButton data-test-subj="after">After</EuiButton>
      </>
    );
    cy.get('[data-test-subj="tooltip"]').should('not.exist');
    cy.get('[data-test-subj="toggleToolTip"]').should(
      'have.css',
      'pointer-events',
      'none'
    );

    cy.get('[data-test-subj="toggleToolTip"]').realHover();
    cy.get('[data-test-subj="tooltip"]').should('exist');

    cy.get('[data-test-subj="after"]').realHover();
    cy.get('[data-test-subj="tooltip"]').should('not.exist');
  });

  it('shows the tooltip on keyboard focus and hides it on blur', () => {
    cy.realMount(
      <>
        <EuiToolTip content="Tooltip text here" data-test-subj="tooltip">
          <EuiButton data-test-subj="toggleToolTip">Show tooltip</EuiButton>
        </EuiToolTip>
        <EuiButton>After</EuiButton>
      </>
    );
    cy.get('[data-test-subj="tooltip"]').should('not.exist');

    cy.realPress('Tab');
    cy.get('[data-test-subj="tooltip"]').should('exist');

    cy.realPress('Tab');
    cy.get('[data-test-subj="tooltip"]').should('not.exist');
  });

  it('shows the tooltip on keyboard focus and hides it on blur for a custom disabled trigger button', () => {
    cy.realMount(
      <>
        <EuiToolTip content="Tooltip text here" data-test-subj="tooltip">
          <EuiButton data-test-subj="toggleToolTip" hasAriaDisabled isDisabled>
            Show tooltip
          </EuiButton>
        </EuiToolTip>
        <EuiButton>After</EuiButton>
      </>
    );
    cy.get('[data-test-subj="tooltip"]').should('not.exist');

    cy.realPress('Tab');
    cy.get('[data-test-subj="tooltip"]').should('exist');

    cy.realPress('Tab');
    cy.get('[data-test-subj="tooltip"]').should('not.exist');
  });

  it('does not show multiple tooltips if one tooltip toggle is focused and another tooltip toggle is hovered', () => {
    cy.realMount(
      <>
        <EuiToolTip content="Tooltip A" data-test-subj="tooltipA">
          <EuiButton data-test-subj="toggleToolTipA">Show tooltip A</EuiButton>
        </EuiToolTip>
        <EuiToolTip content="Tooltip B" data-test-subj="tooltipB">
          <EuiButton data-test-subj="toggleToolTipB">Show tooltip B</EuiButton>
        </EuiToolTip>
      </>
    );
    cy.get('[data-test-subj="tooltip"]').should('not.exist');

    cy.realPress('Tab');
    cy.contains('Tooltip A').should('exist');
    cy.contains('Tooltip B').should('not.exist');

    cy.get('[data-test-subj="toggleToolTipB"]').trigger('mouseover');
    cy.contains('Tooltip B').should('exist');
    cy.contains('Tooltip A').should('not.exist');
  });

  describe('Escape key', () => {
    it('hides the tooltip when rendered by itself', () => {
      cy.realMount(
        <EuiToolTip content="Tooltip text here" data-test-subj="tooltip">
          <EuiButton data-test-subj="toggleToolTip">Show tooltip</EuiButton>
        </EuiToolTip>
      );
      cy.realPress('Tab');
      cy.get('[data-test-subj="tooltip"]').should('exist');

      cy.realPress('Escape');
      cy.get('[data-test-subj="tooltip"]').should('not.exist');
    });

    it('hides the tooltip when rendered by EuiFlyout', () => {
      const Flyout = (
        props: Omit<ComponentProps<typeof EuiFlyout>, 'onClose'>
      ) => {
        const [isOpen, setIsOpen] = useState(true);

        return isOpen ? (
          <EuiFlyout
            {...props}
            data-test-subj="flyout"
            onClose={() => setIsOpen(false)}
          />
        ) : null;
      };

      cy.mount(
        <Flyout>
          <EuiToolTip content="Tooltip text here" data-test-subj="tool_tip">
            <EuiButton data-test-subj="tool_tip_trigger">
              Show tooltip
            </EuiButton>
          </EuiToolTip>
        </Flyout>
      );
      cy.get('[data-test-subj="tool_tip"]').should('not.exist');

      cy.get('[data-test-subj="flyout"]').focus();

      cy.repeatRealPress('Tab', 2);
      cy.get('[data-test-subj="tool_tip"]').should('exist');

      cy.realPress('Escape');
      cy.get('[data-test-subj="tool_tip"]').should('not.exist');
      cy.get('[data-test-subj="flyout"]').should('exist');

      cy.realPress('Escape');
      cy.get('[data-test-subj="flyout"]').should('not.exist');
    });

    it('hides the tooltip when rendered by EuiModal', () => {
      const Modal = (
        props: Omit<ComponentProps<typeof EuiModal>, 'onClose'>
      ) => {
        const [isOpen, setIsOpen] = useState(true);

        return isOpen ? (
          <EuiModal
            {...props}
            data-test-subj="modal"
            onClose={() => setIsOpen(false)}
          />
        ) : null;
      };

      cy.mount(
        <Modal>
          <EuiToolTip content="Tooltip text here" data-test-subj="tool_tip">
            <EuiButton data-test-subj="tool_tip_trigger">
              Show tooltip
            </EuiButton>
          </EuiToolTip>
        </Modal>
      );
      cy.get('[data-test-subj="tool_tip"]').should('not.exist');

      cy.get('[data-test-subj="modal"]').focus();

      cy.realPress('Tab');
      cy.get('[data-test-subj="tool_tip"]').should('exist');

      cy.realPress('Escape');
      cy.get('[data-test-subj="tool_tip"]').should('not.exist');
      cy.get('[data-test-subj="modal"]').should('exist');

      cy.realPress('Escape');
      cy.get('[data-test-subj="modal"]').should('not.exist');
    });

    it('hides the tooltip when rendered by EuiPopover', () => {
      const Popover = (
        props: Omit<
          ComponentProps<typeof EuiPopover>,
          'closePopover' | 'button'
        >
      ) => {
        const [isOpen, setIsOpen] = useState(true);

        return (
          <EuiPopover
            {...props}
            button={
              <EuiButton
                onClick={() => setIsOpen(true)}
                data-test-subj="popover_toggle"
              >
                Show popover
              </EuiButton>
            }
            panelProps={{ 'data-test-subj': 'popover' }}
            isOpen={isOpen}
            closePopover={() => setIsOpen(false)}
          >
            {props.children}
          </EuiPopover>
        );
      };

      cy.mount(
        <Popover>
          <EuiToolTip content="Tooltip text here" data-test-subj="tool_tip">
            <EuiButton data-test-subj="tool_tip_trigger">
              Show tooltip
            </EuiButton>
          </EuiToolTip>
        </Popover>
      );
      cy.get('[data-test-subj="tool_tip"]').should('not.exist');

      cy.get('[data-test-subj="popover"]').focus();

      cy.realPress('Tab');
      cy.get('[data-test-subj="tool_tip"]').should('exist');

      cy.realPress('Escape');
      cy.get('[data-test-subj="tool_tip"]').should('not.exist');
      cy.get('[data-test-subj="popover"]').should('exist');

      cy.realPress('Escape');
      cy.get('[data-test-subj="popover"]').should('not.exist');
    });
  });

  describe('repositionOnScroll', () => {
    const renderTooltip = (props: { repositionOnScroll?: boolean }) => (
      <EuiToolTip content="Test tooltip" data-test-subj="tooltip" {...props}>
        <EuiButton data-test-subj="fixed-trigger">Fixed Button</EuiButton>
      </EuiToolTip>
    );

    const config = {
      renderComponent: renderTooltip,
      componentName: 'EuiToolTip' as const,
      triggerSelector: '[data-test-subj="fixed-trigger"]',
      panelSelector: '[data-test-subj="tooltip"]',
    };

    describe('is repositioned', () => {
      it('when `repositionOnScroll=true`', () => {
        testRepositionOnScroll({
          ...config,
          shouldReposition: true,
          propValue: true,
        });
      });

      it('when `componentDefaults` has `repositionOnScroll=true`', () => {
        testRepositionOnScroll({
          ...config,
          shouldReposition: true,
          componentDefaultValue: true,
        });
      });

      it('when `repositionOnScroll=true` even if `componentDefaults` has `repositionOnScroll=false`', () => {
        testRepositionOnScroll({
          ...config,
          shouldReposition: true,
          propValue: true,
          componentDefaultValue: false,
        });
      });
    });

    describe('is not repositioned', () => {
      it('when `repositionOnScroll=false` (default value)', () => {
        testRepositionOnScroll({ ...config, shouldReposition: false });
      });

      it('when `componentDefaults` has `repositionOnScroll=false`', () => {
        testRepositionOnScroll({
          ...config,
          shouldReposition: false,
          componentDefaultValue: false,
        });
      });

      it('when `repositionOnScroll=false` even if `componentDefaults` has `repositionOnScroll=true`', () => {
        testRepositionOnScroll({
          ...config,
          shouldReposition: false,
          propValue: false,
          componentDefaultValue: true,
        });
      });
    });
  });

  describe('with `scrollbar-gutter: stable` on the root element', () => {
    afterEach(() => {
      resetScrollbarGutter();
    });

    [false, true].forEach((withScrollbar) => {
      it(`centers a tooltip on an anchor in the right half of the page ${
        withScrollbar ? 'with' : 'without'
      } a scrollbar`, () => {
        setStableScrollbarGutter({ withScrollbar });
        cy.mount(
          <div
            css={{ display: 'flex', justifyContent: 'flex-end', padding: 100 }}
          >
            <EuiToolTip
              content="Tooltip"
              position="top"
              data-test-subj="tooltip"
            >
              <EuiButton data-test-subj="anchor">Anchor</EuiButton>
            </EuiToolTip>
          </div>
        );
        cy.get('[data-test-subj="anchor"]').trigger('mouseover');
        cy.get('[data-test-subj="tooltip"]').should('exist');

        cy.get('[data-test-subj="anchor"]').then(($anchor) => {
          const anchor = $anchor[0].getBoundingClientRect();
          cy.get('[data-test-subj="tooltip"]').should(($tooltip) => {
            const tooltip = $tooltip[0].getBoundingClientRect();
            const anchorCenter = anchor.left + anchor.width / 2;
            const tooltipCenter = tooltip.left + tooltip.width / 2;
            expect(tooltipCenter).to.be.closeTo(anchorCenter, 1);
          });
        });
      });
    });
  });
});
