// src/components/controls/MenuItem.jsx
import React from 'react';
import { Check } from 'lucide-react';
import clsx from 'clsx';

/**
 * MenuItem
 * For Dropdown list options.
 * Props:
 * - id: string (DOM id for aria-activedescendant)
 * - label: string
 * - flag?: string (emoji or small icon)
 * - active?: boolean (highlighted via keyboard)
 * - selected?: boolean
 * - onClick?: () => void
 * - onMouseEnter?: () => void
 */
export default function MenuItem({
  id,
  label,
  flag,
  active = false,
  selected = false,
  onClick,
  onMouseEnter,
  className,
  ...props
}) {
  return (
    <div
      id={id}
      role="option"
      aria-selected={selected ? 'true' : 'false'}
      tabIndex={-1}
      onMouseEnter={onMouseEnter}
      onClick={onClick}
      className={clsx(
        'flex items-center justify-between gap-3 px-3 py-2 rounded-xl cursor-default',
        'text-sm border border-transparent',
        active
          ? 'bg-surface-900/70 border-border'
          : 'hover:bg-surface-900/50',
        className
      )}
      {...props}
    >
      <div className="flex items-center gap-2">
        {flag ? (
          <span className="text-base" aria-hidden="true">
            {flag}
          </span>
        ) : null}
        <span className="text-text-primary">{label}</span>
      </div>
      {selected ? (
        <Check className="h-4 w-4 text-brand-500" aria-hidden="true" />
      ) : (
        <span className="h-4 w-4" aria-hidden="true" />
      )}
    </div>
  );
}