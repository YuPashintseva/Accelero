import { Button as AntButton, type ButtonProps as AntButtonProps } from 'antd';

type Variant = 'primary' | 'outline' | 'ghost' | 'link';
type Size = 'sm' | 'md' | 'lg';

export type ButtonProps = Omit<
  AntButtonProps,
  'type' | 'size' | 'block' | 'variant'
> & {
  variant?: Variant;
  size?: Size;
  fullWidth?: boolean;
};

export function Button({
  variant,
  size,
  fullWidth,
  ...props
}: ButtonProps) {
  const type: AntButtonProps['type'] =
    variant === 'primary'
      ? 'primary'
      : variant === 'link'
        ? 'link'
        : variant === 'ghost'
          ? 'text'
          : 'default';

  const antSize: AntButtonProps['size'] =
    size === 'sm' ? 'small' : size === 'lg' ? 'large' : 'middle';

  return (
    <AntButton
      type={type}
      size={antSize}
      block={fullWidth}
      {...props}
    />
  );
}
