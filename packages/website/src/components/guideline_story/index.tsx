import { PropsWithChildren } from 'react';
import { EuiFlexGroup } from '@elastic/eui';
import { Guideline } from '@elastic/eui-docusaurus-theme/lib/components/guideline';

import { StoryPreview } from '../story_preview';

type Props = {
  type: 'do' | 'dont';
  text: string;
  id: string;
  label: string;
  height: number;
  width?: number;
};

export const GuidelineStory = ({
  type,
  text,
  id,
  label,
  height,
  width,
}: Props) => (
  <Guideline type={type} text={text}>
    <StoryPreview bare id={id} label={label} height={height} width={width} />
  </Guideline>
);

/** Do and Don't examples side by side */
export const GuidelineStories = ({ children }: PropsWithChildren) => (
  <EuiFlexGroup gutterSize="m" wrap>
    {children}
  </EuiFlexGroup>
);
