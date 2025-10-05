// src/components/cards/QuestionCard.jsx
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Lottie from 'lottie-react';
import { Link } from 'react-router-dom';
import { Linkedin, Facebook, Instagram, Twitter, Youtube, Music2 } from 'lucide-react';
import clsx from 'clsx';

import Button from '../controls/Button';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion';

/**
 * QuestionCard (Still Have Questions?)
 * Static content block with logo, heading, subtext, CTA, and social icons.
 */
export default function QuestionCard({ className }) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [logoData, setLogoData] = useState(null);

  useEffect(() => {
    if (!prefersReducedMotion) {
      import('../../Materiel/Lottie Files/Logo.json')
        .then((mod) => setLogoData(mod.default || mod))
        .catch(() => {});
    }
  }, [prefersReducedMotion]);

  const socials = [
    { icon: Linkedin, label: 'LinkedIn', href: '#linkedin' },
    { icon: Facebook, label: 'Facebook', href: '#facebook' },
    { icon: Instagram, label: 'Instagram', href: '#instagram' },
    { icon: Twitter, label: 'X (Twitter)', href: '#x' },
    { icon: Youtube, label: 'YouTube', href: '#youtube' },
    { icon: Music2, label: 'TikTok', href: '#tiktok' },
  ];

  return (
    <motion.section
      aria-labelledby="still-have-questions"
      className={clsx('group relative', className)}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
      whileInView={prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
    >
      {/* Gradient frame */}
      <div className="rounded-2xl bg-gradient-to-r from-brand-600/30 via-brand-500/30 to-fuchsia-500/30 p-[1px]">
        <div className="relative overflow-hidden rounded-2xl border border-border bg-surface-900/80 shadow-inner px-6 py-8 sm:px-8 sm:py-10">
          {/* Soft background glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-gradient-to-r from-brand-600/20 via-brand-500/15 to-fuchsia-500/20 blur-3xl"
          />

          <div className="flex flex-col items-center text-center gap-5">
            {/* Logo */}
            <div className="relative">
              <div className="absolute -inset-2 rounded-xl bg-gradient-to-r from-brand-600/25 via-brand-500/20 to-fuchsia-500/25 blur-lg" aria-hidden="true" />
              <div className="relative h-14 w-14 rounded-xl border border-border bg-surface-900/80 grid place-items-center shadow-inner">
                {logoData && !prefersReducedMotion ? (
                  <Lottie animationData={logoData} autoplay loop aria-hidden="true" className="h-10 w-10" />
                ) : (
                  <div className="h-8 w-8 rounded-lg bg-gradient-to-r from-brand-600 via-brand-500 to-fuchsia-500" aria-hidden="true" />
                )}
              </div>
            </div>

            {/* Heading */}
            <h2 id="still-have-questions" className="text-2xl sm:text-3xl font-semibold tracking-tight">
              Still have questions?
            </h2>
            <p className="max-w-xl text-text-muted">
              We’re here to help. Reach out to our team or connect with us on social—let’s build something great.
            </p>

            {/* CTA */}
            <div className="mt-1">
              <Link to="/contact">
                <Button variant="primary" size="lg" aria-label="Contact us">
                  Contact Us
                </Button>
              </Link>
            </div>

            {/* Socials */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-4">
              {socials.map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    className="group/social relative"
                  >
                    <span
                      className={clsx(
                        'absolute -inset-1 rounded-full bg-gradient-to-r from-brand-600 via-brand-500 to-fuchsia-500',
                        'opacity-0 group-hover/social:opacity-100 transition-opacity duration-200 blur'
                      )}
                      aria-hidden="true"
                    />
                    <span
                      className={clsx(
                        'relative inline-flex h-11 w-11 items-center justify-center rounded-full',
                        'bg-surface-900/80 border border-border text-text-muted shadow-inner',
                        'transition-transform duration-200 group-hover/social:scale-105',
                        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/60'
                      )}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}