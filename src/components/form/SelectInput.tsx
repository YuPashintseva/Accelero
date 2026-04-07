import type { ReactNode, SelectHTMLAttributes } from 'react';
import { Field, type FormFieldClassNames } from './Field';

export type SelectOption = {
  value: string;
  label: ReactNode;
  disabled?: boolean;
};

export type SelectInputProps = Omit<
  SelectHTMLAttributes<HTMLSelectElement>,
  'children'
> & {
  id: string;
  label?: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  placeholder?: ReactNode;
  options?: SelectOption[];
  children?: ReactNode;
  classNames?: FormFieldClassNames & { select?: string };
};

export function SelectInput({
  id,
  label,
  hint,
  error,
  required,
  className,
  classNames,
  placeholder,
  options,
  children,
  ...rest
}: SelectInputProps) {
  return (
    <Field
      label={label}
      hint={hint}
      error={error}
      required={required}
      htmlFor={id}
      classNames={classNames}
    >
      <select
        id={id}
        required={required}
        className={className ?? classNames?.select}
        {...rest}
      >
        {placeholder != null ? (
          <option value="" disabled>
            {placeholder}
          </option>
        ) : null}
        {options?.map((o) => (
          <option key={o.value} value={o.value} disabled={o.disabled}>
            {o.label}
          </option>
        ))}
        {children}
      </select>
    </Field>
  );
}

