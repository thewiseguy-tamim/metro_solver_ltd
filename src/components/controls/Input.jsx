// src/components/controls/Input.jsx
import React, { forwardRef, useId } from 'react';
import clsx from 'clsx';

/**
 * Input (filled/pill variant)
 * Props:
 * - label?: string
 * - placeholder?: string
 * - value: string
 * - onChange: (e) => void
 * - error?: string | boolean
 * - success?: boolean
 * - disabled?: boolean
 * - type?: string
 * - name?: string
 * - helperText?: string
 */
const Input = forwardRef(function Input(
  {
    label,
    placeholder,
    value,
    onChange,
    error = false,
    success = false,
    disabled = false,
    type = 'text',
    name,
    helperText,
    className,
    inputClassName,
    ...props
  },
  ref
) {
  const id = useId();
  const describedById = `${id}-desc`;
  const hasErrorText = typeof error === 'string' && error.length > 0;
  const isError = Boolean(error);
  const isSuccess = Boolean(success) && !isError;

  return (
    <div className={clsx('w-full', className)}>
      {label && (
        <label
          htmlFor={id}
          className="mb-1.5 block text-sm font-medium text-text-primary"
        >
          {label}
        </label>
      )}

      <input
        id={id}
        ref={ref}
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        disabled={disabled}
        aria-invalid={isError ? 'true' : 'false'}
        aria-describedby={helperText || hasErrorText ? describedById : undefined}
        className={clsx(
          'w-full rounded-pill px-4 py-3',
          'bg-surface-900/70 border border-border text-text-primary placeholder:text-text-dim',
          'shadow-inner focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/60',
          isError && 'border-accent-pink ring-2 ring-accent-pink/60 focus-visible:ring-accent-pink/60',
          isSuccess && 'border-brand-500/60',
          disabled && 'opacity-70 cursor-not-allowed',
          inputClassName
        )}
        {...props}
      />

      {(helperText || hasErrorText) && (
        <p
          id={describedById}
          className={clsx(
            'mt-1.5 text-xs',
            isError ? 'text-accent-pink' : 'text-text-muted'
          )}
        >
          {hasErrorText ? error : helperText}
        </p>
      )}
    </div>
  );
});

export default Input;