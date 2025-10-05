import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import Lottie from 'lottie-react';
import clsx from 'clsx';
import Container from "../layout/Container.jsx";

import textAnim from '../../Materiel/Text.json';
import botAnim from '../../Materiel/Bot.json';
import heroVideo from '../../Materiel/v.mp4';
import poster from '../../Materiel/Frame.gif';

export default function DesktopHero() {
  const reduceMotion = useReducedMotion();
  const [inView, setInView] = useState(false);
  const videoRef = useRef(null);
  const sectionRef = useRef(null);

  // Lazy load/play video when in view
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setInView(true);
        });
      },
      { rootMargin: '200px' }
    );
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!videoRef.current) return;
    if (reduceMotion) {
      videoRef.current.pause();
      return;
    }
    if (inView) {
      videoRef.current.play().catch(() => {});
    }
  }, [inView, reduceMotion]);

  return (
    <section
      ref={sectionRef}
      className="relative isolate overflow-hidden"
      aria-label="Hero"
    >
      {/* Background video */}
      <div className="absolute inset-0 -z-10">
        <video
          ref={videoRef}
          className="h-full w-full object-cover"
          muted
          loop
          playsInline
          preload="metadata"
          poster={poster}
          src={inView ? heroVideo : undefined}
          aria-label="Background motion reel"
        />
        {/* Dark + radial gradient overlay */}
        <div className="absolute inset-0 bg-base-900/70" aria-hidden="true" />
        <div
          className="absolute inset-0"
          aria-hidden="true"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(92,59,255,0.28) 0%, rgba(92,59,255,0.10) 35%, transparent 70%)',
          }}
        />
      </div>

      <Container className="py-20 lg:py-28">
        <div className="grid lg:grid-cols-2 items-center gap-10">
          {/* Left: Text + CTA */}
          <div>
            {/* Animated headline */}
            <div className="relative">
              {reduceMotion ? (
                <h1 className="text-4xl lg:text-6xl font-semibold leading-tight tracking-tight text-text-primary">
                  Scale Your Growth with Bold, Data‑Driven Marketing
                </h1>
              ) : (
                <Lottie
                  animationData={textAnim}
                  loop
                  autoplay
                  className="w-full max-w-[720px] h-auto"
                  aria-label="Animated headline"
                />
              )}
            </div>

            <p className="mt-5 text-lg text-text-muted max-w-[52ch]">
              We craft high‑performing campaigns powered by AI, creative, and experimentation. From performance media to CRO, our team ships results.
            </p>

            <div className="mt-8 flex items-center gap-4">
              <Link
                to="/contact"
                className={clsx(
                  'rounded-pill px-6 py-3 text-base text-white',
                  'bg-gradient-to-r from-brand-600 via-brand-500 to-fuchsia-500 shadow-soft',
                  'hover:opacity-95 active:scale-[0.99] transition',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/60'
                )}
              >
                Get Started
              </Link>
              <Link
                to="/services"
                className={clsx(
                  'rounded-pill px-6 py-3 text-base text-text-primary',
                  'border border-border bg-surface-900/70 shadow-inner',
                  'hover:border-brand-500/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/60'
                )}
              >
                Learn More
              </Link>
            </div>
          </div>

          {/* Right: Floating bot accent */}
          <div className="relative min-h-[320px]">
            {!reduceMotion && (
              <motion.div
                initial={{ y: 16, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                className="absolute right-6 top-10"
              >
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
                  className="rounded-2xl border border-border bg-surface-900/70 shadow-soft p-3"
                >
                  <Lottie
                    animationData={botAnim}
                    autoplay
                    loop
                    className="h-36 w-36"
                    aria-label="Assistant animation"
                  />
                </motion.div>
              </motion.div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}