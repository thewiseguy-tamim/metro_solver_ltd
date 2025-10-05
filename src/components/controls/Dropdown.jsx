// src/components/controls/Dropdown.jsx
import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, X } from 'lucide-react';
import clsx from 'clsx';

import MenuItem from './MenuItem';
import Input from './Input';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion';
import useMediaQuery from '../../hooks/useMediaQuery';

/**
 * Dropdown (Combobox/Listbox)
 * Props:
 * - label: string (button label)
 * - options: Array<{ value: string, label: string, flag?: string, code?: string }>
 * - value: the selected option object or {value,label,flag}
 * - onChange: (option) => void
 * - searchable?: boolean
 */
export default function Dropdown({
  label = 'Select an option',
  options = [],
  value,
  onChange,
  searchable = false,
  className,
  buttonClassName,
}) {
  const listboxId = useId();
  const prefersReducedMotion = usePrefersReducedMotion();
  const isDesktop = useMediaQuery('(min-width: 1024px)');

  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [query, setQuery] = useState('');
  const buttonRef = useRef(null);
  const listRef = useRef(null);
  const searchRef = useRef(null);

  const selectedIndex = useMemo(() => {
    const v = value?.value ?? value?.code ?? value;
    return options.findIndex((o) => (o.value ?? o.code) === v);
  }, [options, value]);

  const filtered = useMemo(() => {
    if (!searchable || !query.trim()) return options;
    const q = query.toLowerCase();
    return options.filter((o) => {
      const text = `${o.label ?? ''} ${o.value ?? ''} ${o.code ?? ''}`.toLowerCase();
      return text.includes(q);
    });
  }, [options, query, searchable]);

  // Close on outside click
  useEffect(() => {
    if (!open) return;
    const onDocClick = (e) => {
      if (
        buttonRef.current &&
        !buttonRef.current.contains(e.target) &&
        listRef.current &&
        !listRef.current.contains(e.target)
      ) {
        setOpen(false);
      }
    };
    const onEsc = (e) => e.key === 'Escape' && setOpen(false);

    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onEsc);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onEsc);
    };
  }, [open]);

  // Manage focus when opening
  useEffect(() => {
    if (!open) return;
    if (!isDesktop) {
      // Mobile sheet: focus search or list
      setTimeout(() => {
        if (searchable && searchRef.current) {
          searchRef.current?.focus();
        } else {
          listRef.current?.focus();
        }
      }, 0);
      return;
    }
    // Desktop popover: focus search or first selected
    setTimeout(() => {
      if (searchable && searchRef.current) {
        searchRef.current?.focus();
      } else {
        const targetIndex = selectedIndex >= 0 ? selectedIndex : 0;
        setActiveIndex(Math.min(targetIndex, filtered.length - 1));
        const el = listRef.current?.querySelector(
          `[data-index="${Math.min(targetIndex, filtered.length - 1)}"]`
        );
        el?.scrollIntoView({ block: 'nearest' });
      }
    }, 0);
  }, [open, searchable, isDesktop, selectedIndex, filtered.length]);

  const openMenu = () => {
    setOpen(true);
    setActiveIndex(selectedIndex >= 0 ? selectedIndex : 0);
  };
  const closeMenu = () => {
    setOpen(false);
    setQuery('');
  };

  const handleTriggerKeyDown = (e) => {
    if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openMenu();
    }
  };

  const handleListKeyDown = (e) => {
    if (['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(e.key)) {
      e.preventDefault();
      if (filtered.length === 0) return;
      const last = filtered.length - 1;
      let idx = activeIndex < 0 ? 0 : activeIndex;
      if (e.key === 'ArrowDown') idx = Math.min(last, idx + 1);
      if (e.key === 'ArrowUp') idx = Math.max(0, idx - 1);
      if (e.key === 'Home') idx = 0;
      if (e.key === 'End') idx = last;
      setActiveIndex(idx);
      const el = listRef.current?.querySelector(`[data-index="${idx}"]`);
      el?.scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (activeIndex >= 0 && filtered[activeIndex]) {
        onChange?.(filtered[activeIndex]);
        closeMenu();
        buttonRef.current?.focus();
      }
    } else if (e.key === 'Escape') {
      e.preventDefault();
      closeMenu();
      buttonRef.current?.focus();
    }
  };

  const selected = selectedIndex >= 0 ? options[selectedIndex] : null;

  // Trigger button UI
  const Trigger = (
    <button
      ref={buttonRef}
      type="button"
      aria-haspopup="listbox"
      aria-expanded={open ? 'true' : 'false'}
      aria-controls={listboxId}
      onClick={() => (open ? closeMenu() : openMenu())}
      onKeyDown={handleTriggerKeyDown}
      className={clsx(
        'w-full rounded-pill px-4 py-2 text-left',
        'bg-surface-900/70 border border-border text-text-primary',
        'shadow-inner focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/60',
        'flex items-center justify-between gap-3',
        buttonClassName
      )}
    >
      <span className="flex items-center gap-2">
        {selected?.flag ? (
          <span aria-hidden="true" className="text-base">
            {selected.flag}
          </span>
        ) : null}
        <span className="truncate">
          {selected?.label || label}
        </span>
      </span>
      <ChevronDown className={clsx('h-4 w-4 transition-transform', open ? 'rotate-180' : 'rotate-0')} aria-hidden="true" />
    </button>
  );

  // Desktop popover panel
  const Popover = (
    <motion.div
      role="dialog"
      aria-modal="false"
      className="absolute left-0 right-0 z-50 mt-2"
      initial={prefersReducedMotion ? false : { opacity: 0, y: -6 }}
      animate={prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
      exit={prefersReducedMotion ? {} : { opacity: 0, y: -6 }}
      transition={{ duration: 0.18, ease: 'easeOut' }}
    >
      <div className="rounded-2xl border border-border bg-surface-900/90 backdrop-blur-md shadow-soft p-2">
        {searchable && (
          <div className="px-1 pb-1">
            <Input
              ref={searchRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search…"
              aria-label="Search options"
              inputClassName="py-2"
            />
          </div>
        )}
        <div
          ref={listRef}
          id={listboxId}
          role="listbox"
          tabIndex={-1}
          aria-activedescendant={
            activeIndex >= 0 ? `${listboxId}-opt-${activeIndex}` : undefined
          }
          onKeyDown={handleListKeyDown}
          className="max-h-60 overflow-y-auto outline-none p-1"
        >
          {filtered.length === 0 ? (
            <div className="px-3 py-2 text-sm text-text-muted">No results</div>
          ) : (
            filtered.map((opt, i) => (
              <div
                key={`${opt.value ?? opt.code}-${i}`}
                data-index={i}
                onMouseEnter={() => setActiveIndex(i)}
              >
                <MenuItem
                  id={`${listboxId}-opt-${i}`}
                  label={opt.label}
                  flag={opt.flag}
                  active={i === activeIndex}
                  selected={
                    (opt.value ?? opt.code) === (selected?.value ?? selected?.code)
                  }
                  onClick={() => {
                    onChange?.(opt);
                    closeMenu();
                    buttonRef.current?.focus();
                  }}
                />
              </div>
            ))
          )}
        </div>
      </div>
    </motion.div>
  );

  // Mobile full-screen sheet
  const Sheet = (
    <div className="fixed inset-0 z-[60]">
      <motion.div
        className="absolute inset-0 bg-base-900/60 backdrop-blur-sm"
        initial={prefersReducedMotion ? false : { opacity: 0 }}
        animate={prefersReducedMotion ? {} : { opacity: 1 }}
        exit={prefersReducedMotion ? {} : { opacity: 0 }}
        onClick={closeMenu}
        aria-hidden="true"
      />
      <motion.div
        className="absolute inset-x-0 bottom-0 top-16 rounded-t-2xl border-t border-border bg-surface-900 shadow-soft flex flex-col"
        initial={prefersReducedMotion ? false : { y: '100%' }}
        animate={prefersReducedMotion ? {} : { y: 0 }}
        exit={prefersReducedMotion ? {} : { y: '100%' }}
        transition={{ type: 'spring', stiffness: 260, damping: 28 }}
      >
        <div className="flex items-center justify-between px-4 py-3 border-b border-border">
          <div className="text-sm font-semibold">{label}</div>
          <button
            type="button"
            onClick={closeMenu}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface-900/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/60"
            aria-label="Close"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {searchable && (
          <div className="px-4 py-3 border-b border-border">
            <Input
              ref={searchRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search…"
              aria-label="Search options"
              inputClassName="py-2"
            />
          </div>
        )}

        <div
          ref={listRef}
          id={listboxId}
          role="listbox"
          tabIndex={-1}
          aria-activedescendant={
            activeIndex >= 0 ? `${listboxId}-opt-${activeIndex}` : undefined
          }
          onKeyDown={handleListKeyDown}
          className="flex-1 overflow-y-auto outline-none p-2"
        >
          {filtered.length === 0 ? (
            <div className="px-3 py-2 text-sm text-text-muted">No results</div>
          ) : (
            filtered.map((opt, i) => (
              <div
                key={`${opt.value ?? opt.code}-${i}`}
                data-index={i}
                onMouseEnter={() => setActiveIndex(i)}
              >
                <MenuItem
                  id={`${listboxId}-opt-${i}`}
                  label={opt.label}
                  flag={opt.flag}
                  active={i === activeIndex}
                  selected={
                    (opt.value ?? opt.code) === (selected?.value ?? selected?.code)
                  }
                  onClick={() => {
                    onChange?.(opt);
                    closeMenu();
                    buttonRef.current?.focus();
                  }}
                />
              </div>
            ))
          )}
        </div>
      </motion.div>
    </div>
  );

  return (
    <div className={clsx('relative', className)}>
      {Trigger}
      {open &&
        (isDesktop ? (
          <Popover />
        ) : (
          <Sheet />
        ))}
    </div>
  );
}