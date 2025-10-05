// src/components/controls/IconButton.jsx
import React, { forwardRef } from 'react';
import clsx from 'clsx';

/**
 * IconButton
 * Circular icon-only button, accessible via aria-label.
 * Props:
 * - variant: 'primary' | 'secondary' | 'ghost'
 * - size: 'sm' | 'md' | 'lg'
 * - aria-label: string (required for icon-only buttons)
 */
const IconButton = forwardRef(function IconButton(
  {
    variant = 'primary',
    size = 'md',
    className,
    children,
    disabled,
    ...props
  },
  ref
) {
  const base =
    'inline-flex items-center justify-center rounded-full transition-all duration-200 ' +
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/60 ' +
    'disabled:opacity-60 disabled:cursor-not-allowed select-none';

  const sizes = {
    sm: 'h-8 w-8',
    md: 'h-10 w-10',
    lg: 'h-11 w-11',
  };

  const variants = {
    primary:
      'text-white bg-gradient-to-r from-brand-600 via-brand-500 to-fuchsia-500 shadow-soft ' +
      'hover:opacity-95 active:scale-[0.99]',
    secondary:
      'text-text-primary bg-surface-900/80 border border-border shadow-inner ' +
      'hover:border-brand-500/50 active:scale-[0.99]',
    ghost:
      'text-brand-400 hover:text-brand-300 bg-transparent hover:bg-surface-900/40 ' +
      'active:scale-[0.99]',
  };

  return (
    <button
      ref={ref}
      type="button"
      className={clsx(base, sizes[size], variants[variant], className)}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
});

export default IconButton;