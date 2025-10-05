// src/components/cards/BlogCard.jsx
import React from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';
import { CalendarDays } from 'lucide-react';

import Tag from '../controls/Tag';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion';

/**
 * BlogCard
 * Props:
 * - image: string (src)
 * - title: string
 * - excerpt: string
 * - metrics: [{ label: string, value: string }]
 * - date: string (e.g., "Mar 11, 2025")
 *
 * Notes:
 * - Hover/Focus: gradient border lift, subtle translate
 * - Accessible structure with <article>, <h3>, alt text, and readable content
 */
export default function BlogCard({
  image,
  title,
  excerpt,
  metrics = [],
  date,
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
      {/* Gradient border wrapper */}
      <div className="relative rounded-2xl bg-gradient-to-r from-brand-600/25 via-brand-500/25 to-fuchsia-500/25 p-[1px] transition-colors duration-200 group-hover:from-brand-600/50 group-hover:via-brand-500/45 group-hover:to-fuchsia-500/50">
        <div className="rounded-2xl h-full w-full bg-surface-900/80 border border-border shadow-inner overflow-hidden">
          {/* Image */}
          <div className="relative">
            <div className="w-full pt-[56%]" />
            <img
              src={image}
              alt={title ? `${title} - cover image` : 'Post image'}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
            {/* Subtle top gradient for legibility */}
            <div className="absolute inset-0 bg-gradient-to-b from-base-900/10 via-transparent to-base-900/0 pointer-events-none" />
          </div>

          {/* Content */}
          <motion.div
            className="p-6"
            whileHover={prefersReducedMotion ? {} : { y: -2 }}
            transition={{ type: 'spring', stiffness: 220, damping: 20, mass: 0.6 }}
          >
            {/* Date tag */}
            {date && (
              <div className="mb-3">
                <Tag icon={<CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />}>
                  {date}
                </Tag>
              </div>
            )}

            {/* Title */}
            <h3 className="text-lg font-semibold leading-snug">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-600 via-brand-500 to-fuchsia-500 group-hover:opacity-95">
                {title}
              </span>
            </h3>

            {/* Excerpt */}
            {excerpt && (
              <p className="mt-2 text-sm text-text-muted leading-relaxed">
                {excerpt}
              </p>
            )}

            {/* Metrics chips */}
            {metrics?.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2.5">
                {metrics.slice(0, 3).map((m, idx) => (
                  <div
                    key={`${m.label}-${idx}`}
                    className={clsx(
                      'inline-flex items-center gap-2 rounded-pill px-3 py-1.5',
                      'border border-border bg-surface-900/70 shadow-inner',
                      'text-sm text-text-primary'
                    )}
                  >
                    <span className="inline-block h-1.5 w-1.5 rounded-full bg-gradient-to-r from-brand-600 to-fuchsia-500" aria-hidden="true" />
                    <span className="font-medium">{m.value}</span>
                    <span className="text-text-dim">• {m.label}</span>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </motion.article>
  );
}