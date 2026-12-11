import { useEffect, useState } from 'react';
import { css } from '@emotion/react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {
  EuiCodeBlock,
  EuiLoadingSpinner,
  euiCanAnimate,
  useEuiMemoizedStyles,
  useEuiTheme,
  type UseEuiTheme,
} from '@elastic/eui';

type Props = {
  id: string;
  label: string;
  /** Height of the story canvas in px */
  height: number;
  /** Snippet taken from the story source, shown until Storybook sends its own */
  snippet: string;
};

const SNIPPET_EVENT = 'storybook/code-snippet/snippet-rendered';
const STORY_RENDERED_EVENT = 'storyRendered';
/** Stop showing the loader if Storybook never reports the story as rendered */
const LOADER_TIMEOUT_MS = 15000;

const getStyles = ({ euiTheme }: UseEuiTheme) => {
  const iframe = css`
    display: block;
    inline-size: 100%;
    border: 0;

    ${euiCanAnimate} {
      transition: opacity ${euiTheme.animation.normal} ease-in;
    }
  `;

  return {
    wrapper: css`
      margin-block: ${euiTheme.size.l};
      border: ${euiTheme.border.thin};
      border-radius: ${euiTheme.border.radius.medium};
      overflow: hidden;
    `,
    frame: css`
      position: relative;
      background-color: ${euiTheme.colors.backgroundBasePlain};
    `,
    iframe,
    iframeLoading: css`
      ${iframe}
      opacity: 0;
    `,
    loader: css`
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      pointer-events: none;
    `,
    code: css`
      border-block-start: ${euiTheme.border.thin};
      background-color: ${euiTheme.colors.backgroundBaseSubdued};
    `,
  };
};

type ChannelEvent = { type: string; args: unknown[] };

/**
 * The embedded story sends Storybook's channel events, such as the snippet the
 * code-snippet addon generates, to this window as `postMessage`s.
 */
const readChannelEvent = (data: unknown): ChannelEvent | undefined => {
  if (typeof data !== 'string') return undefined;

  try {
    const message: unknown = JSON.parse(data);
    if (typeof message !== 'object' || message === null) return undefined;
    if (!('key' in message) || message.key !== 'storybook-channel') {
      return undefined;
    }
    if (!('event' in message)) return undefined;

    const { event } = message;
    if (typeof event !== 'object' || event === null) return undefined;
    if (!('type' in event) || typeof event.type !== 'string') return undefined;
    if (!('args' in event) || !Array.isArray(event.args)) return undefined;

    return { type: event.type, args: event.args };
  } catch {
    return undefined;
  }
};

export const StoryPreview = ({ id, label, height, snippet }: Props) => {
  const { siteConfig } = useDocusaurusContext();
  const { colorMode } = useEuiTheme();
  const styles = useEuiMemoizedStyles(getStyles);
  const [runtimeSnippet, setRuntimeSnippet] = useState<string>();
  const [isLoaded, setIsLoaded] = useState(false);
  const baseUrl = siteConfig.customFields?.storybookBaseUrl;

  const params = new URLSearchParams({
    id,
    viewMode: 'story',
    globals: `colorMode:${colorMode.toLowerCase()}`,
  });
  const src =
    typeof baseUrl === 'string'
      ? `${baseUrl.replace(/\/$/, '')}/iframe.html?${params}`
      : undefined;

  useEffect(() => {
    if (typeof baseUrl !== 'string') return;

    const { origin } = new URL(baseUrl);
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== origin) return;

      const channelEvent = readChannelEvent(event.data);
      const [payload] = channelEvent?.args ?? [];

      if (channelEvent?.type === STORY_RENDERED_EVENT && payload === id) {
        setIsLoaded(true);
      }
      if (
        channelEvent?.type === SNIPPET_EVENT &&
        typeof payload === 'object' &&
        payload !== null &&
        'id' in payload &&
        payload.id === id &&
        'source' in payload &&
        typeof payload.source === 'string' &&
        payload.source.trim()
      ) {
        setRuntimeSnippet(payload.source.trim());
      }
    };

    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [baseUrl, id]);

  // A new URL (for example after switching the color mode) loads the story again
  useEffect(() => {
    setIsLoaded(false);
    const timeout = setTimeout(() => setIsLoaded(true), LOADER_TIMEOUT_MS);
    return () => clearTimeout(timeout);
  }, [src]);

  if (!src) return null;

  return (
    <div css={styles.wrapper}>
      <div css={styles.frame}>
        <iframe
          css={isLoaded ? styles.iframe : styles.iframeLoading}
          src={src}
          title={label}
          height={height}
          loading="lazy"
        />
        {!isLoaded && (
          <div css={styles.loader} role="status" aria-label="Loading example">
            <EuiLoadingSpinner size="l" />
          </div>
        )}
      </div>
      <div css={styles.code}>
        <EuiCodeBlock
          language="tsx"
          isCopyable
          paddingSize="m"
          transparentBackground
        >
          {runtimeSnippet ?? snippet}
        </EuiCodeBlock>
      </div>
    </div>
  );
};
