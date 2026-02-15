import * as React from 'react';
import { cn } from '../../../shared/lib/cn';

type Props = React.HTMLAttributes<HTMLDivElement>;

export function Container({ className, ...props }: Props) {
  return (
    <div
      className={cn('mx-auto w-full max-w-7xl px-6', className)}
      {...props}
    />
  );
}
