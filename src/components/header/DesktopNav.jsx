import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import Lottie from 'lottie-react';
import clsx from 'clsx';
import { ShoppingCart, User, ChevronDown, ChevronRight } from 'lucide-react';
import Container from '../layout/Container';

import logoAnim from "../../Materiel/Lottie Files/Logo.json";

const servicesLinks = [
  { label: 'Digital Marketing', to: '/services#digital-marketing' },
  { label: 'SEO & ASO', to: '/services#seo' },
  { label: 'Content & Creative', to: '/services#content' },
  { label: 'Automation & AI', to: '/services#automation' },
  { label: 'Performance Media', to: '/services#performance' },
  { label: 'Analytics & CRO', to: '/services#analytics' },
];

function NavPill({ active, children, className }) {
  // Gradient ring wrapper -> 1px gradient border effect
  return active ? (
    <span className="inline-flex rounded-pill p-[1px] bg-gradient-to-r from-brand-600 via-brand-500 to-fuchsia-500">
      <span
        className={clsx(
          'inline-flex items-center gap-2 rounded-pill px-4 py-2 bg-surface-900/80 border border-border shadow-inner',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/60',
          className
        )}
      >
        {children}
      </span>
    </span>
  ) : (
    <span
      className={clsx(
        'inline-flex items-center gap-2 rounded-pill px-4 py-2 bg-surface-900/50 border border-border shadow-inner hover:border-brand-500/60 hover:shadow-soft transition',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/60',
        className
      )}
    >
      {children}
    </span>
  );
}

export default function DesktopNav() {
  const location = useLocation();
  const [servicesOpen, setServicesOpen] = useState(false);
  const menuRef = useRef(null);
  const buttonRef = useRef(null);
  const reduceMotion = useReducedMotion();

  const isServicesActive = location.pathname.startsWith('/services');

  const closeMenu = useCallback(() => setServicesOpen(false), []);

  // Close on outside click
  useEffect(() => {
    function onPointerDown(e) {
      if (!servicesOpen) return;
      const menuEl = menuRef.current;
      const btnEl = buttonRef.current;
      if (menuEl && !menuEl.contains(e.target) && btnEl && !btnEl.contains(e.target)) {
        closeMenu();
      }
    }
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [servicesOpen, closeMenu]);

  // Keyboard: close on Esc
  useEffect(() => {
    function onKey(e) {
      if (e.key === 'Escape') closeMenu();
    }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [closeMenu]);

  const navLinkClass = ({ isActive }) =>
    clsx(
      'group relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/60',
      isActive && 'text-transparent bg-clip-text bg-gradient-to-r from-brand-600 via-brand-500 to-fuchsia-500'
    );

  return (
    <motion.header
      initial={reduceMotion ? false : { y: -12, opacity: 0 }}
      animate={reduceMotion ? { opacity: 1 } : { y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="sticky top-0 z-50 border-b border-border bg-base-900/60 backdrop-blur-md"
      role="banner"
    >
      <Container as="nav" aria-label="Primary" className="flex items-center justify-between h-[68px]">
        {/* Left: Logo */}
        <Link to="/" className="flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/60 rounded-pill">
          <Lottie
            animationData={logoAnim}
            loop
            autoplay={!reduceMotion}
            className="h-8 w-8"
            aria-label="Company logo animation"
          />
          <span className="sr-only">Home</span>
        </Link>

        {/* Center: Nav pills */}
        <div className="hidden lg:flex items-center gap-2">
          <NavLink to="/" className={navLinkClass} end>
            {({ isActive }) => (
              <NavPill active={isActive}>
                <span className="text-sm text-text-primary">Home</span>
              </NavPill>
            )}
          </NavLink>

          <NavLink to="/about" className={navLinkClass}>
            {({ isActive }) => (
              <NavPill active={isActive}>
                <span className="text-sm text-text-primary">About</span>
              </NavPill>
            )}
          </NavLink>

          {/* Services with dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              ref={buttonRef}
              type="button"
              className={clsx(
                'group focus-visible:outline-none',
                'rounded-pill'
              )}
              aria-haspopup="menu"
              aria-expanded={servicesOpen}
              onClick={() => setServicesOpen((v) => !v)}
              onKeyDown={(e) => {
                if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setServicesOpen(true);
                  // Focus first item on open
                  setTimeout(() => {
                    const first = menuRef.current?.querySelector('[role="menuitem"]');
                    first?.focus();
                  }, 0);
                }
              }}
            >
              <NavPill active={isServicesActive || servicesOpen} className="group">
                <span className="text-sm text-text-primary">Services</span>
                <ChevronDown
                  className={clsx(
                    'h-4 w-4 transition-transform',
                    servicesOpen && 'rotate-180'
                  )}
                  aria-hidden="true"
                />
              </NavPill>
            </button>

            <AnimatePresence>
              {servicesOpen && (
                <motion.div
                  ref={menuRef}
                  role="menu"
                  initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
                  animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                  exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 20, mass: 0.8 }}
                  className="absolute left-0 mt-2 w-64 rounded-2xl border border-border bg-surface-900/95 shadow-soft backdrop-blur-md p-2"
                >
                  {servicesLinks.map((item, i) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      role="menuitem"
                      tabIndex={0}
                      className={clsx(
                        'flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-sm text-text-primary',
                        'hover:bg-surface-800/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/60'
                      )}
                      onClick={closeMenu}
                      onKeyDown={(e) => {
                        if (e.key === 'Escape') {
                          e.preventDefault();
                          buttonRef.current?.focus();
                          closeMenu();
                        }
                        if (e.key === 'ArrowDown') {
                          e.preventDefault();
                          const el = e.currentTarget.nextElementSibling || menuRef.current?.firstElementChild;
                          el?.focus();
                        }
                        if (e.key === 'ArrowUp') {
                          e.preventDefault();
                          const el = e.currentTarget.previousElementSibling || menuRef.current?.lastElementChild;
                          el?.focus();
                        }
                      }}
                    >
                      <span>{item.label}</span>
                      <ChevronRight className="h-4 w-4 text-text-muted" aria-hidden="true" />
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <NavLink to="/whitelabel" className={navLinkClass}>
            {({ isActive }) => (
              <NavPill active={isActive}>
                <span className="text-sm text-text-primary">White Label</span>
              </NavPill>
            )}
          </NavLink>

          <NavLink to="/contact" className={navLinkClass}>
            {({ isActive }) => (
              <NavPill active={isActive}>
                <span className="text-sm text-text-primary">Contact</span>
              </NavPill>
            )}
          </NavLink>
        </div>

        {/* Right: Sign in, cart, avatar */}
        <div className="hidden lg:flex items-center gap-2">
          <Link
            to="/contact"
            className={clsx(
              'rounded-pill px-5 py-2 text-sm text-white',
              'bg-gradient-to-r from-brand-600 via-brand-500 to-fuchsia-500 shadow-soft',
              'hover:opacity-95 active:scale-[0.99] transition',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/60'
            )}
          >
            Sign In
          </Link>

          <button
            type="button"
            aria-label="Shopping cart"
            className={clsx(
              'inline-flex items-center justify-center h-10 w-10 rounded-full',
              'bg-surface-900/70 border border-border hover:border-brand-500/60 shadow-inner',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/60'
            )}
          >
            <ShoppingCart className="h-5 w-5 text-text-primary" />
          </button>

          <button
            type="button"
            aria-label="Account"
            className={clsx(
              'inline-flex items-center justify-center h-10 w-10 rounded-full overflow-hidden',
              'bg-surface-900/70 border border-border hover:border-brand-500/60 shadow-inner',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/60'
            )}
          >
            <User className="h-5 w-5 text-text-primary" />
          </button>
        </div>
      </Container>
    </motion.header>
  );
}