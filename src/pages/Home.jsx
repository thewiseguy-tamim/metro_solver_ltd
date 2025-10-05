// src/pages/Home.jsx
import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';

// Layout helpers
import Container from '../components/layout/Container';
import DesktopSection from '../components/layout/DesktopSection';
import MobileSection from '../components/layout/MobileSection';

// Hero
import DesktopHero from '../components/hero/DesktopHero';
import MobileHero from '../components/hero/MobileHero';

// Controls
import SegmentedControl from '../components/controls/SegmentedControl';
import Pagination from '../components/controls/Pagination';
import Button from '../components/controls/Button';

// Cards
import BlogCard from '../components/cards/BlogCard';
import ServiceCard from '../components/cards/ServiceCard';
import TeamCard from '../components/cards/TeamCard';
import QuestionCard from '../components/cards/QuestionCard';

// Subscribe
import SubscribeForm from '../components/subscribe/SubscribeForm';

// Data
import postsData from '../data/posts';
import servicesData from '../data/services';
import teamData from '../data/team';

// Motion/accessibility
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion';

export default function Home() {
  const prefersReducedMotion = usePrefersReducedMotion();

  // Stories/Blog segmented control
  const segments = [
    { id: 'stories', label: 'Success Stories' },
    { id: 'cases', label: 'Case Studies' },
    { id: 'blog', label: 'Blog & News' },
  ];
  const [segment, setSegment] = useState('stories');

  // Pagination for the segment grid
  const [page, setPage] = useState(1);
  const perPage = 6; // Desktop grid shows 6 (2 rows x 3 cols). Mobile shows horizontally but keeps same paging slice.

  // Reset pagination when segment changes
  const handleSegmentChange = (id) => {
    setSegment(id);
    setPage(1);
  };

  // Derive dataset per segment (reuse postsData for demo; could point to different datasets)
  const allItems = useMemo(() => {
    switch (segment) {
      case 'stories':
        return postsData;
      case 'cases':
        return postsData
          .map((p, i) => ({
            ...p,
            title: p.title.replace(/Blog/i, 'Case Study'),
          }))
          .reverse();
      case 'blog':
      default:
        return postsData;
    }
  }, [segment]);

  const totalPages = Math.max(1, Math.ceil(allItems.length / perPage));
  const pagedItems = useMemo(() => {
    const start = (page - 1) * perPage;
    return allItems.slice(start, start + perPage);
  }, [allItems, page]);

  return (
    <>
      {/* Hero */}
      <DesktopSection>
        <DesktopHero />
      </DesktopSection>
      <MobileSection>
        <MobileHero />
      </MobileSection>

      {/* Stories / Case Studies / Blog */}
      <section
        id="stories"
        aria-labelledby="stories-title"
        className="bg-base-900 text-text-primary mt-14 sm:mt-16 lg:mt-20"
      >
        <Container>
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 id="stories-title" className="text-2xl sm:text-3xl font-semibold tracking-tight">
                What we’ve shipped
              </h2>
              <p className="mt-1 text-sm text-text-muted">
                Real results, practical insights, and the strategies behind them.
              </p>
            </div>

            <SegmentedControl
              options={segments}
              value={segment}
              onChange={handleSegmentChange}
              className="mt-2 sm:mt-0"
            />
          </div>

          {/* Desktop grid */}
          <DesktopSection>
            <motion.div
              className="mt-8 grid grid-cols-3 gap-6"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              whileInView={prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
            >
              {pagedItems.map((post, idx) => (
                <BlogCard
                  key={`${post.title}-${idx}`}
                  image={post.image}
                  title={post.title}
                  excerpt={post.excerpt}
                  metrics={post.metrics}
                  date={post.date}
                />
              ))}
            </motion.div>

            {/* View more and pagination */}
            <div className="mt-8 flex flex-col items-center gap-6">
              <Button
                variant="secondary"
                size="lg"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              >
                View More
              </Button>
              <Pagination page={page} totalPages={totalPages} onChange={setPage} />
            </div>
          </DesktopSection>

          {/* Mobile horizontal scroll (snap) */}
          <MobileSection>
            <div className="mt-6 -mx-4 sm:mx-0">
              <div className="px-4 sm:px-0 flex gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar">
                {pagedItems.map((post, idx) => (
                  <div key={`${post.title}-${idx}`} className="snap-start shrink-0 min-w-[85%]">
                    <BlogCard
                      image={post.image}
                      title={post.title}
                      excerpt={post.excerpt}
                      metrics={post.metrics}
                      date={post.date}
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-col items-center gap-6">
              <Button variant="secondary" size="lg" fullWidth>
                View More
              </Button>
              <Pagination page={page} totalPages={totalPages} onChange={setPage} />
            </div>
          </MobileSection>
        </Container>
      </section>

      {/* Services */}
      <section
        id="services"
        aria-labelledby="services-title"
        className="bg-base-900 text-text-primary mt-16 lg:mt-20"
      >
        <Container>
          <div className="bg-base-900 flex items-end justify-between gap-6 ">
            <div>
              <h2 id="services-title" className="text-2xl sm:text-3xl font-semibold tracking-tight">
                Services that scale with you
              </h2>
              <p className="mt-1 text-sm text-text-muted">
                From acquisition to retention—full-stack growth built for performance.
              </p>
            </div>
            <DesktopSection>
              <Button variant="primary" size="md">Get Started</Button>
            </DesktopSection>
          </div>

          {/* Desktop grid */}
          <DesktopSection>
            <div className="mt-8 grid grid-cols-3 gap-6">
              {servicesData.slice(0, 6).map((svc) => (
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
              {servicesData.slice(0, 6).map((svc) => (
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
              <Button variant="primary" size="lg" fullWidth>Get Started</Button>
            </div>
          </MobileSection>
        </Container>
      </section>

      {/* Team */}
      <section
        id="team"
        aria-labelledby="team-title"
        className="bg-base-900 text-text-primary mt-16 lg:mt-20"
      >
        <Container>
          <div className="flex items-end justify-between gap-6">
            <div>
              <h2 id="team-title" className="text-2xl sm:text-3xl font-semibold tracking-tight">
                Meet the team
              </h2>
              <p className="mt-1 text-sm text-text-muted">
                Operators, analysts, and creatives obsessed with outcomes.
              </p>
            </div>
          </div>

          {/* Desktop grid */}
          <DesktopSection>
            <div className="mt-8 grid grid-cols-3 lg:grid-cols-6 gap-6">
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

          {/* Mobile horizontal list */}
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
            </div>
          </MobileSection>
        </Container>
      </section>

      {/* Still Have Questions */}
      <section id="questions" className="bg-base-900 text-text-primary mt-16 lg:mt-20">
        <Container>
          <QuestionCard />
        </Container>
      </section>

      {/* Newsletter subscribe (in-page module, footer also has its own) */}
      <section
        id="subscribe"
        aria-labelledby="subscribe-title"
        className="bg-base-900 text-text-primary mt-16 lg:mt-20"
      >
        <Container>
          <div
            className={clsx(
              'rounded-2xl border border-border bg-surface-900/60 shadow-inner',
              'px-5 py-6 sm:px-8 sm:py-8'
            )}
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 id="subscribe-title" className="text-xl sm:text-2xl font-semibold tracking-tight">
                  Get the playbook in your inbox
                </h2>
                <p className="mt-1 text-sm text-text-muted">
                  Tactics and case studies. No spam, unsubscribe anytime.
                </p>
              </div>
              <div className="w-full sm:w-[420px]">
                <SubscribeForm />
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}