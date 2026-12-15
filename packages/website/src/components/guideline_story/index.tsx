import { PropsWithChildren } from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import { css } from '@emotion/react';
import { EuiFlexGroup } from '@elastic/eui';
import { Guideline } from '@elastic/eui-docusaurus-theme/lib/components/guideline';

import { StoryPreview } from '../story_preview';

type Props = {
  type: 'do' | 'dont';
  text: string;
} & (
  | {
      /** A Storybook story ID */
      id: string;
      label: string;
      height: number;
      width?: number;
    }
  | {
      /** A path in the website `static` folder, for guidelines that only exist as an image */
      image: string;
      alt: string;
    }
);

const imageStyles = css`
  display: block;
  inline-size: 100%;
  block-size: auto;
`;

const GuidelineImage = ({ image, alt }: { image: string; alt: string }) => (
  <img css={imageStyles} src={useBaseUrl(image)} alt={alt} />
);

export const GuidelineStory = (props: Props) => (
  <Guideline
    type={props.type}
    text={props.text}
    panelPadding={'image' in props ? 'none' : 'm'}
  >
    {'image' in props ? (
      <GuidelineImage image={props.image} alt={props.alt} />
    ) : (
      <StoryPreview
        bare
        id={props.id}
        label={props.label}
        height={props.height}
        width={props.width}
      />
    )}
  </Guideline>
);

/** Do and Don't examples side by side */
export const GuidelineStories = ({ children }: PropsWithChildren) => (
  <EuiFlexGroup gutterSize="m" wrap>
    {children}
  </EuiFlexGroup>
);
