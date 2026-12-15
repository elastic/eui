import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createSandbox, getSandboxFiles } from './code_sandbox';
import { renderSnippetTemplate } from './snippet_template.cjs';
import { css } from '@emotion/react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {
  EuiCodeBlock,
  EuiButtonEmpty,
  EuiButtonGroup,
  EuiFieldNumber,
  EuiFieldText,
  EuiLoadingSpinner,
  EuiSelect,
  EuiSwitch,
  EuiText,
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
  /** Render the story at least this wide (px) and scroll the frame, so components keep their desktop layout */
  width?: number;
  /** Names of the story's args to show as controls. They need an `argTypes` entry in the story. */
  controls?: string[];
  /** Docgen of the component, the source of the controls' descriptions */
  definition?: { props?: Record<string, { description?: string }> };
  /** The snippet with a marker for each attribute a control changes */
  snippetTemplate?: string;
  /** The initial values of the props the markers stand for */
  snippetArgs?: Record<string, unknown>;
  /** Prop values the snippet leaves out, because the component uses them anyway */
  snippetDefaults?: Record<string, unknown>;
  /** Snippet taken from the story source, shown until Storybook sends its own */
  snippet?: string;
  /** Show only the story, without the code, controls and frame border, for use inside another container */
  bare?: boolean;
};

const STORY_PREPARED_EVENT = 'storyPrepared';
const STORY_RENDERED_EVENT = 'storyRendered';
/** Stop showing the loader if Storybook never reports the story as rendered */
const LOADER_TIMEOUT_MS = 15000;
/**
 * A story mounts when its frame comes within this distance of the viewport and
 * then stays mounted, so its settings and state persist. Each one is a full
 * Storybook runtime, so pages with many examples only load what readers reach.
 */
const MOUNT_MARGIN = '400px 0px';
/** The smallest a wide story is scaled down to before its frame scrolls */
const MIN_SCALE = 0.75;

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
    wrapperBare: css`
      border-radius: ${euiTheme.border.radius.medium};
      overflow: hidden;
    `,
    wrapper: css`
      margin-block: ${euiTheme.size.l};
      border: ${euiTheme.border.thin};
      border-radius: ${euiTheme.border.radius.medium};
      overflow: hidden;
    `,
    frame: css`
      position: relative;
      overflow-x: auto;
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
    controls: css`
      border-block-start: ${euiTheme.border.thin};
      background-color: ${euiTheme.colors.backgroundBasePlain};

      table {
        inline-size: 100%;
        border-collapse: collapse;
        font-size: ${euiTheme.size.m};
      }
      th,
      td {
        padding: ${euiTheme.size.s} ${euiTheme.size.m};
        text-align: start;
        vertical-align: middle;
        border: 0;
        border-block-end: ${euiTheme.border.thin};
      }
      tr:last-child td {
        border-block-end: 0;
      }
      th {
        color: ${euiTheme.colors.textSubdued};
        font-weight: ${euiTheme.font.weight.medium};
      }
      td:first-of-type {
        white-space: nowrap;
      }
      td:last-of-type {
        white-space: nowrap;
        inline-size: 1%;
      }
    `,
    codeActions: css`
      display: flex;
      justify-content: flex-end;
      padding: 0 ${euiTheme.size.s} ${euiTheme.size.xs};
    `,
    code: css`
      border-block-start: ${euiTheme.border.thin};
      background-color: ${euiTheme.colors.backgroundBaseSubdued};
    `,
  };
};

type Control = {
  name: string;
  type: 'boolean' | 'select' | 'text' | 'number';
  options: unknown[];
  value: unknown;
  description?: string;
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null;

/** Reads the controls of the named args from the `storyPrepared` payload. */
const readControls = (payload: unknown, names: string[]): Control[] => {
  if (!isRecord(payload)) return [];
  const { argTypes, initialArgs } = payload;
  if (!isRecord(argTypes)) return [];
  const values = isRecord(initialArgs) ? initialArgs : {};

  return names.flatMap((name): Control[] => {
    const argType = argTypes[name];
    if (!isRecord(argType)) return [];
    const control = isRecord(argType.control)
      ? argType.control.type
      : argType.control;
    const options = Array.isArray(argType.options) ? argType.options : [];
    const description =
      typeof argType.description === 'string' ? argType.description : undefined;

    if (control === 'boolean' || control === 'text' || control === 'number') {
      return [
        { name, type: control, options, value: values[name], description },
      ];
    }
    if (control === 'select' || control === 'radio') {
      return [
        { name, type: 'select', options, value: values[name], description },
      ];
    }
    return [];
  });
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

/**
 * The args the reader changed, in the format of Storybook's `args` URL
 * parameter, so a story that reloads starts with them. Storybook only accepts
 * booleans, numbers and simple strings there.
 */
const toUrlArgs = (
  values: Record<string, unknown>,
  initial: Record<string, unknown>
) =>
  Object.entries(values)
    .flatMap(([key, value]) => {
      if (value === initial[key] || !/^\w+$/.test(key)) return [];
      if (typeof value === 'boolean') return [`${key}:!${value}`];
      if (typeof value === 'number' && Number.isFinite(value)) {
        return [`${key}:${value}`];
      }
      if (typeof value === 'string' && /^[\w -]+$/.test(value)) {
        return [`${key}:${value}`];
      }
      return [];
    })
    .join(';');

export const StoryPreview = ({
  id,
  label,
  height,
  width,
  snippet = '',
  bare = false,
  snippetTemplate,
  snippetArgs = {},
  snippetDefaults = {},
  controls = [],
  definition,
}: Props) => {
  const { siteConfig } = useDocusaurusContext();
  const { colorMode } = useEuiTheme();
  const styles = useEuiMemoizedStyles(getStyles);
  const [argValues, setArgValues] = useState(snippetArgs);
  const [isMounted, setIsMounted] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isOpeningSandbox, setIsOpeningSandbox] = useState(false);
  const [controlList, setControlList] = useState<Control[]>([]);
  const frameRef = useRef<HTMLIFrameElement>(null);
  const frameBoxRef = useRef<HTMLDivElement>(null);
  const [frameBoxWidth, setFrameBoxWidth] = useState(0);
  const argValuesRef = useRef(argValues);
  argValuesRef.current = argValues;
  const baseUrl = siteConfig.customFields?.storybookBaseUrl;
  const euiVersion = siteConfig.customFields?.euiVersion;

  // The args are read when the color mode changes, which reloads the story.
  // Changing a control must not change the URL, it updates the story in place.
  const urlArgs = useMemo(
    () => toUrlArgs(argValuesRef.current, snippetArgs),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [colorMode]
  );
  const params = new URLSearchParams({
    id,
    viewMode: 'story',
    globals: `colorMode:${colorMode.toLowerCase()}`,
  });
  if (urlArgs) params.set('args', urlArgs);
  const src =
    typeof baseUrl === 'string'
      ? `${baseUrl.replace(/\/$/, '')}/iframe.html?${params}`
      : undefined;

  const postArgs = useCallback(
    (updatedArgs: Record<string, unknown>) => {
      if (typeof baseUrl !== 'string') return;

      frameRef.current?.contentWindow?.postMessage(
        JSON.stringify({
          key: 'storybook-channel',
          event: {
            type: 'updateStoryArgs',
            args: [{ storyId: id, updatedArgs }],
            from: 'docs-site',
          },
        }),
        new URL(baseUrl).origin
      );
    },
    [baseUrl, id]
  );

  useEffect(() => {
    if (typeof baseUrl !== 'string') return;

    const { origin } = new URL(baseUrl);
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== origin) return;

      const channelEvent = readChannelEvent(event.data);
      const [payload] = channelEvent?.args ?? [];

      if (
        channelEvent?.type === STORY_PREPARED_EVENT &&
        isRecord(payload) &&
        payload.id === id
      ) {
        // After a reload the story starts with the args in its URL, and the
        // panel shows the values the reader set
        const stored = argValuesRef.current;
        setControlList(
          readControls(payload, controls).map((control) =>
            control.name in stored
              ? { ...control, value: stored[control.name] }
              : control
          )
        );
      }
      if (channelEvent?.type === STORY_RENDERED_EVENT && payload === id) {
        setIsLoaded(true);
      }
    };

    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [baseUrl, id, controls, postArgs]);

  useEffect(() => {
    const box = frameBoxRef.current;
    if (!box) return;
    if (typeof IntersectionObserver === 'undefined') {
      setIsMounted(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsMounted(true);
          observer.disconnect();
        }
      },
      { rootMargin: MOUNT_MARGIN }
    );
    observer.observe(box);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const box = frameBoxRef.current;
    if (!box || !width) return;

    const observer = new ResizeObserver(([entry]) =>
      setFrameBoxWidth(entry.contentRect.width)
    );
    observer.observe(box);
    return () => observer.disconnect();
  }, [width]);

  useEffect(() => {
    setIsLoaded(false);
    if (!isMounted) return;

    const timeout = setTimeout(() => setIsLoaded(true), LOADER_TIMEOUT_MS);
    return () => clearTimeout(timeout);
  }, [src, isMounted]);

  if (!src) return null;

  const code = snippetTemplate
    ? renderSnippetTemplate(snippetTemplate, argValues, snippetDefaults)
    : snippet;

  const sandboxFiles = getSandboxFiles({
    code,
    colorMode,
    euiVersion: typeof euiVersion === 'string' ? euiVersion : 'latest',
  });

  const openSandbox = async () => {
    if (!sandboxFiles) return;
    // Open the tab on the click, so the browser does not block it
    const tab = window.open('', '_blank');
    setIsOpeningSandbox(true);
    try {
      const url = await createSandbox(sandboxFiles);
      if (tab) tab.location.href = url;
    } catch {
      tab?.close();
    } finally {
      setIsOpeningSandbox(false);
    }
  };

  const updateArg = (name: string, value: unknown) => {
    setArgValues((values) => ({ ...values, [name]: value }));
    setControlList((list) =>
      list.map((control) =>
        control.name === name ? { ...control, value } : control
      )
    );
    postArgs({ [name]: value });
  };

  // Render wide stories at their own width so responsive components keep their
  // desktop layout, and shrink them to fit the column down to MIN_SCALE
  const scale =
    width && frameBoxWidth
      ? Math.max(MIN_SCALE, Math.min(1, frameBoxWidth / width))
      : 1;

  return (
    <div css={bare ? styles.wrapperBare : styles.wrapper}>
      <div css={styles.frame} ref={frameBoxRef}>
        <div
          style={
            width
              ? { inlineSize: width * scale, blockSize: height * scale }
              : { blockSize: height }
          }
        >
          {isMounted && (
            <iframe
              css={isLoaded ? styles.iframe : styles.iframeLoading}
              ref={frameRef}
              src={src}
              title={label}
              height={height}
              style={
                width
                  ? {
                      inlineSize: width,
                      transform: `scale(${scale})`,
                      transformOrigin: 'top left',
                    }
                  : undefined
              }
            />
          )}
        </div>
        {isMounted && !isLoaded && (
          <div css={styles.loader} role="status" aria-label="Loading example">
            <EuiLoadingSpinner size="l" />
          </div>
        )}
      </div>
      {!bare && (
        <div css={styles.code}>
          <EuiCodeBlock
            language="tsx"
            isCopyable
            paddingSize="m"
            transparentBackground
          >
            {code}
          </EuiCodeBlock>
          {sandboxFiles && (
            <div css={styles.codeActions}>
              <EuiButtonEmpty
                size="xs"
                iconType="external"
                iconSide="right"
                isLoading={isOpeningSandbox}
                onClick={openSandbox}
              >
                Open in CodeSandbox
              </EuiButtonEmpty>
            </div>
          )}
        </div>
      )}
      {!bare && controlList.length > 0 && (
        <div css={styles.controls}>
          <table>
            <thead>
              <tr>
                <th>Prop</th>
                <th>Description</th>
                <th>Value</th>
              </tr>
            </thead>
            <tbody>
              {controlList.map((control) => (
                <tr key={control.name}>
                  <td>
                    <EuiText size="s" component="span">
                      <code>{control.name}</code>
                    </EuiText>
                  </td>
                  <td>
                    <EuiText size="s" color="subdued">
                      {definition?.props?.[control.name]?.description ??
                        control.description}
                    </EuiText>
                  </td>
                  <td>
                    <ControlField control={control} onChange={updateArg} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

const SEGMENTED_MAX_OPTIONS = 4;

const ControlField = ({
  control,
  onChange,
}: {
  control: Control;
  onChange: (name: string, value: unknown) => void;
}) => {
  const { name, type, options, value } = control;
  /** Options can be booleans or numbers, so send the original value back */
  const fromLabel = (label: string) =>
    options.find((option) => String(option) === label) ?? label;

  if (type === 'boolean') {
    return (
      <EuiSwitch
        compressed
        showLabel={false}
        label={name}
        checked={value === true}
        onChange={(event) => onChange(name, event.target.checked)}
      />
    );
  }

  if (type === 'select' && options.length <= SEGMENTED_MAX_OPTIONS) {
    return (
      <EuiButtonGroup
        legend={name}
        buttonSize="compressed"
        options={options.map((option) => ({
          id: String(option),
          label: String(option),
        }))}
        idSelected={String(value ?? '')}
        onChange={(id) => onChange(name, fromLabel(id))}
      />
    );
  }

  if (type === 'select') {
    return (
      <EuiSelect
        compressed
        aria-label={name}
        options={options.map((option) => ({
          value: String(option),
          text: String(option),
        }))}
        value={String(value ?? '')}
        onChange={(event) => onChange(name, fromLabel(event.target.value))}
      />
    );
  }

  if (type === 'number') {
    return (
      <EuiFieldNumber
        compressed
        aria-label={name}
        value={typeof value === 'number' ? value : ''}
        onChange={(event) => onChange(name, Number(event.target.value))}
      />
    );
  }

  return (
    <EuiFieldText
      compressed
      aria-label={name}
      value={String(value ?? '')}
      onChange={(event) => onChange(name, event.target.value)}
    />
  );
};
