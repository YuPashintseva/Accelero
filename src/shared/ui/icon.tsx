import * as Icons from 'lucide-react';
import type { LucideProps } from 'lucide-react';

type IconName = keyof typeof Icons;

type Props = LucideProps & {
  name: IconName;
};

export function Icon({ name, ...props }: Props) {
  const LucideIcon = Icons[name] as React.ComponentType<LucideProps>;

  return <LucideIcon {...props} />;
}
