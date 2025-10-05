// src/components/cards/ServiceCard.jsx
import React from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';
import { ArrowRight, Megaphone } from 'lucide-react';

import Button from '../controls/Button';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion';

/**
 * ServiceCard
 * Props:
 * - icon: React component (from lucide-react). Defaults to Megaphone.
 * - title: string
 * - description: string
 * - href: string (link target)
 *
 * States:
 * - Hover: subtle lift, gradient background tint, border highlight
 * - Focus: clear ring
 */
export default function ServiceCard({
  icon: Icon = Megaphone,
  title,
  description,
  href = '#',
  className,
}) {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <motion.div
      className={clsx('group relative', className)}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
      whileInView={prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
    >
      {/* Gradient border + hover tint */}
      <div className="relative rounded-2xl bg-gradient-to-r from-brand-600/20 via-brand-500/20 to-fuchsia-500/20 p-[1px] transition-all duration-200 group-hover:from-brand-600/45 group-hover:via-brand-500/40 group-hover:to-fuchsia-500/45">
        <a
          href={href}
          aria-label={`Read more about ${title}`}
          className={clsx(
            'block rounded-2xl h-full w-full bg-surface-900/80 border border-border shadow-inner overflow-hidden',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/60'
          )}
        >
          <motion.div
            className="p-6"
            whileHover={prefersReducedMotion ? {} : { y: -2 }}
            transition={{ type: 'spring', stiffness: 220, damping: 20, mass: 0.6 }}
          >
            {/* Icon disc */}
            <div className="inline-flex items-center justify-center rounded-xl border border-border bg-surface-900/70 shadow-inner h-11 w-11">
              <span className="relative inline-flex h-6 w-6 items-center justify-center">
                <span className="absolute inset-0 rounded-full bg-gradient-to-r from-brand-600/25 via-brand-500/25 to-fuchsia-500/25 blur-sm" aria-hidden="true" />
                <Icon className="relative h-5 w-5 text-brand-500" aria-hidden="true" />
              </span>
            </div>

            {/* Title + description */}
            <h3 className="mt-4 text-lg font-semibold leading-snug">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-600 via-brand-500 to-fuchsia-500 group-hover:opacity-95">
                {title}
              </span>
            </h3>
            {description && (
              <p className="mt-2 text-sm text-text-muted leading-relaxed" id={`svc-desc-${slugify(title)}`}>
                {description}
              </p>
            )}

            {/* Read more */}
            <div className="mt-4">
              <Button
                variant="ghost"
                size="md"
                aria-describedby={description ? `svc-desc-${slugify(title)}` : undefined}
                className="group/readmore px-0 text-brand-500 hover:text-brand-400"
              >
                Read More
                <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-200 group-hover/readmore:translate-x-0.5" aria-hidden="true" />
              </Button>
            </div>
          </motion.div>

          {/* Hover gradient background wash */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-gradient-to-br from-brand-600/10 via-brand-500/8 to-fuchsia-500/10"
          />
        </a>
      </div>
    </motion.div>
  );
}

function slugify(str = '') {
  return String(str).toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, '');
}