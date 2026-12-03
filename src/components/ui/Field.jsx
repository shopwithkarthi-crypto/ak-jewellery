import { forwardRef, useId } from 'react';
import { cn } from '@/utils/format';
import { useTranslation } from '@/i18n';

/**
 * Accessible form controls. Labels, hints and errors are wired with
 * aria-describedby; aria-invalid drives the error styling.
 */
function useFieldIds(name) {
  const base = useId();
  return { id: `${base}-${name}`, hintId: `${base}-${name}-hint`, errorId: `${base}-${name}-error` };
}

function FieldShell({ label, required, optional, hint, error, ids, children, className }) {
  const { t } = useTranslation();
  return (
    <div className={className}>
      <label htmlFor={ids.id} className="field-label">
        {label}
        {required && (
          <span className="text-danger" aria-hidden="true">
            {' '}
            *
          </span>
        )}
        {optional && <span className="font-normal text-muted"> ({t('common.optional')})</span>}
      </label>
      {children}
      {hint && !error && (
        <p id={ids.hintId} className="field-hint">
          {hint}
        </p>
      )}
      {error && (
        <p id={ids.errorId} className="field-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

const describedBy = (ids, hint, error) => [error ? ids.errorId : null, hint && !error ? ids.hintId : null].filter(Boolean).join(' ') || undefined;

export const TextField = forwardRef(function TextField({ name, label, hint, error, required, optional, className, ...props }, ref) {
  const ids = useFieldIds(name);
  return (
    <FieldShell {...{ label, hint, error, required, optional, ids, className }}>
      <input
        ref={ref}
        id={ids.id}
        name={name}
        className="field-input"
        aria-invalid={error ? 'true' : undefined}
        aria-required={required || undefined}
        aria-describedby={describedBy(ids, hint, error)}
        {...props}
      />
    </FieldShell>
  );
});

export const TextAreaField = forwardRef(function TextAreaField({ name, label, hint, error, required, optional, className, rows = 4, ...props }, ref) {
  const ids = useFieldIds(name);
  return (
    <FieldShell {...{ label, hint, error, required, optional, ids, className }}>
      <textarea
        ref={ref}
        id={ids.id}
        name={name}
        rows={rows}
        className="field-input resize-y"
        aria-invalid={error ? 'true' : undefined}
        aria-required={required || undefined}
        aria-describedby={describedBy(ids, hint, error)}
        {...props}
      />
    </FieldShell>
  );
});

export const SelectField = forwardRef(function SelectField({ name, label, hint, error, required, optional, className, options, placeholder, ...props }, ref) {
  const ids = useFieldIds(name);
  return (
    <FieldShell {...{ label, hint, error, required, optional, ids, className }}>
      <div className="relative">
        <select
          ref={ref}
          id={ids.id}
          name={name}
          className="field-input appearance-none pr-10"
          aria-invalid={error ? 'true' : undefined}
          aria-required={required || undefined}
          aria-describedby={describedBy(ids, hint, error)}
          {...props}
        >
          {placeholder && <option value="">{placeholder}</option>}
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <svg className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-muted" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      </div>
    </FieldShell>
  );
});

export const CheckboxField = forwardRef(function CheckboxField({ name, label, error, className, ...props }, ref) {
  const ids = useFieldIds(name);
  return (
    <div className={className}>
      <div className="flex items-start gap-3">
        <input
          ref={ref}
          id={ids.id}
          name={name}
          type="checkbox"
          className="mt-0.5 size-4 shrink-0 accent-burgundy"
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={error ? ids.errorId : undefined}
          {...props}
        />
        <label htmlFor={ids.id} className="text-sm leading-snug text-charcoal">
          {label}
        </label>
      </div>
      {error && (
        <p id={ids.errorId} className="field-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
});

/** Segmented radio group rendered as a fieldset. */
export const RadioGroupField = forwardRef(function RadioGroupField({ name, legend, options, error, className, ...props }, ref) {
  const ids = useFieldIds(name);
  return (
    <fieldset className={className} aria-describedby={error ? ids.errorId : undefined}>
      <legend className="field-label">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <label
            key={o.value}
            className={cn(
              'relative flex min-h-11 cursor-pointer items-center border border-line bg-surface px-4 text-sm transition-colors',
              'has-[:checked]:border-burgundy has-[:checked]:bg-burgundy has-[:checked]:text-ivory',
              'has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-antique',
            )}
          >
            <input ref={ref} type="radio" name={name} value={o.value} className="sr-only" {...props} />
            {o.label}
          </label>
        ))}
      </div>
      {error && (
        <p id={ids.errorId} className="field-error" role="alert">
          {error}
        </p>
      )}
    </fieldset>
  );
});
