/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { useEffect, useState } from 'react';
import type { Meta, StoryObj, ReactRenderer } from '@storybook/react-vite';
import type { StoryContext } from 'storybook/internal/csf';
import { css } from '@emotion/react';

import { within } from '../../../.storybook/test';
import { VRT_SELECTORS, playDecorator } from '../../../.storybook/vrt';
import { mathWithUnits } from '../../global_styling';

import {
  EuiCodeBlock,
  EuiCodeBlockProps,
  FONT_SIZES,
  PADDING_SIZES,
} from './code_block';
import { expect, userEvent, waitFor } from 'storybook/test';
import { EuiButton } from '../button';
import { EuiFlexGroup, EuiFlexItem } from '../flex';
import { EuiPanel } from '../panel';

const meta: Meta<EuiCodeBlockProps> = {
  title: 'Editors & Syntax/EuiCodeBlock',
  component: EuiCodeBlock,
  argTypes: {
    lineNumbers: { control: 'object' },
    overflowHeight: { control: 'number' },
  },
  args: {
    // Component defaults
    fontSize: 's',
    paddingSize: 'l',
    whiteSpace: 'pre-wrap',
    lineNumbers: false,
    isCopyable: false,
    isVirtualized: false,
    transparentBackground: false,
  },
};

export default meta;
type Story = StoryObj<EuiCodeBlockProps>;

const htmlCode = `<p>
  <!-- Hello world -->
</p>`;

export const Playground: Story = {
  args: {
    children: htmlCode,
  },
};

export const StartValue: Story = {
  args: {
    children: htmlCode,
    language: 'html',
    lineNumbers: {
      start: 10,
    },
  },
  argTypes: {
    lineNumbers: { table: { disable: true } },
  },
};

export const HighlightedLines: Story = {
  args: {
    children: htmlCode,
    language: 'html',
    lineNumbers: {
      highlight: '1,3',
    },
  },
  argTypes: {
    lineNumbers: { table: { disable: true } },
  },
};

export const Annotations: Story = {
  args: {
    children: htmlCode,
    language: 'html',
    lineNumbers: {
      annotations: {
        2: 'Hello world',
      },
    },
  },
  argTypes: {
    lineNumbers: { table: { disable: true } },
  },
  parameters: {
    vrt: { selector: VRT_SELECTORS.portal },
  },
  play: async ({ canvasElement }: StoryContext<ReactRenderer>) => {
    const canvas = within(canvasElement);
    const annotationButton = await canvas.findByRole('button', {
      name: 'Click to view a code annotation for line 2',
    });

    userEvent.click(annotationButton);

    const dialog = await canvas.findByRole('dialog');

    expect(dialog).toHaveTextContent('Hello world');
  },
};

export const Highlight: Story = {
  tags: ['vrt-only'],
  args: {
    children: `<p>
  <!-- Hello world -->
  Lorem ipsum
</p>`,
    lineNumbers: {
      start: 1,
      highlight: '2-3',
      annotations: { 3: 'A special note about this line' },
    },
  },
};

export const HighContrast: Story = {
  tags: ['vrt-only'],
  globals: { highContrastMode: true },
  args: {
    whiteSpace: 'pre',
    language: 'json',
    lineNumbers: {
      start: 32,
      highlight: '32, 34-37, 40',
      annotations: {
        34: (
          <>
            A <b>special</b> note about this line
          </>
        ),
        38: 'Also accepts quick plaintext notes',
      },
    },
    children: `"OriginLocation": [
  {
    "coordinates": [
      -97.43309784,
      37.64989853
    ],
    "type": "Point"
  }
],`,
  },
};

/* This Story verifies that updated data in a virtualized code block is
rendered correctly and not cut-off after scrolling */
export const VirtualizedCodeBlockScrolling: Story = {
  tags: ['vrt-only'],
  parameters: {
    codeSnippet: {
      skip: true,
    },
  },
  play: playDecorator(async ({ canvasElement }) => {
    // Wait for the virtualized code block to render the content.
    await waitFor(
      () => {
        expect(
          canvasElement.querySelector('.euiCodeBlock__pre')?.textContent
        ).toContain('Post title');
        expect(
          canvasElement.querySelector('[data-complete="true"]')
        ).not.toBeNull();
      },
      { timeout: 5000 }
    );
  }),
  // Use dark mode to better visualize container boundaries
  globals: { colorMode: 'dark' },
  render: function Render() {
    const [response, setResponse] = useState('{}');
    const [isLoading, setIsLoading] = useState(false);
    const [hasSecondLoadCompleted, setHasSecondLoadCompleted] = useState(false);

    const handleSubmit = (onComplete?: () => void) => {
      setIsLoading(true);
      const data = Array.from({ length: 100 }, (_, i) => ({
        userId: Math.floor(i / 10) + 1,
        id: i + 1,
        title: `Post title ${i + 1}`,
        body: `This is the body of post ${
          i + 1
        }. It contains enough text to make the code block tall enough to require virtualization and scrolling.`,
      }));

      // Delay to keep VRT images more stable
      setTimeout(() => {
        setResponse(JSON.stringify(data, null, 2));
        setIsLoading(false);
        onComplete?.();
      }, 75);
    };

    useEffect(() => {
      handleSubmit();
    }, []);

    useEffect(() => {
      if (response === '{}') return;

      // Scroll the code block after response updates to test if virtualization
      // Calculates the scroll height and position correctly
      const pre = document.querySelector('.euiCodeBlock__pre');
      if (pre) {
        pre.scrollBy({
          top: 75,
        });

        // Trigger a second load after scroll to simulate potential issues
        setTimeout(() => {
          handleSubmit(() => setHasSecondLoadCompleted(true));
        }, 10);
      }
    }, [response]);

    return (
      <EuiFlexGroup
        direction="row"
        gutterSize="m"
        data-complete={hasSecondLoadCompleted}
        css={({ euiTheme }) => css`
          block-size: calc(
            100vh - ${mathWithUnits(euiTheme.size.base, (x) => x * 2)}
          );
        `}
      >
        <EuiFlexItem grow={false}>
          <EuiButton
            type="submit"
            iconType="sortRight"
            isLoading={isLoading}
            onClick={() => handleSubmit()}
          >
            Submit
          </EuiButton>
        </EuiFlexItem>
        <EuiFlexItem grow={2}>
          <EuiCodeBlock
            language="json"
            fontSize="s"
            paddingSize="m"
            isCopyable={true}
            lineNumbers
            isVirtualized
            overflowHeight="100%"
          >
            {response}
          </EuiCodeBlock>
        </EuiFlexItem>
      </EuiFlexGroup>
    );
  },
};

export const Basic: Story = {
  args: {
    fontSize: 's',
    isCopyable: true,
    lineNumbers: true,
    paddingSize: 'l',
  },
  argTypes: {
    fontSize: { control: 'select', options: FONT_SIZES },
    isCopyable: { control: 'boolean' },
    lineNumbers: { control: 'boolean' },
    paddingSize: { control: 'select', options: PADDING_SIZES },
  },
  render: ({
    fontSize,
    isCopyable,
    lineNumbers,
    paddingSize,
  }: EuiCodeBlockProps) => (
    <EuiCodeBlock
      fontSize={fontSize}
      isCopyable={isCopyable}
      language="html"
      lineNumbers={lineNumbers}
      paddingSize={paddingSize}
    >
      {`<p>
  <!-- Hello world -->
</p>`}
    </EuiCodeBlock>
  ),
  parameters: { vrt: { skip: true } },
};

export const Scrolling: Story = {
  render: function Render() {
    return (
      <EuiCodeBlock language="sql" overflowHeight={150}>
        {`-- I'm an example of SQL
CREATE TABLE "topic" (
  "id" serial NOT NULL PRIMARY KEY,
  "forum_id" integer NOT NULL,
  "subject" varchar(255) NOT NULL
);
ALTER TABLE "topic"
ADD CONSTRAINT forum_id FOREIGN KEY ("forum_id")
REFERENCES "forum" ("id");
insert into "topic" ("forum_id", "subject")
values (2, 'D''artagnian');`}
      </EuiCodeBlock>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const LineNumbers: Story = {
  render: function Render() {
    return (
      <EuiCodeBlock
        language="json"
        fontSize="m"
        paddingSize="m"
        lineNumbers={{
          start: 32,
          highlight: '32, 34-37, 40',
          annotations: {
            34: 'Coordinates can be obtained from Elastic Maps',
            38: 'Allowed types: Point, Area',
          },
        }}
      >
        {`"OriginLocation": [
  {
    "coordinates": [
      -97.43309784,
      37.64989853
    ],
    "type": "Point"
  }
],`}
      </EuiCodeBlock>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const TransparentBackground: Story = {
  render: (_args: EuiCodeBlockProps) => (
    <EuiCodeBlock language="html" paddingSize="none" transparentBackground>
      {`<p>
  <!-- Hello world -->
</p>`}
    </EuiCodeBlock>
  ),
  parameters: { vrt: { skip: true } },
};

export const FillVerticalSpace: Story = {
  render: (_args: EuiCodeBlockProps) => (
    <EuiPanel css={{ blockSize: 200 }} paddingSize="none">
      <EuiCodeBlock language="json" overflowHeight="100%">
        {JSON.stringify(
          Array.from({ length: 12 }, (_, i) => ({
            id: i + 1,
            name: `Item ${i + 1}`,
          })),
          null,
          2
        )}
      </EuiCodeBlock>
    </EuiPanel>
  ),
  parameters: { vrt: { skip: true } },
};

export const Wrapping: Story = {
  args: { whiteSpace: 'pre' },
  argTypes: {
    whiteSpace: { control: 'select', options: ['pre', 'pre-wrap'] },
  },
  render: ({ whiteSpace }: EuiCodeBlockProps) => (
    <EuiCodeBlock language="bash" whiteSpace={whiteSpace}>
      {`curl -X POST "https://localhost:9200/my-index/_doc?pretty" -H "Content-Type: application/json" -d '{"message": "A long command that does not fit on one line"}'`}
    </EuiCodeBlock>
  ),
  parameters: { vrt: { skip: true } },
};

export const Virtualized: Story = {
  render: (_args: EuiCodeBlockProps) => (
    <EuiCodeBlock isVirtualized language="json" overflowHeight={200}>
      {JSON.stringify(
        Array.from({ length: 1000 }, (_, i) => ({
          id: i + 1,
          name: `Item ${i + 1}`,
        })),
        null,
        2
      )}
    </EuiCodeBlock>
  ),
  parameters: { vrt: { skip: true } },
};
