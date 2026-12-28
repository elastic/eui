/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { StrictMode, createRef } from 'react';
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

  it('forwards `ref` to the same element as `listRef`', () => {
    const ref = createRef<HTMLDivElement>();
    const listRef = jest.fn();
    const { getByTestSubject } = render(
      <EuiComboBoxOptionsList
        ref={ref}
        listboxAriaLabel="Options"
        listRef={listRef}
        setListOptionRefs={() => {}}
        matchingOptions={options}
        onCloseList={() => {}}
        options={options}
        rootId={htmlIdGenerator()}
        searchValue=""
        selectedOptions={[]}
      />
    );

    expect(ref.current).toBe(getByTestSubject('comboBoxOptionsList'));
    expect(listRef).toHaveBeenLastCalledWith(ref.current);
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
