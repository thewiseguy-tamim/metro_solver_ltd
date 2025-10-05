// src/components/hero/MobileHero.jsx
import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Lottie from 'lottie-react';
import { motion } from 'framer-motion';
import clsx from 'clsx';

import Container from '../layout/Container';
import Button from '../controls/Button';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion';

// Assets
import heroVideo from '../../Materiel/v.mp4';
import posterFrame from '../../Materiel/Frame_1.gif';

/**
 * MobileHero
 * - Dedicated mobile-only hero (Desktop variant lives in DesktopHero.jsx)
 * - Autoplay background video with gradient vignette
 * - Lottie text headline (respects prefers-reduced-motion)
 * - Optional small floating bot Lottie accent
 * - CTA: primary (Get Started), ghost (Learn More)
 */
export default function MobileHero() {
  const navigate = useNavigate();
  const prefersReducedMotion = usePrefersReducedMotion();

  const sectionRef = useRef(null);
  const videoRef = useRef(null);

  const [isInView, setIsInView] = useState(false);
  const [textLottie, setTextLottie] = useState(null);
  const [botLottie, setBotLottie] = useState(null);

  const shouldAnimate = isInView && !prefersReducedMotion;

  // Observe when the hero enters the viewport (lazy load media/Lotties)
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { rootMargin: '0px 0px -20% 0px', threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Control video playback based on visibility and reduced motion
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isInView && !prefersReducedMotion) {
      const play = video.play?.();
      if (play && typeof play.catch === 'function') {
        play.catch(() => {
          // Ignore autoplay restrictions; user might not allow autoplay.
        });
      }
    } else {
      try {
        video.pause?.();
      } catch {
        // no-op
      }
    }
  }, [isInView, prefersReducedMotion]);

  // Lazy-load Lottie JSON only when needed
  useEffect(() => {
    if (shouldAnimate && !textLottie) {
      import('../../Materiel/Text.json')
        .then((mod) => setTextLottie(mod.default || mod))
        .catch(() => {});
    }
    if (shouldAnimate && !botLottie) {
      import('../../Materiel/Bot.json')
        .then((mod) => setBotLottie(mod.default || mod))
        .catch(() => {});
    }
  }, [shouldAnimate, textLottie, botLottie]);

  const handleGetStarted = () => navigate('/contact');
  const handleLearnMore = () => {
    const el = document.getElementById('services');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    else navigate('/services');
  };

  return (
    <section
      ref={sectionRef}
      aria-labelledby="home-hero-title"
      className="relative block lg:hidden isolate"
    >
      {/* Background video + overlays */}
      <div className="absolute inset-0">
        <video
          ref={videoRef}
          className="h-full w-full object-cover"
          src={heroVideo}
          poster={posterFrame}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
        />
        {/* Dark wash and radial gradient vignette */}
        <div className="absolute inset-0 bg-base-900/50" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_70%_at_50%_10%,rgba(108,76,255,0.25)_0%,rgba(15,21,34,0.85)_55%,rgba(15,21,34,1)_100%)]" />
      </div>

      {/* Foreground content */}
      <Container className="relative z-10 max-w-[640px] px-4 sm:px-6 py-20 md:py-24">
        <div className="space-y-6">
          {/* Headline (Lottie when allowed, static H1 otherwise) */}
          <div className="relative">
            {shouldAnimate && textLottie ? (
              <>
                <Lottie
                  animationData={textLottie}
                  loop
                  autoplay
                  aria-hidden="true"
                  className="h-16 sm:h-20 -mb-1"
                  rendererSettings={{ preserveAspectRatio: 'xMidYMid meet' }}
                />
                {/* Semantically present heading for screen readers while Lottie is visible */}
                <h1 id="home-hero-title" className="sr-only">
                  Automate growth with AI-driven performance marketing
                </h1>
              </>
            ) : (
              <h1
                id="home-hero-title"
                className={clsx(
                  'text-3xl sm:text-4xl font-semibold leading-tight tracking-tight',
                  'bg-clip-text text-transparent bg-gradient-to-r from-brand-600 via-brand-500 to-fuchsia-500'
                )}
              >
                Automate growth with AI-driven performance marketing
              </h1>
            )}
          </div>

          {/* Supporting text */}
          <motion.p
            className="text-text-muted text-base leading-relaxed max-w-prose"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
            animate={prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut', delay: 0.05 }}
          >
            Launch in days. Scale in weeks. We blend creative, data, and automation to turn traffic
            into loyal customers—without bloated ad spend.
          </motion.p>

          {/* CTAs */}
          <motion.div
            className="flex w-full gap-3 pt-2"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
            animate={prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut', delay: 0.1 }}
          >
            <Button
              variant="primary"
              size="lg"
              className="flex-1"
              onClick={handleGetStarted}
              aria-label="Get started"
            >
              Get Started
            </Button>
            <Button
              variant="ghost"
              size="lg"
              className="flex-1 border border-border/70 bg-surface-900/50 hover:border-brand-500/50"
              onClick={handleLearnMore}
              aria-label="Learn more"
            >
              Learn More
            </Button>
          </motion.div>
        </div>

        {/* Floating bot accent (decorative) */}
        {shouldAnimate && botLottie && (
          <motion.div
            className="absolute top-6 right-4"
            initial={prefersReducedMotion ? false : { opacity: 0, y: -8 }}
            animate={prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut', delay: 0.15 }}
            aria-hidden="true"
          >
            <div className="relative">
              <div className="absolute -inset-2 rounded-full bg-gradient-to-r from-brand-600/25 via-brand-500/20 to-fuchsia-500/25 blur-md" />
              <Lottie
                animationData={botLottie}
                loop
                autoplay
                className="h-12 w-12 drop-shadow-[0_0_20px_rgba(108,76,255,0.45)]"
              />
            </div>
          </motion.div>
        )}
      </Container>
    </section>
  );
}