/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, {
  FunctionComponent,
  HTMLAttributes,
  useEffect,
  useRef,
  useState,
} from 'react';
import { Global, css } from '@emotion/react';

import { useEuiMemoizedStyles, useGeneratedHtmlId } from '../../../services';
import { CommonProps } from '../../common';

import { useLoadingAriaLabel } from '../_loading_strings';
import {
  euiLoadingElasticRingStyles,
  PULSE_MIX_PROPERTY,
  pulseProperty,
} from './loading_elastic_ring.styles';
import { PULSE_BASE } from './constants';
import { EuiLoadingElasticRingMarkup } from './loading_elastic_ring_markup';
import { canSettle, settleRing } from './settle';

type Phase = 'loading' | 'settling' | 'settled';

export const MODES = ['sweep', 'pulse'] as const;
export type EuiLoadingElasticRingMode = (typeof MODES)[number];

export type EuiLoadingElasticRingProps = CommonProps &
  Omit<HTMLAttributes<HTMLDivElement>, 'color'> & {
    /** Animation style while loading. */
    mode?: EuiLoadingElasticRingMode;
    /**
     * Set `false` to settle into the static design (~600ms). The ring carries
     * on from where it is: the segments ease into place and the rotation lands
     * on a full turn. Once settling starts it finishes before loading resumes.
     */
    loading?: boolean;
  };

// The pulse widths are animated numbers, so they need to be registered.
const pulseProperties = css`
  ${PULSE_BASE.map(
    (base, i) => `@property ${pulseProperty(i)} {
      syntax: '<number>';
      inherits: true;
      initial-value: ${base};
    }`
  ).join('\n')}
  @property ${PULSE_MIX_PROPERTY} {
    syntax: '<number>';
    inherits: true;
    initial-value: 1;
  }
`;

/**
 * Branded Elastic loading ring (five-segment ring + mark).
 *
 * The loop is pure CSS and only animates `transform` and `opacity`, so it does
 * not need the main thread. When `loading` is `false` the ring settles into the
 * static ring with transitions (see `settle.ts`), which do need the main thread,
 * and the static ring takes over.
 *
 * POC: new component; may later replace or wrap `EuiLoadingElastic`.
 */
export const EuiLoadingElasticRing: FunctionComponent<
  EuiLoadingElasticRingProps
> = ({
  mode = 'sweep',
  loading = true,
  className,
  'aria-label': ariaLabel,
  ...rest
}) => {
  const styles = useEuiMemoizedStyles(euiLoadingElasticRingStyles);
  const defaultLabel = useLoadingAriaLabel();
  const idPrefix = useGeneratedHtmlId({
    prefix: 'euiLoadingElasticRingArrangement',
  });
  const isSweep = mode === 'sweep';

  const rootRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<Phase>(loading ? 'loading' : 'settled');
  // The loop starts from the settled ring when loading starts again
  const [resumed, setResumed] = useState(false);
  const loadingRef = useRef(loading);
  loadingRef.current = loading;
  const cancelSettle = useRef<() => void>();
  useEffect(() => () => cancelSettle.current?.(), []);

  useEffect(() => {
    if (loading) {
      // (Re)start. While settling this waits: the timeout below resumes it.
      if (phase === 'settled') {
        setResumed(true);
        setPhase('loading');
      }
      return;
    }

    if (phase !== 'loading') return;

    const root = rootRef.current;

    if (!root || !canSettle()) {
      setPhase('settled');
      return;
    }

    setPhase('settling');
    cancelSettle.current = settleRing(root, () => {
      if (loadingRef.current) setResumed(true);
      setPhase(loadingRef.current ? 'loading' : 'settled');
    });
  }, [loading, phase]);

  return (
    <EuiLoadingElasticRingMarkup
      className={className}
      css={styles[mode]}
      mode={mode}
      phase={phase}
      resumed={resumed}
      idPrefix={idPrefix}
      rootRef={rootRef}
      // A progressbar: indeterminate while loading, complete (100%) once settled
      role="progressbar"
      aria-label={ariaLabel || defaultLabel}
      aria-valuemin={loading ? undefined : 0}
      aria-valuemax={loading ? undefined : 100}
      aria-valuenow={loading ? undefined : 100}
      {...rest}
    >
      {!isSweep && <Global styles={pulseProperties} />}
    </EuiLoadingElasticRingMarkup>
  );
};

EuiLoadingElasticRing.displayName = 'EuiLoadingElasticRing';
