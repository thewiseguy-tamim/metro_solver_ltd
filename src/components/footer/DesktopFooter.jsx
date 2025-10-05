// src/components/footer/DesktopFooter.jsx
import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Lottie from 'lottie-react';
import { Linkedin, Facebook, Instagram, Twitter, Youtube, Music2, Phone, Mail, MapPin } from 'lucide-react';
import clsx from 'clsx';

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

export default function DesktopFooter() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [logoData, setLogoData] = useState(null);

  // Currency dropdown
  const currencies = useMemo(() => {
    // Lazy-import once mounted to keep initial bundle smaller
    // Fallback to a small inline list if dynamic import fails
    return null;
  }, []);
  const [currencyOptions, setCurrencyOptions] = useState([]);
  const [currency, setCurrency] = useState(null);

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
          { value: 'AUD', label: '🇦🇺 AUD — Australian Dollar' },
        ];
        setCurrencyOptions(fallback);
        setCurrency(fallback[0]);
      });
  }, []);

  useEffect(() => {
    if (!prefersReducedMotion) {
      import('../../Materiel/Lottie Files/Logo.json')
        .then((mod) => setLogoData(mod.default || mod))
        .catch(() => {});
    }
  }, [prefersReducedMotion]);

  const year = new Date().getFullYear();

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

  return (
    <div className="hidden lg:block bg-base-900 border-t border-border/60">
      <Container className="py-14 lg:py-16">
        {/* Upper: Newsletter + Logo */}
        <section
          aria-labelledby="footer-newsletter"
          className={clsx(
            'rounded-2xl border border-border bg-surface-900/60 shadow-inner',
            'px-8 py-10'
          )}
        >
          <div className="flex items-center justify-between gap-10">
            <div className="flex items-center gap-5">
              <div className="relative">
                <div className="absolute -inset-2 rounded-2xl bg-gradient-to-r from-brand-600/25 via-brand-500/20 to-fuchsia-500/25 blur-lg" aria-hidden="true" />
                <div className="relative h-16 w-16 rounded-2xl bg-surface-900/80 border border-border grid place-items-center shadow-soft">
                  {logoData && !prefersReducedMotion ? (
                    <Lottie
                      animationData={logoData}
                      autoplay
                      loop
                      aria-hidden="true"
                      className="h-10 w-10"
                    />
                  ) : (
                    <div className="h-8 w-8 rounded-xl bg-gradient-to-r from-brand-600 via-brand-500 to-fuchsia-500" aria-hidden="true" />
                  )}
                </div>
              </div>
              <div>
                <h2 id="footer-newsletter" className="text-2xl font-semibold tracking-tight">
                  Level up your growth. Join our newsletter.
                </h2>
                <p className="mt-1 text-text-muted">
                  Insights, playbooks, and case studies. No fluff.
                </p>
              </div>
            </div>

            {/* Inline Subscribe */}
            <div className="w-[520px] max-w-full">
              <SubscribeForm />
            </div>
          </div>
        </section>

        {/* Middle: Links + Contact */}
        <section className="mt-12 grid grid-cols-12 gap-8">
          {/* Link columns */}
          {columns.map((col, idx) => (
            <nav key={col.title} aria-labelledby={`footer-col-${idx}`} className="col-span-3">
              <h3 id={`footer-col-${idx}`} className="text-sm font-semibold text-text-primary">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className={clsx(
                        'text-sm text-text-muted hover:text-text-primary',
                        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/60 rounded-md'
                      )}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          {/* Contact block */}
          <aside className="col-span-12">
            <div className="mt-2 grid grid-cols-12 gap-6">
              <div className="col-span-6 rounded-2xl border border-border bg-surface-900/60 p-6 shadow-inner">
                <h4 className="text-lg font-semibold">Got Questions? Call us!</h4>
                <p className="mt-1 text-text-muted">
                  We’re here Monday–Friday, 9am–6pm.
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-4">
                  <a
                    href="tel:+15551234567"
                    className="inline-flex items-center gap-2 rounded-pill px-4 py-2 border border-border bg-surface-900/70 hover:border-brand-500/50 hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/60"
                  >
                    <Phone className="h-4 w-4 text-brand-500" aria-hidden="true" />
                    +1 (555) 123-4567
                  </a>
                  <a
                    href="mailto:hello@example.com"
                    className="inline-flex items-center gap-2 rounded-pill px-4 py-2 border border-border bg-surface-900/70 hover:border-brand-500/50 hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/60"
                  >
                    <Mail className="h-4 w-4 text-brand-500" aria-hidden="true" />
                    hello@example.com
                  </a>
                  <span className="inline-flex items-center gap-2 rounded-pill px-4 py-2 border border-border bg-surface-900/70 text-text-muted">
                    <MapPin className="h-4 w-4 text-brand-500" aria-hidden="true" />
                    123 Market St, San Francisco, CA
                  </span>
                </div>
              </div>

              <div className="col-span-3 rounded-2xl border border-border bg-surface-900/60 p-6 shadow-inner">
                <h4 className="text-sm font-semibold">Currency</h4>
                <div className="mt-3">
                  <Dropdown
                    label="Select currency"
                    options={currencyOptions}
                    value={currency}
                    onChange={setCurrency}
                    searchable={false}
                  />
                </div>

                {/* Socials */}
                <div className="mt-6">
                  <h4 className="text-sm font-semibold">Follow us</h4>
                  <div className="mt-3 flex flex-wrap gap-3">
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
              </div>

              {/* Partners */}
              <div className="col-span-3 rounded-2xl border border-border bg-surface-900/60 p-6 shadow-inner">
                <h4 className="text-sm font-semibold">Partners</h4>
                <div className="mt-4 grid grid-cols-3 gap-3 items-center">
                  <img src={comp1} alt="Partner: Meta" className="h-8 w-auto object-contain opacity-90" loading="lazy" />
                  <img src={frame3} alt="Partner: Google" className="h-8 w-auto object-contain opacity-90" loading="lazy" />
                  <img src={frame1229} alt="Partner: Microsoft" className="h-8 w-auto object-contain opacity-90" loading="lazy" />
                  <img src={frame} alt="Partner: YouTube" className="h-8 w-auto object-contain opacity-90" loading="lazy" />
                  <img src={frame1} alt="Partner: Shopify" className="h-8 w-auto object-contain opacity-90" loading="lazy" />
                </div>
              </div>
            </div>
          </aside>
        </section>

        {/* Bottom bar */}
        <div className="mt-10 flex items-center justify-between gap-4 border-t border-border pt-6 text-sm text-text-muted">
          <p>© {year} NovaGrowth Labs. All rights reserved.</p>
          <nav className="flex items-center gap-6">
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
          </nav>
        </div>
      </Container>
    </div>
  );
}