import { useEffect, useState } from 'react';
import { css } from '@emotion/react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {
  EuiCodeBlock,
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

const getStyles = ({ euiTheme }: UseEuiTheme) => ({
  wrapper: css`
    margin-block: ${euiTheme.size.l};
    border: ${euiTheme.border.thin};
    border-radius: ${euiTheme.border.radius.medium};
    overflow: hidden;
  `,
  iframe: css`
    display: block;
    inline-size: 100%;
    border: 0;
  `,
  code: css`
    border-block-start: ${euiTheme.border.thin};
    background-color: ${euiTheme.colors.backgroundBaseSubdued};
  `,
});

/**
 * The embedded story sends the snippet the code-snippet addon generates over
 * Storybook's channel as a `postMessage`.
 */
const readSnippet = (data: unknown, id: string): string | undefined => {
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
    if (!('type' in event) || event.type !== SNIPPET_EVENT) return undefined;
    if (!('args' in event) || !Array.isArray(event.args)) return undefined;

    const [payload] = event.args;
    if (payload?.id === id && typeof payload.source === 'string') {
      return payload.source.trim() || undefined;
    }
  } catch {
    return undefined;
  }
  return undefined;
};

export const StoryPreview = ({ id, label, height, snippet }: Props) => {
  const { siteConfig } = useDocusaurusContext();
  const { colorMode } = useEuiTheme();
  const styles = useEuiMemoizedStyles(getStyles);
  const [runtimeSnippet, setRuntimeSnippet] = useState<string>();
  const baseUrl = siteConfig.customFields?.storybookBaseUrl;

  useEffect(() => {
    if (typeof baseUrl !== 'string') return;

    const { origin } = new URL(baseUrl);
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== origin) return;
      const received = readSnippet(event.data, id);
      if (received) setRuntimeSnippet(received);
    };

    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [baseUrl, id]);

  if (typeof baseUrl !== 'string') return null;

  const params = new URLSearchParams({
    id,
    viewMode: 'story',
    globals: `colorMode:${colorMode.toLowerCase()}`,
  });

  return (
    <div css={styles.wrapper}>
      <iframe
        css={styles.iframe}
        src={`${baseUrl.replace(/\/$/, '')}/iframe.html?${params}`}
        title={label}
        height={height}
        loading="lazy"
      />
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
