// src/components/controls/Tag.jsx
import React from 'react';
import clsx from 'clsx';

/**
 * Tag
 * Compact pill label with optional leading icon.
 * Props:
 * - icon?: ReactNode
 * - children: ReactNode
 */
export default function Tag({ icon, children, className }) {
  return (
    <span
      className={clsx(
        'inline-flex items-center gap-2 rounded-pill px-3 py-1.5',
        'border border-border bg-surface-900/70 shadow-inner',
        'text-xs text-text-primary',
        className
      )}
    >
      {icon ? <span className="text-text-muted" aria-hidden="true">{icon}</span> : null}
      <span className="leading-none">{children}</span>
    </span>
  );
}