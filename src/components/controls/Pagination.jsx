// src/components/controls/Pagination.jsx
import React, { useMemo } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import clsx from 'clsx';
import IconButton from './IconButton';

/**
 * Pagination
 * Props:
 * - page: number (1-based)
 * - totalPages: number
 * - onChange: (nextPage: number) => void
 */
export default function Pagination({ page = 1, totalPages = 1, onChange, className }) {
  const pages = useMemo(() => {
    const p = Math.max(1, Math.min(page, totalPages));
    const delta = 1;
    const range = [];
    const rangeWithDots = [];
    let l;

    for (let i = 1; i <= totalPages; i++) {
      if (i === 1 || i === totalPages || (i >= p - delta && i <= p + delta)) {
        range.push(i);
      }
    }

    for (let i of range) {
      if (l) {
        if (i - l === 2) {
          rangeWithDots.push(l + 1);
        } else if (i - l !== 1) {
          rangeWithDots.push('…');
        }
      }
      rangeWithDots.push(i);
      l = i;
    }
    return rangeWithDots;
  }, [page, totalPages]);

  const go = (n) => {
    const next = Math.max(1, Math.min(n, totalPages));
    if (next !== page) onChange?.(next);
  };

  return (
    <nav
      className={clsx('flex items-center justify-center gap-2', className)}
      aria-label="Pagination"
    >
      <IconButton
        aria-label="Previous page"
        variant="primary"
        size="sm"
        disabled={page <= 1}
        onClick={() => go(page - 1)}
      >
        <ChevronLeft className="h-4 w-4" aria-hidden="true" />
      </IconButton>

      <ul className="flex items-center gap-1.5">
        {pages.map((p, idx) =>
          p === '…' ? (
            <li key={`ellipsis-${idx}`} className="px-2 text-text-dim select-none">
              …
            </li>
          ) : (
            <li key={p}>
              <button
                type="button"
                onClick={() => go(p)}
                aria-current={p === page ? 'page' : undefined}
                className={clsx(
                  'min-w-[40px] px-3 py-2 rounded-pill text-sm transition-colors',
                  'border border-border bg-surface-900/70 shadow-inner',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/60',
                  p === page
                    ? 'text-white bg-gradient-to-r from-brand-600 via-brand-500 to-fuchsia-500 border-transparent'
                    : 'text-text-muted hover:text-text-primary hover:border-brand-500/50'
                )}
              >
                {p}
              </button>
            </li>
          )
        )}
      </ul>

      <IconButton
        aria-label="Next page"
        variant="primary"
        size="sm"
        disabled={page >= totalPages}
        onClick={() => go(page + 1)}
      >
        <ChevronRight className="h-4 w-4" aria-hidden="true" />
      </IconButton>
    </nav>
  );
}