// src/pages/Contact.jsx
import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail } from 'lucide-react';
import clsx from 'clsx';

import Container from '../components/layout/Container';
import DesktopSection from '../components/layout/DesktopSection';
import MobileSection from '../components/layout/MobileSection';

import Button from '../components/controls/Button';
import Input from '../components/controls/Input';
import Dropdown from '../components/controls/Dropdown';
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion';

function isValidEmail(email = '') {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(email).trim());
}

export default function Contact() {
  const prefersReducedMotion = usePrefersReducedMotion();

  // Form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [budget, setBudget] = useState(null);
  const [message, setMessage] = useState('');
  const [agree, setAgree] = useState(true);

  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [error, setError] = useState('');

  const budgets = useMemo(
    () => [
      { value: 'under-5k', label: 'Under $5k / mo' },
      { value: '5k-10k', label: '$5k–$10k / mo' },
      { value: '10k-50k', label: '$10k–$50k / mo' },
      { value: '50k-plus', label: '$50k+ / mo' },
    ],
    []
  );

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!name.trim()) {
      setError('Please enter your name.');
      setStatus('error');
      return;
    }
    if (!isValidEmail(email)) {
      setError('Please provide a valid email address.');
      setStatus('error');
      return;
    }
    if (!budget) {
      setError('Please select an estimated monthly budget.');
      setStatus('error');
      return;
    }
    if (!message.trim()) {
      setError('Please tell us a bit about your goals.');
      setStatus('error');
      return;
    }

    setStatus('loading');
    // simulate async
    setTimeout(() => {
      setStatus('success');
    }, 900);
  };

  const busy = status === 'loading';
  const success = status === 'success';

  return (
    <>
      {/* Hero: Desktop */}
      <DesktopSection>
        <section aria-labelledby="contact-hero-title" className="mt-6 lg:mt-10">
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
                  id="contact-hero-title"
                  className="text-4xl font-semibold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-brand-600 via-brand-500 to-fuchsia-500"
                >
                  Let’s talk growth
                </h1>
                <p className="mt-3 text-lg text-text-muted">
                  Tell us about your goals. We typically respond within one business day.
                </p>
              </div>
            </motion.div>
          </Container>
        </section>
      </DesktopSection>

      {/* Hero: Mobile */}
      <MobileSection>
        <section aria-labelledby="contact-hero-title-mobile" className="mt-4">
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
                id="contact-hero-title-mobile"
                className="text-3xl font-semibold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-brand-600 via-brand-500 to-fuchsia-500"
              >
                Let’s talk growth
              </h1>
              <p className="mt-2 text-base text-text-muted">
                Tell us about your goals. We typically respond within one business day.
              </p>
            </motion.div>
          </Container>
        </section>
      </MobileSection>

      {/* Contact form + details */}
      <section aria-labelledby="contact-form-title" className="mt-12 lg:mt-16">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Form */}
            <div className="lg:col-span-2">
              <form
                onSubmit={onSubmit}
                aria-describedby="contact-form-desc"
                className="rounded-2xl border border-border bg-surface-900/60 shadow-inner p-6 sm:p-8"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 id="contact-form-title" className="text-xl sm:text-2xl font-semibold tracking-tight">
                      Project inquiry
                    </h2>
                    <p id="contact-form-desc" className="mt-1 text-sm text-text-muted">
                      Share a few details and we’ll get back to you shortly.
                    </p>
                  </div>
                  {success && (
                    <span className="rounded-pill px-3 py-1.5 text-xs border border-brand-500/50 bg-surface-900/70 text-brand-400">
                      Received
                    </span>
                  )}
                </div>

                {/* Fields */}
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    label="Full name"
                    placeholder="Alex Doe"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    error={status === 'error' && !name.trim() ? 'Please enter your name.' : false}
                    disabled={busy || success}
                  />
                  <Input
                    label="Email"
                    placeholder="you@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    error={status === 'error' && !isValidEmail(email) ? 'Please provide a valid email address.' : false}
                    disabled={busy || success}
                    type="email"
                  />
                  <Input
                    label="Company"
                    placeholder="Company Inc."
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    disabled={busy || success}
                    className="sm:col-span-1"
                  />

                  <div className="sm:col-span-1">
                    <label className="mb-1.5 block text-sm font-medium text-text-primary">
                      Project budget
                    </label>
                    <Dropdown
                      label="Select budget"
                      options={budgets}
                      value={budget}
                      onChange={setBudget}
                      searchable={false}
                      buttonClassName={clsx(
                        status === 'error' && !budget && 'border-accent-pink ring-2 ring-accent-pink/60 focus-visible:ring-accent-pink/60'
                      )}
                    />
                    {status === 'error' && !budget && (
                      <p className="mt-1.5 text-xs text-accent-pink">Please select an estimated monthly budget.</p>
                    )}
                  </div>

                  {/* Message (textarea) */}
                  <div className="sm:col-span-2">
                    <label className="mb-1.5 block text-sm font-medium text-text-primary" htmlFor="message">
                      How can we help?
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      placeholder="Tell us about your brand, goals, timelines, and what success looks like."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      disabled={busy || success}
                      aria-invalid={status === 'error' && !message.trim() ? 'true' : 'false'}
                      className={clsx(
                        'w-full rounded-2xl px-4 py-3 min-h-[140px]',
                        'bg-surface-900/70 border border-border text-text-primary placeholder:text-text-dim',
                        'shadow-inner focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/60',
                        status === 'error' && !message.trim() && 'border-accent-pink ring-2 ring-accent-pink/60 focus-visible:ring-accent-pink/60',
                        (busy || success) && 'opacity-70 cursor-not-allowed'
                      )}
                    />
                  </div>

                  {/* Consent */}
                  <div className="sm:col-span-2">
                    <label className="inline-flex items-start gap-3">
                      <input
                        type="checkbox"
                        checked={agree}
                        onChange={(e) => setAgree(e.target.checked)}
                        disabled={busy || success}
                        className="mt-0.5 h-4 w-4 rounded border-border bg-surface-900/70 text-brand-500 focus:ring-brand-500/60"
                      />
                      <span className="text-sm text-text-muted">
                        I agree to receive occasional updates and understand I can unsubscribe at any time.
                      </span>
                    </label>
                  </div>
                </div>

                {/* Submit + status */}
                <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    disabled={busy || success}
                    className="sm:w-auto w-full"
                  >
                    {busy ? 'Sending…' : success ? 'Message Sent' : 'Send Message'}
                  </Button>

                  <div role="status" aria-live="polite" className="text-sm text-text-muted">
                    {status === 'error' && error ? <span className="text-accent-pink">{error}</span> : null}
                    {success ? 'Thanks! We’ll be in touch shortly.' : null}
                  </div>
                </div>
              </form>
            </div>

            {/* Contact info panel */}
            <aside className="lg:col-span-1">
              <div className="rounded-2xl border border-border bg-surface-900/60 shadow-inner p-6 sm:p-8">
                <h3 className="text-base font-semibold">Or reach us directly</h3>
                <p className="mt-1 text-sm text-text-muted">
                  Monday–Friday, 9am–6pm.
                </p>

                <div className="mt-4 grid grid-cols-1 gap-3">
                  <a
                    href="tel:+15551234567"
                    className="inline-flex items-center gap-3 rounded-pill px-4 py-2 border border-border bg-surface-900/70 hover:border-brand-500/50 hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/60"
                  >
                    <Phone className="h-4 w-4 text-brand-500" aria-hidden="true" />
                    +1 (555) 123-4567
                  </a>
                  <a
                    href="mailto:hello@example.com"
                    className="inline-flex items-center gap-3 rounded-pill px-4 py-2 border border-border bg-surface-900/70 hover:border-brand-500/50 hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/60"
                  >
                    <Mail className="h-4 w-4 text-brand-500" aria-hidden="true" />
                    hello@example.com
                  </a>
                </div>

                <div className="mt-6 rounded-xl border border-border bg-surface-900/50 p-4 text-sm text-text-muted">
                  We’re headquartered in San Francisco, working with teams worldwide across time zones.
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </section>
    </>
  );
}