/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React from 'react';

import { render } from '../../../test/rtl';

import { EuiLoadingElasticRing } from './loading_elastic_ring';

describe('EuiLoadingElasticRing', () => {
  const getRing = (container: HTMLElement) =>
    container.querySelector('.euiLoadingElasticRing')!;

  describe('resuming', () => {
    it('does not resume when it mounts loading', () => {
      const { container } = render(<EuiLoadingElasticRing />);

      expect(getRing(container).getAttribute('data-phase')).toBe('loading');
      expect(getRing(container).hasAttribute('data-resume')).toBe(false);
    });

    it('starts the loop from the settled ring when loading starts again', () => {
      const { container, rerender } = render(
        <EuiLoadingElasticRing loading={false} />
      );
      expect(getRing(container).getAttribute('data-phase')).toBe('settled');

      rerender(<EuiLoadingElasticRing loading />);

      expect(getRing(container).getAttribute('data-phase')).toBe('loading');
      expect(getRing(container).hasAttribute('data-resume')).toBe(true);
    });
  });

  it('is a progressbar that is complete once it settled', () => {
    const { container } = render(<EuiLoadingElasticRing loading={false} />);
    const ring = getRing(container);

    expect(ring.getAttribute('role')).toBe('progressbar');
    expect(ring.getAttribute('aria-valuenow')).toBe('100');
  });
});
