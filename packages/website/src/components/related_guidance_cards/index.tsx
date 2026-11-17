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
        <EuiCard
          layout="horizontal"
          title={title}
          titleElement="h3"
          titleSize="xs"
          description={description}
          href={href}
          hasBorder
          paddingSize="m"
        />
      </EuiFlexItem>
    ))}
  </EuiFlexGrid>
);
