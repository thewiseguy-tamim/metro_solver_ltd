// src/pages/Services.jsx
import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';

import Container from '../components/layout/Container';
import DesktopSection from '../components/layout/DesktopSection';
import MobileSection from '../components/layout/MobileSection';

import SegmentedControl from '../components/controls/SegmentedControl';
import Button from '../components/controls/Button';

import ServiceCard from '../components/cards/ServiceCard';
import QuestionCard from '../components/cards/QuestionCard';

import servicesData from '../data/services';
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion';

function toTitle(str = '') {
  return String(str)
    .replace(/[-_]/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

export default function Services() {
  const prefersReducedMotion = usePrefersReducedMotion();

  // Derive categories from data
  const categories = useMemo(() => {
    const set = new Set(servicesData.map((s) => s.category).filter(Boolean));
    return ['all', ...Array.from(set)];
  }, []);

  const options = useMemo(
    () => categories.map((c) => ({ id: c, label: c === 'all' ? 'All Services' : toTitle(c) })),
    [categories]
  );

  const [segment, setSegment] = useState(options[0]?.id || 'all');

  const filtered = useMemo(() => {
    if (segment === 'all') return servicesData;
    return servicesData.filter((s) => s.category === segment);
  }, [segment]);

  return (
    <>
      {/* Hero: Desktop */}
      <DesktopSection>
        <section aria-labelledby="services-hero-title" className="mt-6 lg:mt-10">
          <Container>
            <motion.div
              className={clsx(
                'relative overflow-hidden rounded-2xl border border-border bg-surface-900/70 shadow-inner',
                'px-12 py-16'
              )}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              animate={prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-gradient-to-r from-brand-600/25 via-brand-500/20 to-fuchsia-500/25 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-28 -left-28 h-80 w-80 rounded-full bg-gradient-to-r from-fuchsia-500/20 via-brand-500/20 to-brand-600/25 blur-3xl"
              />
              <div className="max-w-3xl">
                <h1
                  id="services-hero-title"
                  className="text-4xl font-semibold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-brand-600 via-brand-500 to-fuchsia-500"
                >
                  Services built for performance
                </h1>
                <p className="mt-3 text-lg text-text-muted">
                  Full-stack growth from acquisition to retention—engineered to scale with your brand.
                </p>
              </div>
            </motion.div>
          </Container>
        </section>
      </DesktopSection>

      {/* Hero: Mobile */}
      <MobileSection>
        <section aria-labelledby="services-hero-title-mobile" className="mt-4">
          <Container>
            <motion.div
              className="relative overflow-hidden rounded-2xl border border-border bg-surface-900/70 shadow-inner px-6 py-10"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              animate={prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-16 -right-10 h-56 w-56 rounded-full bg-gradient-to-r from-brand-600/25 via-brand-500/20 to-fuchsia-500/25 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-16 -left-10 h-56 w-56 rounded-full bg-gradient-to-r from-fuchsia-500/20 via-brand-500/20 to-brand-600/25 blur-3xl"
              />
              <h1
                id="services-hero-title-mobile"
                className="text-3xl font-semibold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-brand-600 via-brand-500 to-fuchsia-500"
              >
                Services built for performance
              </h1>
              <p className="mt-2 text-base text-text-muted">
                Full-stack growth from acquisition to retention—engineered to scale with your brand.
              </p>
            </motion.div>
          </Container>
        </section>
      </MobileSection>

      {/* Filters */}
      <section className="mt-10">
        <Container>
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-xl sm:text-2xl font-semibold tracking-tight">Explore our capabilities</h2>
              <p className="mt-1 text-sm text-text-muted">
                Choose a category or browse everything below.
              </p>
            </div>
            <DesktopSection>
              {options.length > 1 && (
                <SegmentedControl options={options} value={segment} onChange={setSegment} />
              )}
            </DesktopSection>
          </div>

          <MobileSection>
            {options.length > 1 && (
              <div className="mt-4">
                <SegmentedControl options={options} value={segment} onChange={setSegment} />
              </div>
            )}
          </MobileSection>
        </Container>
      </section>

      {/* Services grid */}
      <section id="services-grid" className="mt-8 lg:mt-10">
        <Container>
          {/* Desktop grid */}
          <DesktopSection>
            <div className="grid grid-cols-3 gap-6">
              {filtered.map((svc) => (
                <ServiceCard
                  key={svc.title}
                  icon={svc.icon}
                  title={svc.title}
                  description={svc.description}
                  href={svc.href}
                />
              ))}
            </div>
          </DesktopSection>

          {/* Mobile stacked */}
          <MobileSection>
            <div className="grid grid-cols-1 gap-4">
              {filtered.map((svc) => (
                <ServiceCard
                  key={svc.title}
                  icon={svc.icon}
                  title={svc.title}
                  description={svc.description}
                  href={svc.href}
                />
              ))}
            </div>

            <div className="mt-6">
              <Button variant="primary" size="lg" fullWidth href="/contact" asChild>
                <a aria-label="Start a project">Start a project</a>
              </Button>
            </div>
          </MobileSection>

          {/* Desktop CTA under grid */}
          <DesktopSection>
            <div className="mt-8 flex items-center justify-center">
              <Button variant="primary" size="lg" asChild>
                <a href="/contact" aria-label="Start a project">Start a project</a>
              </Button>
            </div>
          </DesktopSection>
        </Container>
      </section>

      {/* Still have questions */}
      <section className="mt-16 lg:mt-20">
        <Container>
          <QuestionCard />
        </Container>
      </section>
    </>
  );
}