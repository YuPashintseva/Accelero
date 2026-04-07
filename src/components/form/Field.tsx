import type { ReactNode } from 'react';

export type FormFieldClassNames = {
  wrapper?: string;
  label?: string;
  hint?: string;
  error?: string;
};

type Props = {
  label?: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  required?: boolean;
  htmlFor?: string;
  classNames?: FormFieldClassNames;
  children: ReactNode;
};

export function Field({
  label,
  hint,
  error,
  required,
  htmlFor,
  classNames,
  children,
}: Props) {
  const hasMeta = label != null || hint != null || error != null;
  if (!hasMeta) return <>{children}</>;

  return (
    <div className={classNames?.wrapper}>
      {label != null && (
        <label htmlFor={htmlFor} className={classNames?.label}>
          {label}
          {required ? <span aria-hidden> *</span> : null}
        </label>
      )}
      {hint != null ? <div className={classNames?.hint}>{hint}</div> : null}
      {children}
      {error != null ? (
        <div className={classNames?.error} role="alert">
          {error}
        </div>
      ) : null}
    </div>
  );
}

