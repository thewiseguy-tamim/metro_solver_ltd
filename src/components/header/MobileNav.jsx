import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import Lottie from 'lottie-react';
import clsx from 'clsx';
import { Menu, X, User, ShoppingCart, ChevronDown } from 'lucide-react';


import logoAnim from "../../Materiel/Lottie Files/Logo.json";
import Container from '../layout/Container';

const servicesLinks = [
  { label: 'Digital Marketing', to: '/services#digital-marketing' },
  { label: 'SEO & ASO', to: '/services#seo' },
  { label: 'Content & Creative', to: '/services#content' },
  { label: 'Automation & AI', to: '/services#automation' },
];

const currencyOptions = [
  { code: 'USD', label: 'USD — US Dollar', flag: '🇺🇸' },
  { code: 'GBP', label: 'GBP — British Pound', flag: '🇬🇧' },
  { code: 'EUR', label: 'EUR — Euro', flag: '🇪🇺' },
  { code: 'CAD', label: 'CAD — Canadian Dollar', flag: '🇨🇦' },
  { code: 'AUD', label: 'AUD — Australian Dollar', flag: '🇦🇺' },
  { code: 'NZD', label: 'NZD — New Zealand Dollar', flag: '🇳🇿' },
  { code: 'SGD', label: 'SGD — Singapore Dollar', flag: '🇸🇬' },
  { code: 'BDT', label: 'BDT — Bangladeshi Taka', flag: '🇧🇩' },
  { code: 'INR', label: 'INR — Indian Rupee', flag: '🇮🇳' },
];

export default function MobileNav() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [currency, setCurrency] = useState('USD');
  const reduceMotion = useReducedMotion();
  const initialFocusRef = useRef(null);

  // Body scroll lock when drawer is open
  useEffect(() => {
    if (open) document.body.classList.add('overflow-hidden');
    else document.body.classList.remove('overflow-hidden');
    return () => document.body.classList.remove('overflow-hidden');
  }, [open]);

  useEffect(() => {
    if (open) {
      const t = setTimeout(() => initialFocusRef.current?.focus(), 50);
      return () => clearTimeout(t);
    }
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-base-900/60 backdrop-blur-md">
      <Container as="nav" aria-label="Primary mobile" className="flex items-center justify-between h-[60px]">
        {/* Left: Logo */}
        <Link to="/" className="flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/60 rounded-pill">
          <Lottie
            animationData={logoAnim}
            loop
            autoplay={!reduceMotion}
            className="h-7 w-7"
            aria-label="Company logo animation"
          />
          <span className="sr-only">Home</span>
        </Link>

        {/* Right: Sign in, avatar, hamburger */}
        <div className="flex items-center gap-2">
          <Link
            to="/contact"
            className={clsx(
              'rounded-pill px-4 py-1.5 text-xs text-white',
              'bg-gradient-to-r from-brand-600 via-brand-500 to-fuchsia-500 shadow-soft',
              'hover:opacity-95 active:scale-[0.99] transition',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/60'
            )}
          >
            Sign In
          </Link>

          <button
            type="button"
            aria-label="Account"
            className={clsx(
              'inline-flex items-center justify-center h-9 w-9 rounded-full',
              'bg-surface-900/70 border border-border shadow-inner',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/60'
            )}
          >
            <User className="h-5 w-5 text-text-primary" />
          </button>

          <button
            type="button"
            aria-label="Open menu"
            onClick={() => setOpen(true)}
            className={clsx(
              'inline-flex items-center justify-center h-9 w-9 rounded-full',
              'bg-surface-900/70 border border-border shadow-inner',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/60'
            )}
          >
            <Menu className="h-5 w-5 text-text-primary" />
          </button>
        </div>
      </Container>

      {/* Drawer */}
      <AnimatePresence>
        {open && (
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Mobile menu"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ type: 'spring', stiffness: 260, damping: 22, mass: 0.9 }}
            className="fixed inset-0 z-50 bg-base-900/95 backdrop-blur-lg"
            onKeyDown={(e) => {
              if (e.key === 'Escape') setOpen(false);
            }}
          >
            <div className="flex items-center justify-between px-4 sm:px-6 h-[56px] border-b border-border">
              <span className="text-sm text-text-muted">Menu</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Cart"
                  className="h-9 w-9 rounded-full border border-border bg-surface-900/70 shadow-inner flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/60"
                >
                  <ShoppingCart className="h-5 w-5 text-text-primary" />
                </button>
                <button
                  type="button"
                  aria-label="Close menu"
                  onClick={() => setOpen(false)}
                  className="h-9 w-9 rounded-full border border-border bg-surface-900/70 shadow-inner flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/60"
                >
                  <X className="h-5 w-5 text-text-primary" />
                </button>
              </div>
            </div>

            <div className="px-4 sm:px-6 py-6 space-y-6">
              {/* Nav list */}
              <nav className="space-y-2" aria-label="Mobile pages">
                <NavLink
                  to="/"
                  ref={initialFocusRef}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    clsx(
                      'block rounded-xl px-4 py-3 border border-border bg-surface-900/80 text-text-primary text-base',
                      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/60',
                      isActive && 'bg-surface-800/80'
                    )
                  }
                  end
                >
                  Home
                </NavLink>
                <NavLink
                  to="/about"
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    clsx(
                      'block rounded-xl px-4 py-3 border border-border bg-surface-900/80 text-text-primary text-base',
                      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/60',
                      isActive && 'bg-surface-800/80'
                    )
                  }
                >
                  About
                </NavLink>

                {/* Services accordion */}
                <div className="rounded-xl border border-border bg-surface-900/80">
                  <button
                    type="button"
                    aria-expanded={servicesOpen}
                    aria-controls="mobile-services"
                    onClick={() => setServicesOpen((v) => !v)}
                    className="w-full flex items-center justify-between px-4 py-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/60 rounded-xl"
                  >
                    <span className="text-base text-text-primary">Services</span>
                    <ChevronDown
                      className={clsx('h-5 w-5 text-text-muted transition-transform', servicesOpen && 'rotate-180')}
                      aria-hidden="true"
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {servicesOpen && (
                      <motion.div
                        id="mobile-services"
                        initial={reduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                        animate={reduceMotion ? { opacity: 1 } : { opacity: 1, height: 'auto' }}
                        exit={reduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                        className="px-2 pb-2"
                      >
                        <div className="flex flex-col gap-2">
                          {servicesLinks.map((item) => (
                            <NavLink
                              key={item.to}
                              to={item.to}
                              onClick={() => setOpen(false)}
                              className={({ isActive }) =>
                                clsx(
                                  'block rounded-lg px-3 py-2 bg-surface-800/60 border border-border text-sm text-text-primary',
                                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/60',
                                  isActive && 'bg-surface-800'
                                )
                              }
                            >
                              {item.label}
                            </NavLink>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <NavLink
                  to="/whitelabel"
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    clsx(
                      'block rounded-xl px-4 py-3 border border-border bg-surface-900/80 text-text-primary text-base',
                      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/60',
                      isActive && 'bg-surface-800/80'
                    )
                  }
                >
                  White Label
                </NavLink>
                <NavLink
                  to="/contact"
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    clsx(
                      'block rounded-xl px-4 py-3 border border-border bg-surface-900/80 text-text-primary text-base',
                      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/60',
                      isActive && 'bg-surface-800/80'
                    )
                  }
                >
                  Contact
                </NavLink>
              </nav>

              {/* Segmented control (inline simple version for the drawer) */}
              <div>
                <div className="text-xs text-text-muted mb-2">Browse</div>
                <div className="grid grid-cols-3 gap-2">
                  {['Success Stories', 'Case Studies', 'Blog & News'].map((label) => (
                    <button
                      key={label}
                      type="button"
                      className="px-3 py-2 rounded-pill text-xs border border-border bg-surface-900/70 text-text-primary shadow-inner hover:border-brand-500/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/60"
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Currency dropdown (mobile sheet simplified) */}
              <div>
                <label htmlFor="currency" className="block text-xs text-text-muted mb-2">
                  Currency
                </label>
                <div className="relative">
                  <select
                    id="currency"
                    value={currency}
                    onChange={(e) => setCurrency(e.target.value)}
                    className={clsx(
                      'w-full rounded-pill border border-border bg-surface-900/80 pl-4 pr-10 py-2 text-sm text-text-primary',
                      'focus:border-brand-500/60 focus:ring-brand-500/40'
                    )}
                  >
                    {currencyOptions.map((opt) => (
                      <option key={opt.code} value={opt.code}>
                        {opt.flag} {opt.label}
                      </option>
                    ))}
                  </select>
                  <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-text-muted">
                    <ChevronDown className="h-4 w-4" />
                  </span>
                </div>
              </div>

              {/* CTA row */}
              <div className="flex gap-3">
                <Link
                  to="/contact"
                  onClick={() => setOpen(false)}
                  className={clsx(
                    'flex-1 text-center rounded-pill px-5 py-2 text-sm text-white',
                    'bg-gradient-to-r from-brand-600 via-brand-500 to-fuchsia-500 shadow-soft',
                    'hover:opacity-95 active:scale-[0.99] transition',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/60'
                  )}
                >
                  Get Started
                </Link>
                <Link
                  to="/services"
                  onClick={() => setOpen(false)}
                  className={clsx(
                    'flex-1 text-center rounded-pill px-5 py-2 text-sm text-text-primary',
                    'border border-border bg-surface-900/70 shadow-inner',
                    'hover:border-brand-500/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/60'
                  )}
                >
                  Explore Services
                </Link>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </header>
  );
}