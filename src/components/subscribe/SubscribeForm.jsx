// src/components/subscribe/SubscribeForm.jsx
import React, { useEffect, useId, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';
import { Sparkles, Loader2, CheckCircle2 } from 'lucide-react';

import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion';
import Button from '../controls/Button';

function isValidEmail(email = '') {
  // Simple pragmatic validation for demo purposes
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(email).trim());
}

export default function SubscribeForm({ disabled = false, className }) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // 'idle' | 'typing' | 'loading' | 'error' | 'success' | 'disabled'
  const [message, setMessage] = useState('');
  const inputId = useId();
  const liveId = `${inputId}-live`;
  const formRef = useRef(null);

  useEffect(() => {
    if (disabled) {
      setStatus('disabled');
    }
  }, [disabled]);

  // Real-time validation feedback
  useEffect(() => {
    if (!email) {
      setStatus(disabled ? 'disabled' : 'idle');
      setMessage('');
      return;
    }
    if (isValidEmail(email)) {
      // Only set typing if not loading/success/disabled
      if (!['loading', 'success', 'disabled'].includes(status)) {
        setStatus('typing');
        setMessage('');
      }
    } else {
      if (!['loading', 'success', 'disabled'].includes(status)) {
        setStatus('error');
        setMessage('Please enter a valid email address.');
      }
    }
  }, [email, disabled]); // eslint-disable-line react-hooks/exhaustive-deps

  const onSubmit = async (e) => {
    e.preventDefault();
    if (status === 'disabled') return;

    if (!isValidEmail(email)) {
      setStatus('error');
      setMessage('Please enter a valid email address.');
      return;
    }

    setStatus('loading');
    setMessage('Subscribing…');

    // Simulate async request
    setTimeout(() => {
      setStatus('success');
      setMessage('Success! You are subscribed.');
      // Optionally keep the email in place to showcase "filled valid" state
      // Or clear it:
      // setEmail('');
    }, 1000);
  };

  const busy = status === 'loading';
  const success = status === 'success';
  const invalid = status === 'error';
  const isDisabled = status === 'disabled' || busy || success;

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      aria-busy={busy ? 'true' : 'false'}
      noValidate
      className={clsx('relative', className)}
    >
      <div className="relative">
        <label htmlFor={inputId} className="sr-only">
          Email address
        </label>

        {/* Input field */}
        <input
          id={inputId}
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="you@company.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={isDisabled}
          aria-invalid={invalid ? 'true' : 'false'}
          aria-describedby={liveId}
          className={clsx(
            'w-full rounded-pill px-4 py-3 pr-32',
            'bg-surface-900/70 border border-border text-text-primary placeholder:text-text-dim',
            'shadow-inner focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/60',
            invalid && 'border-accent-pink ring-2 ring-accent-pink/60 focus-visible:ring-accent-pink/60',
            success && 'border-brand-500/60',
            isDisabled && 'opacity-70 cursor-not-allowed'
          )}
        />

        {/* Subscribe button docked to the right inside the input */}
        <motion.div
          className="absolute right-1 top-1/2 -translate-y-1/2"
          whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
        >
          <Button
            type="submit"
            variant="primary"
            size="md"
            disabled={isDisabled || !isValidEmail(email)}
            className={clsx(
              'rounded-pill px-4 py-2',
              'shadow-soft',
              'flex items-center gap-2',
              'min-w-[112px] justify-center'
            )}
            aria-live="off"
          >
            {busy ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                Subscribing…
              </>
            ) : success ? (
              <>
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                Subscribed
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                Subscribe
              </>
            )}
          </Button>
        </motion.div>
      </div>

      {/* Visually hidden live region for errors/success messages */}
      <div id={liveId} aria-live="polite" aria-atomic="true" className="sr-only">
        {message}
      </div>

      {/* Optional subtle helper row showing states (kept minimal to adhere to Figma: mostly visual via rings).
          If you want visible helper text, uncomment below:
      <p className={clsx(
        'mt-2 text-sm',
        invalid ? 'text-accent-pink' : success ? 'text-brand-500' : 'text-text-muted hidden'
      )}>
        {message}
      </p>
      */}
    </form>
  );
}