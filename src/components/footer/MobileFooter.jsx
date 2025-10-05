// src/components/footer/MobileFooter.jsx
import React, { useEffect, useState } from 'react';
import Lottie from 'lottie-react';
import { ChevronDown, Linkedin, Facebook, Instagram, Twitter, Youtube, Music2, Phone, Mail } from 'lucide-react';
import clsx from 'clsx';
import { Link } from 'react-router-dom';

import Container from '../layout/Container';
import SubscribeForm from '../subscribe/SubscribeForm';
import Dropdown from '../controls/Dropdown';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion';

// Assets
import comp1 from "../../Materiel/Comp1_4.gif";
import frame3 from "../../Materiel/Frame3.gif";
import frame1229 from "../../Materiel/Frame1229.gif";
import frame from "../../Materiel/Frame.gif";
import frame1 from "../../Materiel/Frame_1.gif";

function Accordion({ title, children, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  const id = `acc-${title.toLowerCase().replace(/\s+/g, '-')}`;

  return (
    <div className="rounded-2xl border border-border bg-surface-900/60 shadow-inner">
      <button
        type="button"
        aria-controls={id}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className={clsx(
          'w-full flex items-center justify-between px-4 py-3',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/60 rounded-2xl'
        )}
      >
        <span className="text-sm font-semibold">{title}</span>
        <ChevronDown
          className={clsx('h-5 w-5 transition-transform duration-200', open ? 'rotate-180' : 'rotate-0')}
          aria-hidden="true"
        />
      </button>
      <div
        id={id}
        className={clsx('grid overflow-hidden transition-all duration-200', open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0')}
      >
        <div className="min-h-0 px-4 pb-3">{children}</div>
      </div>
    </div>
  );
}

export default function MobileFooter() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [logoData, setLogoData] = useState(null);

  const [currencyOptions, setCurrencyOptions] = useState([]);
  const [currency, setCurrency] = useState(null);

  useEffect(() => {
    if (!prefersReducedMotion) {
      import('../../Materiel/Lottie Files/Logo.json')
        .then((mod) => setLogoData(mod.default || mod))
        .catch(() => {});
    }
  }, [prefersReducedMotion]);

  useEffect(() => {
    import('../../data/currencies.js')
      .then((mod) => {
        const opts = (mod.default || mod).map((c) => ({
          value: c.code || c.value || c.id || c.label,
          label: c.label || `${c.flag || ''} ${c.code}`,
          flag: c.flag || '',
          code: c.code || c.value,
        }));
        setCurrencyOptions(opts);
        setCurrency(opts[0]);
      })
      .catch(() => {
        const fallback = [
          { value: 'USD', label: '🇺🇸 USD — US Dollar' },
          { value: 'EUR', label: '🇪🇺 EUR — Euro' },
          { value: 'GBP', label: '🇬🇧 GBP — British Pound' },
        ];
        setCurrencyOptions(fallback);
        setCurrency(fallback[0]);
      });
  }, []);

  const columns = [
    {
      title: 'Company',
      links: [
        { label: 'Home', to: '/' },
        { label: 'About', to: '/about' },
        { label: 'Services', to: '/services' },
        { label: 'White Label', to: '/white-label' },
        { label: 'Contact', to: '/contact' },
      ],
    },
    {
      title: 'About us',
      links: [
        { label: 'Our Story', to: '/about' },
        { label: 'Careers', to: '#' },
        { label: 'Press', to: '#' },
        { label: 'Partners', to: '#' },
      ],
    },
    {
      title: 'Help',
      links: [
        { label: 'Support Center', to: '#' },
        { label: 'Documentation', to: '#' },
        { label: 'Status', to: '#' },
        { label: 'Privacy Policy', to: '#' },
        { label: 'Terms of Service', to: '#' },
      ],
    },
    {
      title: 'Services',
      links: [
        { label: 'Performance Marketing', to: '/services' },
        { label: 'Creative Production', to: '/services' },
        { label: 'CRO & Landing Pages', to: '/services' },
        { label: 'Analytics & Attribution', to: '/services' },
        { label: 'Marketing Automation', to: '/services' },
        { label: 'White Label Solutions', to: '/white-label' },
      ],
    },
  ];

  const socials = [
    { icon: Linkedin, label: 'LinkedIn', href: '#linkedin' },
    { icon: Facebook, label: 'Facebook', href: '#facebook' },
    { icon: Instagram, label: 'Instagram', href: '#instagram' },
    { icon: Twitter, label: 'X (Twitter)', href: '#x' },
    { icon: Youtube, label: 'YouTube', href: '#youtube' },
    { icon: Music2, label: 'TikTok', href: '#tiktok' },
  ];

  const year = new Date().getFullYear();

  return (
    <div className="block lg:hidden bg-base-900 border-t border-border/60">
      <Container className="py-10">
        {/* Logo + headline + Subscribe */}
        <section aria-labelledby="mobile-footer-newsletter" className="rounded-2xl border border-border bg-surface-900/60 shadow-inner p-5">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-xl border border-border bg-surface-900/80 grid place-items-center shadow-inner">
              {logoData && !prefersReducedMotion ? (
                <Lottie animationData={logoData} autoplay loop aria-hidden="true" className="h-8 w-8" />
              ) : (
                <div className="h-6 w-6 rounded-lg bg-gradient-to-r from-brand-600 via-brand-500 to-fuchsia-500" aria-hidden="true" />
              )}
            </div>
            <div>
              <h2 id="mobile-footer-newsletter" className="text-lg font-semibold">
                Level up your growth. Join our newsletter.
              </h2>
              <p className="text-sm text-text-muted">Insights and playbooks. No spam.</p>
            </div>
          </div>
          <div className="mt-4">
            <SubscribeForm />
          </div>
        </section>

        {/* Accordion link groups */}
        <div className="mt-8 space-y-3">
          {columns.map((col, idx) => (
            <Accordion key={col.title} title={col.title} defaultOpen={idx === 0}>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="block rounded-md px-1 py-1 text-sm text-text-muted hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/60"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </Accordion>
          ))}
        </div>

        {/* Contact */}
        <div className="mt-8 rounded-2xl border border-border bg-surface-900/60 p-5 shadow-inner">
          <h3 className="text-base font-semibold">Got Questions? Call us!</h3>
          <p className="mt-1 text-sm text-text-muted">We’re here Monday–Friday, 9am–6pm.</p>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <a
              href="tel:+15551234567"
              className="inline-flex items-center justify-center gap-2 rounded-pill px-4 py-2 border border-border bg-surface-900/70 hover:border-brand-500/50 hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/60"
            >
              <Phone className="h-4 w-4 text-brand-500" aria-hidden="true" />
              +1 (555) 123-4567
            </a>
            <a
              href="mailto:hello@example.com"
              className="inline-flex items-center justify-center gap-2 rounded-pill px-4 py-2 border border-border bg-surface-900/70 hover:border-brand-500/50 hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/60"
            >
              <Mail className="h-4 w-4 text-brand-500" aria-hidden="true" />
              hello@example.com
            </a>
          </div>
        </div>

        {/* Currency */}
        <div className="mt-8 rounded-2xl border border-border bg-surface-900/60 p-5 shadow-inner">
          <h3 className="text-sm font-semibold">Currency</h3>
          <div className="mt-3">
            <Dropdown
              label="Select currency"
              options={currencyOptions}
              value={currency}
              onChange={setCurrency}
              searchable={false}
            />
          </div>
        </div>

        {/* Social icons */}
        <div className="mt-8">
          <h3 className="sr-only">Follow us</h3>
          <div className="flex items-center justify-center gap-4">
            {socials.map((s) => {
              const Icon = s.icon;
              return (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="group relative"
                >
                  <span
                    className={clsx(
                      'absolute -inset-1 rounded-full bg-gradient-to-r from-brand-600 via-brand-500 to-fuchsia-500',
                      'opacity-0 group-hover:opacity-100 transition-opacity duration-200 blur'
                    )}
                    aria-hidden="true"
                  />
                  <span
                    className={clsx(
                      'relative inline-flex h-10 w-10 items-center justify-center rounded-full',
                      'bg-surface-900/80 border border-border text-text-muted',
                      'shadow-inner hover:text-text-primary',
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

        {/* Partners row (scrollable) */}
        <div className="mt-8 rounded-2xl border border-border bg-surface-900/60 p-4 shadow-inner">
          <h3 className="text-sm font-semibold">Partners</h3>
          <div className="mt-3 flex items-center gap-6 overflow-x-auto no-scrollbar">
            <img src={comp1} alt="Partner: Meta" className="h-8 w-auto object-contain opacity-90 flex-shrink-0" loading="lazy" />
            <img src={frame3} alt="Partner: Google" className="h-8 w-auto object-contain opacity-90 flex-shrink-0" loading="lazy" />
            <img src={frame1229} alt="Partner: Microsoft" className="h-8 w-auto object-contain opacity-90 flex-shrink-0" loading="lazy" />
            <img src={frame} alt="Partner: YouTube" className="h-8 w-auto object-contain opacity-90 flex-shrink-0" loading="lazy" />
            <img src={frame1} alt="Partner: Shopify" className="h-8 w-auto object-contain opacity-90 flex-shrink-0" loading="lazy" />
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 border-t border-border pt-5 text-center text-sm text-text-muted">
          <p>© {year} NovaGrowth Labs. All rights reserved.</p>
          <div className="mt-3 flex items-center justify-center gap-6">
            <Link
              to="#"
              className="hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/60 rounded-md"
            >
              Terms & Conditions
            </Link>
            <Link
              to="#"
              className="hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/60 rounded-md"
            >
              Privacy Policy
            </Link>
            <Link
              to="#"
              className="hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/60 rounded-md"
            >
              Cookies
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
}