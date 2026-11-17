import { css } from '@emotion/react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { useEuiMemoizedStyles, type UseEuiTheme } from '@elastic/eui';

type Props = {
  id: string;
  label: string;
};

const getStyles = ({ euiTheme }: UseEuiTheme) => css`
  width: 100%;
  height: 20rem;
  border: ${euiTheme.border.thin};
  border-radius: ${euiTheme.border.radius.medium};
`;

export const StorybookEmbed = ({ id, label }: Props) => {
  const { siteConfig } = useDocusaurusContext();
  const baseUrl = siteConfig.customFields?.storybookBaseUrl;
  const styles = useEuiMemoizedStyles(getStyles);

  if (typeof baseUrl !== 'string') return null;

  const src = `${baseUrl.replace(
    /\/$/,
    ''
  )}/iframe.html?id=${encodeURIComponent(id)}&viewMode=story`;

  return (
    <iframe
      css={styles}
      src={src}
      title={label}
      loading="lazy"
      allow="clipboard-write"
    />
  );
};
