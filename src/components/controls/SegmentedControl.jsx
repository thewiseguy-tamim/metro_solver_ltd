// src/components/controls/SegmentedControl.jsx
import React, { useId, useMemo, useRef } from 'react';
import { LayoutGroup, motion } from 'framer-motion';
import clsx from 'clsx';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion';

/**
 * SegmentedControl
 * Props:
 * - options: [{ id: string, label: string }]
 * - value: string (selected id)
 * - onChange: (id) => void
 */
export default function SegmentedControl({ options = [], value, onChange, className }) {
  const groupId = useId();
  const prefersReducedMotion = usePrefersReducedMotion();
  const buttonsRef = useRef([]);

  const selectedIndex = useMemo(
    () => Math.max(0, options.findIndex((o) => o.id === value)),
    [options, value]
  );

  const handleKeyDown = (e) => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return;
    e.preventDefault();

    let nextIndex = selectedIndex;
    if (e.key === 'ArrowRight') nextIndex = (selectedIndex + 1) % options.length;
    if (e.key === 'ArrowLeft') nextIndex = (selectedIndex - 1 + options.length) % options.length;
    if (e.key === 'Home') nextIndex = 0;
    if (e.key === 'End') nextIndex = options.length - 1;

    const next = options[nextIndex];
    if (next) {
      onChange?.(next.id);
      buttonsRef.current[nextIndex]?.focus();
    }
  };

  return (
    <div
      role="radiogroup"
      aria-labelledby={`${groupId}-label`}
      className={clsx(
        'inline-flex items-center gap-1 rounded-pill p-1',
        'border border-border bg-surface-900/60 shadow-inner',
        className
      )}
      onKeyDown={handleKeyDown}
    >
      <span id={`${groupId}-label`} className="sr-only">
        Segmented options
      </span>
      <LayoutGroup id={`${groupId}-layout`}>
        {options.map((opt, idx) => {
          const isSelected = opt.id === value;
          return (
            <button
              key={opt.id}
              ref={(el) => (buttonsRef.current[idx] = el)}
              type="button"
              role="radio"
              aria-checked={isSelected ? 'true' : 'false'}
              onClick={() => onChange?.(opt.id)}
              className={clsx(
                'relative isolate rounded-pill px-4 py-2 text-sm',
                'transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/60',
                isSelected ? 'text-white' : 'text-text-muted hover:text-text-primary'
              )}
            >
              {/* Animated gradient background for selected tab */}
              {isSelected && (
                <motion.span
                  layoutId="segmented-bg"
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { type: 'spring', stiffness: 400, damping: 30 }
                  }
                  className="absolute inset-0 -z-10 rounded-pill bg-gradient-to-r from-brand-600 via-brand-500 to-fuchsia-500 shadow-soft"
                />
              )}
              {opt.label}
            </button>
          );
        })}
      </LayoutGroup>
    </div>
  );
}