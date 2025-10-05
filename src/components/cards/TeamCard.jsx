// src/components/cards/TeamCard.jsx
import React from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';
import { Check } from 'lucide-react';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion';

/**
 * TeamCard
 * Props:
 * - image: string (src)
 * - name: string
 * - role: string
 * - verified?: boolean (shows check badge)
 * - selected?: boolean (gradient pill variant)
 */
export default function TeamCard({
  image,
  name,
  role,
  verified = false,
  selected = false,
  className,
}) {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <motion.article
      className={clsx('group relative', className)}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
      whileInView={prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
    >
      {/* Gradient border wrapper for subtle sheen */}
      <div
        className={clsx(
          'relative rounded-2xl p-[1px] bg-gradient-to-r transition-colors duration-200',
          selected
            ? 'from-brand-600/60 via-brand-500/60 to-fuchsia-500/60'
            : 'from-brand-600/25 via-brand-500/25 to-fuchsia-500/25 group-hover:from-brand-600/45 group-hover:via-brand-500/40 group-hover:to-fuchsia-500/45'
        )}
      >
        <div className="relative rounded-2xl overflow-hidden border border-border bg-surface-900/80 shadow-inner">
          {/* Image with fixed ratio */}
          <div className="relative w-full pt-[120%]">
            <img
              src={image}
              alt={name ? `${name} — ${role}` : 'Team member photo'}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
            {/* Bottom gradient for legibility */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-base-900/80 via-base-900/20 to-transparent" />
          </div>

          {/* Name/Role pill */}
          <div className="absolute bottom-3 left-3">
            <div
              className={clsx(
                'rounded-pill px-4 py-2 border shadow-inner backdrop-blur-sm',
                selected
                  ? 'border-transparent text-white bg-gradient-to-r from-brand-600 via-brand-500 to-fuchsia-500'
                  : 'border-border text-text-primary bg-surface-900/80'
              )}
            >
              <div className="flex items-center gap-2">
                <span className="font-semibold leading-none">{name}</span>
                <span className="text-text-dim text-xs leading-none">• {role}</span>
              </div>
            </div>
          </div>

          {/* Verified badge */}
          {verified && (
            <div className="absolute bottom-3 right-3">
              <div className="relative">
                <div
                  className="absolute -inset-1 rounded-full bg-gradient-to-r from-brand-600 via-brand-500 to-fuchsia-500 blur-md opacity-60"
                  aria-hidden="true"
                />
                <span
                  className={clsx(
                    'relative inline-flex h-9 w-9 items-center justify-center rounded-full',
                    'border border-border bg-surface-900/80 text-brand-500 shadow-inner'
                  )}
                  aria-label="Verified member"
                >
                  <Check className="h-5 w-5" aria-hidden="true" />
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.article>
  );
}