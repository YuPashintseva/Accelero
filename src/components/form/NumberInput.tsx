import type { InputHTMLAttributes, ReactNode } from 'react';
import { Field, type FormFieldClassNames } from './Field';

export type NumberInputProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'children' | 'type'
> & {
  id: string;
  label?: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  classNames?: FormFieldClassNames & { input?: string };
};

export function NumberInput({
  id,
  label,
  hint,
  error,
  required,
  className,
  classNames,
  ...rest
}: NumberInputProps) {
  return (
    <Field
      label={label}
      hint={hint}
      error={error}
      required={required}
      htmlFor={id}
      classNames={classNames}
    >
      <input
        id={id}
        type="number"
        required={required}
        className={className ?? classNames?.input}
        {...rest}
      />
    </Field>
  );
}

