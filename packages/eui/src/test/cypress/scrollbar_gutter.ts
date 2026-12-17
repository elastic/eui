/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

/// <reference types="cypress" />

const TALL_CONTENT_ID = 'euiTestScrollbarGutterTallContent';

/**
 * Sets `scrollbar-gutter: stable` on the root element, optionally with enough
 * content to render a scrollbar, and yields the root's layout width.
 *
 * With classic (space-taking) scrollbars and no scrollbar rendered,
 * Chromium's `documentElement.clientWidth` includes the reserved gutter while
 * the layout width excludes it. With overlay scrollbars (e.g. macOS default)
 * no gutter is reserved and both widths match.
 */
export const setStableScrollbarGutter = ({
  withScrollbar,
}: {
  withScrollbar: boolean;
}) =>
  cy.document().then((doc) => {
    const root = doc.documentElement;
    root.style.scrollbarGutter = 'stable';

    if (withScrollbar) {
      const tall = doc.createElement('div');
      tall.id = TALL_CONTENT_ID;
      tall.style.height = '200vh';
      doc.body.appendChild(tall);
    }

    const layoutWidth = root.getBoundingClientRect().width;
    cy.task(
      'log',
      `scrollbar-gutter: stable, withScrollbar=${withScrollbar}, clientWidth=${root.clientWidth}, layoutWidth=${layoutWidth}`
    );
    return cy.wrap(layoutWidth);
  });

export const resetScrollbarGutter = () =>
  cy.document().then((doc) => {
    doc.documentElement.style.scrollbarGutter = '';
    doc.getElementById(TALL_CONTENT_ID)?.remove();
  });
