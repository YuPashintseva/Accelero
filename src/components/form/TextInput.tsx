import type { InputHTMLAttributes, ReactNode } from 'react';
import { Field, type FormFieldClassNames } from './Field';

export type TextInputProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'children' | 'type'
> & {
  id: string;
  label?: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  classNames?: FormFieldClassNames & { input?: string };
  type?: Extract<
    InputHTMLAttributes<HTMLInputElement>['type'],
    'text' | 'email' | 'password' | 'search' | 'tel' | 'url'
  >;
};

export function TextInput({
  id,
  label,
  hint,
  error,
  required,
  className,
  classNames,
  type = 'text',
  ...rest
}: TextInputProps) {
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
        type={type}
        required={required}
        className={className ?? classNames?.input}
        {...rest}
      />
    </Field>
  );
}

