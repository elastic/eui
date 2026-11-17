import { EuiCard, EuiFlexGrid, EuiFlexItem } from '@elastic/eui';

export type RelatedGuidanceItem = {
  title: string;
  description: string;
  href: string;
};

export const RelatedGuidanceCards = ({
  items,
}: {
  items: RelatedGuidanceItem[];
}) => (
  <EuiFlexGrid columns={2}>
    {items.map(({ title, description, href }) => (
      <EuiFlexItem key={href}>
        <EuiCard title={title} description={description} href={href} />
      </EuiFlexItem>
    ))}
  </EuiFlexGrid>
);
