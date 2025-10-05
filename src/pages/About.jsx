// src/pages/About.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import clsx from 'clsx';

import Container from '../components/layout/Container';
import DesktopSection from '../components/layout/DesktopSection';
import MobileSection from '../components/layout/MobileSection';

import Button from '../components/controls/Button';
import TeamCard from '../components/cards/TeamCard';

import teamData from '../data/team';
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion';

export default function About() {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <>
      {/* Hero (About) */}
      <DesktopSection>
        <section aria-labelledby="about-hero-title" className="mt-6 lg:mt-10">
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
              {/* Background glow */}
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
                  id="about-hero-title"
                className="text-4xl font-semibold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-brand-600 via-brand-500 to-fuchsia-500"
                >
                  About NovaGrowth Labs
                </h1>
                <p className="mt-3 text-lg text-text-muted">
                  We’re a performance-first growth team blending creative, data, and automation to help brands scale efficiently.
                </p>

                <div className="mt-8 flex items-center gap-3">
                  <Button asChild variant="primary" size="lg">
                    <Link to="/services" aria-label="Explore our services">Explore Services</Link>
                  </Button>
                  <Button asChild variant="secondary" size="lg">
                    <Link to="/contact" aria-label="Contact our team">Contact Us</Link>
                  </Button>
                </div>
              </div>
            </motion.div>
          </Container>
        </section>
      </DesktopSection>

      <MobileSection>
        <section aria-labelledby="about-hero-title-mobile" className="mt-4">
          <Container>
            <motion.div
              className="relative overflow-hidden rounded-2xl border border-border bg-surface-900/70 shadow-inner px-6 py-10"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              animate={prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
            >
              {/* Background glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-16 -right-10 h-56 w-56 rounded-full bg-gradient-to-r from-brand-600/25 via-brand-500/20 to-fuchsia-500/25 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-16 -left-10 h-56 w-56 rounded-full bg-gradient-to-r from-fuchsia-500/20 via-brand-500/20 to-brand-600/25 blur-3xl"
              />

              <h1
                id="about-hero-title-mobile"
                className="text-3xl font-semibold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-brand-600 via-brand-500 to-fuchsia-500"
              >
                About NovaGrowth Labs
              </h1>
              <p className="mt-2 text-base text-text-muted">
                We’re a performance-first growth team blending creative, data, and automation to help brands scale efficiently.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-3">
                <Button asChild variant="primary" size="lg" fullWidth>
                  <Link to="/services" aria-label="Explore our services">Explore Services</Link>
                </Button>
                <Button asChild variant="secondary" size="lg" fullWidth>
                  <Link to="/contact" aria-label="Contact our team">Contact Us</Link>
                </Button>
              </div>
            </motion.div>
          </Container>
        </section>
      </MobileSection>

      {/* Placeholder content block */}
      <section aria-labelledby="about-content-title" className="mt-12 lg:mt-16">
        <Container>
          <div className="rounded-2xl border border-border bg-surface-900/60 shadow-inner px-6 py-8 sm:px-8">
            <h2 id="about-content-title" className="text-2xl font-semibold tracking-tight">
              Who we are
            </h2>
            <p className="mt-2 text-text-muted max-w-3xl">
              We partner with ambitious teams to create compounding growth systems. Our approach combines
              performance marketing, creative production, CRO, and analytics—deploying what moves the needle and
              cutting what doesn’t.
            </p>

            <ul className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
              <li className="rounded-xl border border-border bg-surface-900/60 p-4 shadow-inner">
                <span className="block text-2xl font-semibold bg-clip-text text-transparent bg-gradient-to-r from-brand-600 via-brand-500 to-fuchsia-500">
                  50+
                </span>
                <span className="text-text-muted">brands scaled</span>
              </li>
              <li className="rounded-xl border border-border bg-surface-900/60 p-4 shadow-inner">
                <span className="block text-2xl font-semibold bg-clip-text text-transparent bg-gradient-to-r from-brand-600 via-brand-500 to-fuchsia-500">
                  39%
                </span>
                <span className="text-text-muted">avg lower CPA</span>
              </li>
              <li className="rounded-xl border border-border bg-surface-900/60 p-4 shadow-inner">
                <span className="block text-2xl font-semibold bg-clip-text text-transparent bg-gradient-to-r from-brand-600 via-brand-500 to-fuchsia-500">
                  $2M+
                </span>
                <span className="text-text-muted">incremental revenue</span>
              </li>
            </ul>
          </div>
        </Container>
      </section>

      {/* Team preview (placeholder reuse) */}
      <section aria-labelledby="about-team-title" className="mt-12 lg:mt-16">
        <Container>
          <div className="flex items-end justify-between">
            <h2 id="about-team-title" className="text-2xl font-semibold tracking-tight">
              The team behind the work
            </h2>
            <DesktopSection>
              <Button asChild variant="ghost" size="md">
                <Link to="/contact">Work with us →</Link>
              </Button>
            </DesktopSection>
          </div>

          <DesktopSection>
            <div className="mt-6 grid grid-cols-3 lg:grid-cols-6 gap-6">
              {teamData.slice(0, 6).map((m, idx) => (
                <TeamCard
                  key={`${m.name}-${idx}`}
                  image={m.image}
                  name={m.name}
                  role={m.role}
                  verified={m.verified}
                  selected={idx === 0}
                />
              ))}
            </div>
          </DesktopSection>

          <MobileSection>
            <div className="-mx-4 sm:mx-0 mt-6">
              <div className="px-4 sm:px-0 flex gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar">
                {teamData.slice(0, 6).map((m, idx) => (
                  <div key={`${m.name}-${idx}`} className="snap-start shrink-0 min-w-[70%]">
                    <TeamCard
                      image={m.image}
                      name={m.name}
                      role={m.role}
                      verified={m.verified}
                      selected={idx === 0}
                    />
                  </div>
                ))}
              </div>
              <div className="mt-6">
                <Button asChild variant="primary" size="lg" fullWidth>
                  <Link to="/contact">Work with us</Link>
                </Button>
              </div>
            </div>
          </MobileSection>
        </Container>
      </section>
    </>
  );
}