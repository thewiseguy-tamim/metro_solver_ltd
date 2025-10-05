// src/components/controls/Button.jsx
import React, { forwardRef, isValidElement } from 'react';
import clsx from 'clsx';

/**
 * Button
 * Props:
 * - variant: 'primary' | 'secondary' | 'ghost' | 'icon'
 * - size: 'sm' | 'md' | 'lg'
 * - asChild?: boolean (clone and style the child element, e.g., Link)
 * - fullWidth?: boolean
 * - disabled?: boolean
 * - type?: 'button' | 'submit' | 'reset'
 * - onClick?: () => void
 */
const Button = forwardRef(function Button(
  {
    variant = 'primary',
    size = 'md',
    asChild = false,
    fullWidth = false,
    className,
    disabled,
    type = 'button',
    children,
    ...props
  },
  ref
) {
  const base =
    'inline-flex items-center justify-center rounded-pill font-medium transition-all duration-200 ' +
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/60 ' +
    'disabled:opacity-60 disabled:cursor-not-allowed select-none gap-2';

  const variants = {
    primary:
      'text-white bg-gradient-to-r from-brand-600 via-brand-500 to-fuchsia-500 shadow-soft ' +
      'hover:opacity-95 active:scale-[0.99]',
    secondary:
      'text-text-primary bg-surface-900/80 border border-brand-500/40 shadow-inner ' +
      'hover:border-brand-400/60 active:scale-[0.99]',
    ghost:
      'bg-transparent text-brand-400 hover:text-brand-300 hover:bg-surface-900/40 ' +
      'active:scale-[0.99]',
    icon:
      'text-white bg-gradient-to-r from-brand-600 via-brand-500 to-fuchsia-500 shadow-soft ' +
      'rounded-full p-0 hover:opacity-95 active:scale-[0.99]',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-sm',
    lg: 'px-5 py-2.5 text-base',
  };

  const iconSizes = {
    sm: 'h-8 w-8',
    md: 'h-10 w-10',
    lg: 'h-11 w-11',
  };

  const composed = clsx(
    base,
    variant === 'icon' ? iconSizes[size] : sizes[size],
    variants[variant],
    fullWidth && 'w-full',
    className
  );

  if (asChild && isValidElement(children)) {
    return React.cloneElement(children, {
      ref,
      className: clsx(composed, children.props.className),
      'data-variant': variant,
      'data-size': size,
      disabled,
      ...props,
    });
  }

  return (
    <button ref={ref} type={type} className={composed} disabled={disabled} {...props}>
      {children}
    </button>
  );
});

export default Button;