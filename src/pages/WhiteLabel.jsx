// src/pages/WhiteLabel.jsx
import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';
import { ShieldCheck, Zap, Layers, Users } from 'lucide-react';

import Container from '../components/layout/Container';
import DesktopSection from '../components/layout/DesktopSection';
import MobileSection from '../components/layout/MobileSection';

import Button from '../components/controls/Button';
import ServiceCard from '../components/cards/ServiceCard';
import QuestionCard from '../components/cards/QuestionCard';

import servicesData from '../data/services';
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion';

export default function WhiteLabel() {
  const prefersReducedMotion = usePrefersReducedMotion();

  const whiteLabelModules = useMemo(() => {
    const wl = servicesData.filter(
      (s) => /white\s*label/i.test(s.title) || s.category === 'white-label'
    );
    return wl.length ? wl : servicesData.slice(0, 3);
  }, []);

  return (
    <>
      {/* Hero: Desktop */}
      <DesktopSection>
        <section aria-labelledby="whitelabel-hero-title" className="mt-6 lg:mt-10">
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
                  id="whitelabel-hero-title"
                  className="text-4xl font-semibold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-brand-600 via-brand-500 to-fuchsia-500"
                >
                  White Label Growth Services
                </h1>
                <p className="mt-3 text-lg text-text-muted">
                  Scale your agency offering with our fully managed, behind‑the‑scenes performance team. Your brand, our operators.
                </p>

                <div className="mt-8 flex items-center gap-3">
                  <Button asChild variant="primary" size="lg">
                    <a href="/contact" aria-label="Talk to sales">Talk to Sales</a>
                  </Button>
                  <Button asChild variant="secondary" size="lg">
                    <a href="#modules" aria-label="View modules">View Modules</a>
                  </Button>
                </div>
              </div>
            </motion.div>
          </Container>
        </section>
      </DesktopSection>

      {/* Hero: Mobile */}
      <MobileSection>
        <section aria-labelledby="whitelabel-hero-title-mobile" className="mt-4">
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
                id="whitelabel-hero-title-mobile"
                className="text-3xl font-semibold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-brand-600 via-brand-500 to-fuchsia-500"
              >
                White Label Growth Services
              </h1>
              <p className="mt-2 text-base text-text-muted">
                Scale your agency offering with our fully managed, behind‑the‑scenes performance team.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-3">
                <Button asChild variant="primary" size="lg" fullWidth>
                  <a href="/contact" aria-label="Talk to sales">Talk to Sales</a>
                </Button>
                <Button asChild variant="secondary" size="lg" fullWidth>
                  <a href="#modules" aria-label="View modules">View Modules</a>
                </Button>
              </div>
            </motion.div>
          </Container>
        </section>
      </MobileSection>

      {/* Benefits */}
      <section aria-labelledby="wl-benefits-title" className="mt-12 lg:mt-16">
        <Container>
          <h2 id="wl-benefits-title" className="text-2xl font-semibold tracking-tight">
            Why white label with us
          </h2>

          {/* Desktop grid */}
          <DesktopSection>
            <div className="mt-6 grid grid-cols-4 gap-6">
              <Benefit icon={ShieldCheck} title="Confidential & Secure" desc="We operate under strict NDAs with client-safe workflows." />
              <Benefit icon={Zap} title="Fast Time-to-Value" desc="Plug into our ready-made playbooks and launch in days." />
              <Benefit icon={Layers} title="Modular Services" desc="Pick only what you need: media, creative, CRO, analytics." />
              <Benefit icon={Users} title="Seamless Handoffs" desc="Your team stays front-and-center—we power the engine." />
            </div>
          </DesktopSection>

          {/* Mobile stacked */}
          <MobileSection>
            <div className="mt-4 grid grid-cols-1 gap-4">
              <Benefit icon={ShieldCheck} title="Confidential & Secure" desc="We operate under strict NDAs with client-safe workflows." />
              <Benefit icon={Zap} title="Fast Time-to-Value" desc="Plug into our ready-made playbooks and launch in days." />
              <Benefit icon={Layers} title="Modular Services" desc="Pick only what you need: media, creative, CRO, analytics." />
              <Benefit icon={Users} title="Seamless Handoffs" desc="Your team stays front-and-center—we power the engine." />
            </div>
          </MobileSection>
        </Container>
      </section>

      {/* Modules */}
      <section id="modules" aria-labelledby="wl-modules-title" className="mt-12 lg:mt-16">
        <Container>
          <div className="flex items-end justify-between gap-6">
            <div>
              <h2 id="wl-modules-title" className="text-2xl font-semibold tracking-tight">
                Recommended modules
              </h2>
              <p className="mt-1 text-sm text-text-muted">
                Resell our services with your brand on top. We deliver, you own the client relationship.
              </p>
            </div>
            <DesktopSection>
              <Button asChild variant="primary" size="md">
                <a href="/contact">Start a partnership</a>
              </Button>
            </DesktopSection>
          </div>

          {/* Desktop grid */}
          <DesktopSection>
            <div className="mt-8 grid grid-cols-3 gap-6">
              {whiteLabelModules.map((svc) => (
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
            <div className="mt-6 grid grid-cols-1 gap-4">
              {whiteLabelModules.map((svc) => (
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
              <Button asChild variant="primary" size="lg" fullWidth>
                <a href="/contact">Start a partnership</a>
              </Button>
            </div>
          </MobileSection>
        </Container>
      </section>

      {/* How it works */}
      <section aria-labelledby="wl-process-title" className="mt-12 lg:mt-16">
        <Container>
          <h2 id="wl-process-title" className="text-2xl font-semibold tracking-tight">
            How it works
          </h2>

          {/* Desktop vs Mobile list */}
          <DesktopSection>
            <ol className="mt-6 grid grid-cols-4 gap-6">
              {steps.map((s, i) => (
                <Step key={s.title} index={i + 1} title={s.title} desc={s.desc} />
              ))}
            </ol>
          </DesktopSection>
          <MobileSection>
            <ol className="mt-4 grid grid-cols-1 gap-4">
              {steps.map((s, i) => (
                <Step key={s.title} index={i + 1} title={s.title} desc={s.desc} />
              ))}
            </ol>
          </MobileSection>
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

function Benefit({ icon: Icon, title, desc }) {
  return (
    <div className="rounded-2xl border border-border bg-surface-900/60 shadow-inner p-5">
      <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface-900/70 shadow-inner">
        <span className="relative inline-flex h-6 w-6 items-center justify-center">
          <span className="absolute inset-0 rounded-full bg-gradient-to-r from-brand-600/25 via-brand-500/25 to-fuchsia-500/25 blur-sm" aria-hidden="true" />
          <Icon className="relative h-5 w-5 text-brand-500" aria-hidden="true" />
        </span>
      </div>
      <h3 className="mt-3 text-base font-semibold">{title}</h3>
      <p className="mt-1 text-sm text-text-muted">{desc}</p>
    </div>
  );
}

const steps = [
  {
    title: 'Scoping',
    desc: 'We align on outcomes, scope, and SLAs under your brand and NDA.',
  },
  {
    title: 'Setup',
    desc: 'We connect analytics, ad accounts, and workflows to our playbooks.',
  },
  {
    title: 'Execution',
    desc: 'We run sprints across media, creative, CRO, and reporting.',
  },
  {
    title: 'Scale',
    desc: 'We optimize toward targets, handoff learnings, and expand modules.',
  },
];

function Step({ index, title, desc }) {
  return (
    <li className="rounded-2xl border border-border bg-surface-900/60 shadow-inner p-5">
      <div className="flex items-center gap-3">
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-r from-brand-600 via-brand-500 to-fuchsia-500 text-white text-sm font-semibold shadow-soft">
          {index}
        </span>
        <h3 className="text-base font-semibold">{title}</h3>
      </div>
      <p className="mt-2 text-sm text-text-muted">{desc}</p>
    </li>
  );
}