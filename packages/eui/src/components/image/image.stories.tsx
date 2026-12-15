/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';

import { EuiImage } from './image';
import { EuiImageProps, SIZES } from './image_types';
import React from 'react';
import { EuiText } from '../text';

const meta: Meta<EuiImageProps> = {
  title: 'Display/EuiImage',
  component: EuiImage,
  argTypes: {
    size: { control: { type: 'text' } },
    caption: { control: { type: 'text' } },
  },
  // Component defaults
  args: {
    size: 'original',
  },
};

export default meta;
type Story = StoryObj<EuiImageProps>;

export const Playground: Story = {
  parameters: {
    // `src` points to a remote JPEG that is not byte-stable causing VRT flake.
    vrt: { skip: true },
  },
  args: {
    src: 'https://images.unsplash.com/photo-1650253618249-fb0d32d3865c?w=900&h=400&fit=crop&q=60',
  },
};

export const Basic: Story = {
  args: {
    allowFullScreen: true,
    hasShadow: true,
    size: 'm',
  },
  argTypes: {
    allowFullScreen: { control: 'boolean' },
    hasShadow: { control: 'boolean' },
    size: { control: 'select', options: SIZES },
  },
  render: ({ allowFullScreen, hasShadow, size }: EuiImageProps) => (
    <EuiImage
      allowFullScreen={allowFullScreen}
      alt="Many small white-spotted pink jellyfish floating in a dark aquarium"
      caption="Spotted jelly"
      hasShadow={hasShadow}
      size={size}
      src="https://images.unsplash.com/photo-1650253618249-fb0d32d3865c?w=900&h=900&fit=crop&q=60"
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const Float: Story = {
  render: (_args: EuiImageProps) => (
    <EuiText>
      <EuiImage
        alt="Many small white-spotted pink jellyfish floating in a dark aquarium"
        float="right"
        hasShadow
        margin="l"
        size="s"
        src="https://images.unsplash.com/photo-1650253618249-fb0d32d3865c?w=900&h=900&fit=crop&q=60"
      />
      <p>
        Text wraps around a floated image. Keep the text long enough to fill the
        space next to the image, so the layout reads as one block.
      </p>
      <p>
        The margin keeps the text away from the image. Floats clear inside
        EuiText, so the next paragraph starts below the image.
      </p>
      <p>
        Use floats only inside large bodies of text. In short content, the image
        can push the layout out of shape.
      </p>
    </EuiText>
  ),
  parameters: { vrt: { skip: true } },
};

export const SvgWithoutSize: Story = {
  render: (_args: EuiImageProps) => (
    <EuiImage
      alt="Blue circle"
      size="s"
      src={
        "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg'><circle cx='50' cy='50' r='40' fill='%23006BB8'/></svg>"
      }
    />
  ),
  parameters: { vrt: { skip: true } },
};
