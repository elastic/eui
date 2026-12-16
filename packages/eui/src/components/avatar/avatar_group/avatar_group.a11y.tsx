/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

/// <reference types="cypress" />
/// <reference types="cypress-real-events" />
/// <reference types="../../../../cypress/support" />

import React from 'react';

import { EuiAvatar } from '../avatar';
import { EuiAvatarGroup } from './avatar_group';

const surplusSelector = '[data-test-subj="euiAvatarGroup-surplus"]';
const avatarGroup = (
  <EuiAvatarGroup data-test-subj="avatarGroup" legend="Assignees" total={150}>
    <EuiAvatar name="Raphael" />
    <EuiAvatar name="Donatello" />
  </EuiAvatarGroup>
);

describe('EuiAvatarGroup accessibility', () => {
  it('has no accessibility violations with an overflow count', () => {
    cy.mount(avatarGroup);
    cy.get('[data-test-subj="avatarGroup"]')
      .should('have.attr', 'role', 'group')
      .and('have.attr', 'aria-label', 'Assignees');
    cy.get(surplusSelector).should('have.attr', 'aria-label', '148 more');
    cy.checkAxe();
  });

  it('has no accessibility violations when Tab expands the stack', () => {
    cy.realMount(
      <>
        <button data-test-subj="beforeAvatarGroup">Before avatars</button>
        {avatarGroup}
      </>
    );

    cy.get(surplusSelector).then(([surplus]) => {
      const collapsedOffset = surplus.getBoundingClientRect().left;

      cy.get('[data-test-subj="beforeAvatarGroup"]').focus();
      cy.realPress('Tab');
      cy.focused().should('have.attr', 'data-test-subj', 'avatarGroup');

      cy.get(surplusSelector).should(([expandedSurplus]) => {
        expect(expandedSurplus.getBoundingClientRect().left).to.be.greaterThan(
          collapsedOffset
        );
      });
    });

    cy.checkAxe();
  });

  it('has no accessibility violations while the stack is expanded on hover', () => {
    cy.realMount(
      <>
        {avatarGroup}
        <div data-test-subj="outsideAvatarGroup">Outside avatar group</div>
      </>
    );

    cy.get(surplusSelector).then(([surplus]) => {
      const collapsedOffset = surplus.getBoundingClientRect().left;

      cy.get('[role="img"][aria-label="Raphael"]').realHover();
      cy.contains('[role="tooltip"]', 'Raphael').should('be.visible');
      cy.get(surplusSelector).should(([expandedSurplus]) => {
        expect(expandedSurplus.getBoundingClientRect().left).to.be.greaterThan(
          collapsedOffset
        );
      });

      cy.get(surplusSelector).realHover();
      cy.contains('[role="tooltip"]', '148 more').should('be.visible');
      cy.checkAxe({
        context: { include: ['div[data-cy-root]', '[role="tooltip"]'] },
      });

      cy.get('[data-test-subj="outsideAvatarGroup"]').realHover();
      cy.get(surplusSelector).should(([collapsedSurplus]) => {
        expect(collapsedSurplus.getBoundingClientRect().left).to.equal(
          collapsedOffset
        );
      });
    });
  });
});
