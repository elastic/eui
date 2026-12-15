/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { enableFunctionToggleControls } from '../../../.storybook/utils';
import { EuiButton } from '../button';
import { EuiSearchBar, EuiSearchBarProps } from './search_bar';
import { Query } from './query';
import { EuiText } from '../text';
import { EuiFormErrorText } from '../form';
import { EuiSpacer } from '../spacer';
import { useGeneratedHtmlId } from '../../services';

const tags = [
  { name: 'marketing', color: 'danger' },
  { name: 'finance', color: 'success' },
  { name: 'eng', color: 'success' },
  { name: 'sales', color: 'warning' },
  { name: 'ga', color: 'success' },
];

const meta: Meta<EuiSearchBarProps> = {
  title: 'Forms/EuiSearchBar/EuiSearchBar',
  component: EuiSearchBar,
  argTypes: {
    toolsLeft: {
      control: 'boolean',
      description: 'Toogle the control to display an example for left tools',
      mapping: {
        true: <EuiButton>Left tools button</EuiButton>,
        false: undefined,
      },
    },
    toolsRight: {
      control: 'boolean',
      description: 'Toogle the control to display an example for right tools',
      mapping: {
        true: <EuiButton>Right tools button</EuiButton>,
        false: undefined,
      },
    },
  },
};
enableFunctionToggleControls(meta, ['onChange']);

export default meta;
type Story = StoryObj<EuiSearchBarProps>;

export const Playground: Story = {
  args: {
    // setting up props for easier testing/QA
    compressed: false,
    dateFormat: {},
    defaultQuery: '',
    query: '',
    box: {
      placeholder: 'Enter a search term or query...',
      incremental: false,
      schema: {
        strict: true,
        fields: {
          type: {
            type: 'string',
          },
          active: {
            type: 'boolean',
          },
          status: {
            type: 'string',
          },
          followers: {
            type: 'number',
          },
          comments: {
            type: 'number',
          },
          stars: {
            type: 'number',
          },
          owner: {
            type: 'string',
          },
          tag: {
            type: 'string',
            validate: (value: string) => {
              if (value !== '' && !tags.some((tag) => tag.name === value)) {
                throw new Error(
                  `unknown tag (possible values: ${tags
                    .map((tag) => tag.name)
                    .join(',')})`
                );
              }
            },
          },
        },
      },
    },
    filters: [
      {
        type: 'field_value_toggle_group',
        field: 'status',
        items: [
          {
            value: 'open',
            name: 'Open',
          },
          {
            value: 'closed',
            name: 'Closed',
          },
        ],
      },
      {
        type: 'is',
        field: 'active',
        name: 'Active',
        negatedName: 'Inactive',
      },
      {
        type: 'field_value_toggle',
        name: 'Mine',
        field: 'owner',
        value: 'dewey',
      },
      {
        type: 'field_value_toggle',
        name: 'Popular',
        field: 'followers',
        value: 5,
        operator: 'gt',
      },
      {
        type: 'field_value_selection',
        field: 'tag',
        name: 'Tag',
        multiSelect: 'or',
        operator: 'exact',
        cache: 10000, // will cache the loaded tags for 10 sec
        options: () =>
          new Promise((resolve) => {
            setTimeout(() => {
              resolve(
                tags.map((tag) => ({
                  value: tag.name,
                  view: tag.name,
                }))
              );
            }, 2000);
          }),
        autoSortOptions: true,
      },
    ],
    // casting to any to allow for easier teasting/QA via toggle switch
    toolsLeft: false as any,
    toolsRight: false as any,
  },
};

export const WithBoxTestSubj: Story = {
  name: 'With box data-test-subj',
  parameters: {
    vrt: {
      // Same render as the Playground, only adds a test subj for test tooling
      skip: true,
    },
  },
  args: {
    ...Playground.args,
    box: {
      ...Playground.args?.box,
      'data-test-subj': 'searchBarBox',
    },
  },
};

export const Basic: Story = {
  render: (_args: EuiSearchBarProps) => (
    <EuiSearchBar
      box={{ placeholder: 'Search, for example: is:active owner:dewey' }}
      filters={[
        {
          type: 'is',
          field: 'active',
          name: 'Active',
          negatedName: 'Inactive',
        },
        {
          type: 'field_value_toggle',
          name: 'Mine',
          field: 'owner',
          value: 'dewey',
        },
      ]}
      onChange={() => {}}
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const WithValidation: Story = {
  render: function Render(_args: EuiSearchBarProps) {
    const [error, setError] = useState<Error | null>(null);
    const errorId = useGeneratedHtmlId();

    return (
      <>
        <EuiSearchBar
          box={{
            placeholder: 'Type an invalid query like "tag:value OR"',
            'aria-describedby': error ? errorId : undefined,
          }}
          onChange={({ error }) => setError(error)}
          showErrorTooltip={false}
        />
        {error && (
          <>
            <EuiSpacer size="s" />
            <EuiFormErrorText id={errorId}>
              {`Invalid search: ${error.message}`}
            </EuiFormErrorText>
          </>
        )}
      </>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const WithSchema: Story = {
  render: (_args: EuiSearchBarProps) => (
    <EuiSearchBar
      box={{
        placeholder: 'Try tag:cloud or followers>5',
        schema: {
          strict: true,
          fields: {
            followers: { type: 'number' },
            tag: {
              type: 'string',
              validate: (value: string) => {
                if (value !== 'cloud' && value !== 'eng') {
                  throw new Error('unknown tag (possible values: cloud, eng)');
                }
              },
            },
          },
        },
      }}
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const Incremental: Story = {
  render: function Render(_args: EuiSearchBarProps) {
    const [queryText, setQueryText] = useState('');

    return (
      <>
        <EuiSearchBar
          box={{ incremental: true, placeholder: 'Type to search' }}
          onChange={({ queryText }) => setQueryText(queryText)}
        />
        <EuiSpacer size="s" />
        <EuiText size="s">
          <p>Searched for: {queryText}</p>
        </EuiText>
      </>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const Controlled: Story = {
  render: function Render(_args: EuiSearchBarProps) {
    const [query, setQuery] = useState(Query.parse('is:active'));

    return (
      <>
        <EuiSearchBar
          filters={[
            {
              type: 'is',
              field: 'active',
              name: 'Active',
              negatedName: 'Inactive',
            },
          ]}
          onChange={({ query }) => {
            if (query) setQuery(query);
          }}
          query={query}
        />
        <EuiSpacer size="s" />
        <EuiButton onClick={() => setQuery(Query.parse(''))}>
          Clear query
        </EuiButton>
      </>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const WithFilters: Story = {
  render: (_args: EuiSearchBarProps) => (
    <EuiSearchBar
      filters={[
        {
          type: 'field_value_selection',
          field: 'tag',
          name: 'Tag',
          multiSelect: 'or',
          options: [
            { value: 'cloud', name: 'Cloud' },
            { value: 'eng', name: 'Engineering' },
            { value: 'sales', name: 'Sales' },
          ],
        },
        { type: 'is', field: 'active', name: 'Active' },
      ]}
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const CustomFilter: Story = {
  render: (_args: EuiSearchBarProps) => (
    <EuiSearchBar
      filters={[
        {
          type: 'custom_component',
          component: ({ query, onChange }) => (
            <EuiButton
              onClick={() =>
                onChange?.(
                  query.addSimpleFieldValue('tag', 'cloud', false, 'eq')
                )
              }
            >
              Exclude cloud
            </EuiButton>
          ),
        },
      ]}
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const WithHint: Story = {
  render: (_args: EuiSearchBarProps) => (
    <EuiSearchBar
      box={{ placeholder: 'Search, for example: is:active' }}
      hint={{
        content: 'Use field:value to search a field, for example owner:dewey.',
      }}
    />
  ),
  parameters: { vrt: { skip: true } },
};
