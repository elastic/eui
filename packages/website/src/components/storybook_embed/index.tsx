import { css } from '@emotion/react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { useEuiMemoizedStyles, type UseEuiTheme } from '@elastic/eui';

type Props = {
  id: string;
  label: string;
  controls?: boolean;
};

const getStyles = ({ euiTheme }: UseEuiTheme) => css`
  width: 100%;
  border: ${euiTheme.border.thin};
  border-radius: ${euiTheme.border.radius.medium};
`;

export const StorybookEmbed = ({ id, label, controls = false }: Props) => {
  const { siteConfig } = useDocusaurusContext();
  const baseUrl = siteConfig.customFields?.storybookBaseUrl;
  const styles = useEuiMemoizedStyles(getStyles);

  if (typeof baseUrl !== 'string') return null;

  const normalizedBaseUrl = baseUrl.replace(/\/$/, '');
  const src = controls
    ? `${normalizedBaseUrl}?path=/story/${encodeURIComponent(
        id
      )}&nav=0&panel=right`
    : `${normalizedBaseUrl}/iframe.html?id=${encodeURIComponent(
        id
      )}&viewMode=story`;

  return (
    <iframe
      css={styles}
      src={src}
      title={label}
      height={controls ? 700 : 320}
      loading="lazy"
      allow="clipboard-write"
    />
  );
};
