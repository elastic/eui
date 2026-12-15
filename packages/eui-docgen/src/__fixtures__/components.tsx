import React, {
  Component,
  ComponentProps,
  forwardRef,
  FunctionComponent,
  HTMLAttributes,
  memo,
  ReactNode,
} from 'react';

export interface CommonProps {
  /**
   * Accessible name for the element.
   */
  'aria-label'?: string;
}

export interface BaseProps {
  /**
   * How big it is. See {@link Sizes}.
   */
  size?: 'xs' | 's' | 'm';
  /**
   * Whether it is shown.
   * @default true
   */
  isVisible?: boolean;
  /**
   * The text to show.
   */
  label: string;
  title?: ReactNode;
}

export type BadgeProps = CommonProps &
  HTMLAttributes<HTMLSpanElement> &
  BaseProps;

/**
 * A badge.
 */
export const Badge: FunctionComponent<BadgeProps> = ({ size = 'm', label }) => (
  <span>{label}</span>
);

export const Memoized = memo(({ label }: { label: string }) => (
  <span>{label}</span>
));

export const Forwarded = forwardRef<HTMLDivElement, BaseProps>(
  ({ label }, ref) => <div ref={ref}>{label}</div>
);

interface ClassProps {
  /** The color. */
  color: 'primary' | 'danger';
  /** Whether it can be closed. */
  isClosable: boolean;
}

export class Panel extends Component<ClassProps> {
  static defaultProps = { isClosable: false };

  render() {
    return <div />;
  }
}

const _Inner = ({ gap = 4 }: { /** The gap. */ gap?: number }) => <i />;

export const Wrapper = (props: ComponentProps<typeof _Inner>) => (
  <_Inner {...props} />
);

type OnlyButton = { onClick: () => void; href?: never };
type OnlyLink = { href: string; onClick?: never };

export const Action: FunctionComponent<
  (OnlyButton | OnlyLink) & { children: ReactNode }
> = () => <a />;

export interface HookOptions {
  /** The prefix of the id. */
  prefix?: string;
}

export const useId = ({ prefix = 'id' }: HookOptions) => prefix;

/** Not a component */
export const add = (a: number, b: number) => a + b;

export interface Item {
  /** The id of the item. */
  id: string;
  name?: string;
}
