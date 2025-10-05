// src/App.jsx
import React, { lazy, Suspense, useEffect, useState } from "react";
import { Routes, Route, useLocation, Navigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

// Layout
import DesktopSection from "./components/layout/DesktopSection.jsx";
import MobileSection from "./components/layout/MobileSection.jsx";

// Header
import DesktopNav from "./components/header/DesktopNav.jsx";
import MobileNav from "./components/header/MobileNav.jsx";

// Footer
import DesktopFooter from "./components/footer/DesktopFooter.jsx";
import MobileFooter from "./components/footer/MobileFooter.jsx";

// Motion / accessibility
import usePrefersReducedMotion from "./hooks/usePrefersReducedMotion.js";

// Pages (lazy)
const Home = lazy(() => import("./pages/Home.jsx"));
const About = lazy(() => import("./pages/About.jsx"));
const Services = lazy(() => import("./pages/Services.jsx"));
const WhiteLabel = lazy(() => import("./pages/WhiteLabel.jsx"));
const Contact = lazy(() => import("./pages/Contact.jsx"));

/* ---------------- Keyboard Skip Link ---------------- */
function SkipLink() {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[999] focus:rounded-pill focus:px-4 focus:py-2 focus:bg-surface-900 focus:text-text-primary focus:border focus:border-brand-500/50 focus:shadow-soft"
    >
      Skip to main content
    </a>
  );
}

/* ---------------- Screen Reader Route Announcer ---------------- */
function RouteAnnouncer() {
  const location = useLocation();
  const [message, setMessage] = useState("Home page loaded");

  useEffect(() => {
    const path = location.pathname.replace(/\//g, " ").trim() || "Home";
    const pretty = path
      .split("-")
      .map((w) => (w ? w[0].toUpperCase() + w.slice(1) : w))
      .join(" ");
    setMessage(`${pretty} page loaded`);
  }, [location.pathname]);

  return (
    <div aria-live="polite" aria-atomic="true" role="status" className="sr-only">
      {message}
    </div>
  );
}

/* ---------------- Scroll To Top on Route Change ---------------- */
function ScrollToTop() {
  const location = useLocation();
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const main = document.getElementById("main-content");
    if (prefersReducedMotion) {
      window.scrollTo(0, 0);
      if (main) main.focus({ preventScroll: true });
      return;
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
    const id = window.setTimeout(() => {
      if (main) main.focus({ preventScroll: true });
    }, 200);

    return () => clearTimeout(id);
  }, [location.pathname, prefersReducedMotion]);

  return null;
}

/* ---------------- Lazy Loading Fallback ---------------- */
function Fallback() {
  return (
    <div className="min-h-[40vh] grid place-items-center">
      <div
        aria-label="Loading"
        className="h-12 w-12 rounded-full bg-gradient-to-r from-brand-600 via-brand-500 to-fuchsia-500 animate-pulse shadow-soft"
      />
    </div>
  );
}

/* ---------------- Page Container w/ Motion ---------------- */
function PageContainer({ children }) {
  const prefersReducedMotion = usePrefersReducedMotion();

  if (prefersReducedMotion) {
    return <div className="min-h-[60vh]">{children}</div>;
  }

  return (
    <motion.div
      className="min-h-[60vh]"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

/* ---------------- Main App ---------------- */
export default function App() {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-base-900 text-text-primary">
      <SkipLink />
      <RouteAnnouncer />
      <ScrollToTop />

      {/* Header */}
      <header className="sticky top-0 z-50">
        <DesktopSection>
          <DesktopNav />
        </DesktopSection>
        <MobileSection>
          <MobileNav />
        </MobileSection>
      </header>

      {/* Main content with route transitions */}
      <main
        id="main-content"
        tabIndex="-1"
        className="outline-none focus-visible:ring-2 focus-visible:ring-brand-500/60"
      >
        <Suspense fallback={<Fallback />}>
          <AnimatePresence mode="wait" initial={false}>
            <Routes location={location} key={location.pathname}>
              <Route
                path="/"
                element={
                  <PageContainer>
                    <Home />
                  </PageContainer>
                }
              />
              <Route
                path="/about"
                element={
                  <PageContainer>
                    <About />
                  </PageContainer>
                }
              />
              <Route
                path="/services"
                element={
                  <PageContainer>
                    <Services />
                  </PageContainer>
                }
              />
              <Route
                path="/white-label"
                element={
                  <PageContainer>
                    <WhiteLabel />
                  </PageContainer>
                }
              />
              <Route
                path="/contact"
                element={
                  <PageContainer>
                    <Contact />
                  </PageContainer>
                }
              />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </AnimatePresence>
        </Suspense>
      </main>

      {/* Footer */}
      <footer className="mt-16">
        <DesktopSection>
          <DesktopFooter />
        </DesktopSection>
        <MobileSection>
          <MobileFooter />
        </MobileSection>
      </footer>
    </div>
  );
}