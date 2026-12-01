/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { StrictMode } from 'react';
import { render } from '../../../test/rtl';
import { htmlIdGenerator } from '../../../services';

import { EuiComboBoxOptionsList } from './combo_box_options_list';

const options = [
  { label: 'Titan' },
  { label: 'Enceladus' },
  { label: 'Mimas' },
];

describe('EuiComboBoxOptionsList', () => {
  const originalScrollIntoView = Element.prototype.scrollIntoView;
  const scrollIntoView = jest.fn();

  beforeEach(() => {
    Element.prototype.scrollIntoView = scrollIntoView;
  });

  afterEach(() => {
    Element.prototype.scrollIntoView = originalScrollIntoView;
    scrollIntoView.mockClear();
  });

  it('does not scroll the active option into view on mount in StrictMode', () => {
    render(
      <StrictMode>
        <EuiComboBoxOptionsList
          activeOptionIndex={2}
          listboxAriaLabel="Options"
          listRef={() => {}}
          setListOptionRefs={() => {}}
          matchingOptions={options}
          onCloseList={() => {}}
          options={options}
          rootId={htmlIdGenerator()}
          rowHeight="auto"
          searchValue=""
          selectedOptions={[]}
        />
      </StrictMode>
    );

    expect(scrollIntoView).not.toHaveBeenCalled();
  });
});
