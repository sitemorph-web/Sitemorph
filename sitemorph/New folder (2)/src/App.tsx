/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * ============================================================================
 * SITEMORPH — SINGLE PAGE MAIN WEBSITE & DESIGN SERVICES
 * ============================================================================
 * Centralized editable content is located in `src/siteConfig.ts`.
 * - Main site order: Home -> What You Get -> About -> Plans -> Enquiry Form -> Contact -> Footer
 * - Design Services: dedicated route (`#/design-services` or `/design-services`)
 * - Intro animation: plays once per session (~2.1s), can be disabled via sessionStorage
 * ============================================================================
 */

import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { BRAND_GRADIENT_STOPS, PlanName } from './siteConfig';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { FloatingElements } from './components/FloatingElements';
import { IntroAnimation, hasSeenIntro } from './components/IntroAnimation';
import {
  AboutSection,
  HeroSection,
  WhatYouGetSection,
} from './components/MarketingSections';
import {
  ContactSection,
  EnquiryFormSection,
  PlansSection,
} from './components/ConversionSections';
import { DesignServicesPage } from './components/DesignServicesPage';
import { OurWorkPage } from './components/OurWorkPage';

type AppRoute = 'main' | 'design-services' | 'our-work';

const SEO_CONFIG: Record<AppRoute, { title: string; description: string }> = {
  main: {
    title: 'SiteMorph – Custom Business Websites That Define Brands',
    description:
      'SiteMorph designs fast, mobile-first custom websites for businesses, cafes, institutes, and online stores. Includes 1 year free .com domain and 1 year support.',
  },
  'design-services': {
    title: 'Logo, Thumbnail and Ad Design Services | SiteMorph',
    description:
      'Professional logo design, high-CTR YouTube thumbnails, social media post graphics, and ad designs by SiteMorph. Build a brand look that gets noticed.',
  },
  'our-work': {
    title: 'Our Work – Live Website Demos | SiteMorph',
    description:
      'Explore live custom business websites designed by SiteMorph across fitness, clinics, hostels & PGs, salons, and cafes.',
  },
};

function getRouteFromLocation(): AppRoute {
  if (typeof window === 'undefined') return 'main';
  const path = window.location.pathname.toLowerCase().replace(/\/+$/, '');
  const hash = window.location.hash.toLowerCase();

  if (path === '/our-work' || path.startsWith('/our-work/') || hash.includes('our-work')) {
    return 'our-work';
  }

  if (
    path === '/design-services' ||
    path.startsWith('/design-services/') ||
    hash.includes('design-services')
  ) {
    return 'design-services';
  }

  return 'main';
}

const ScrollToPendingSection: React.FC<{
  targetId: string | null;
  prefersReducedMotion: boolean | null;
  onDone: () => void;
}> = ({ targetId, prefersReducedMotion, onDone }) => {
  useEffect(() => {
    if (!targetId) return;
    const raf = requestAnimationFrame(() => {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
          block: 'start',
        });
      }
      onDone();
    });
    return () => cancelAnimationFrame(raf);
  }, [targetId, prefersReducedMotion, onDone]);

  return null;
};

export default function App() {
  const prefersReducedMotion = useReducedMotion();
  const [currentRoute, setCurrentRoute] = useState<AppRoute>(getRouteFromLocation);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [selectedPlan, setSelectedPlan] = useState<string>('Business');
  const [selectedWebsiteType, setSelectedWebsiteType] = useState<string>('Business');
  const [pendingSection, setPendingSection] = useState<string | null>(null);

  // Intro Animation State: plays once per browser session
  const [showIntro, setShowIntro] = useState(() => !hasSeenIntro());
  const [introEnded, setIntroEnded] = useState(() => hasSeenIntro());

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
    setIntroEnded(true);
  }, []);

  // Handle browser Back / Forward & hash changes
  useEffect(() => {
    const handleUrlChange = () => {
      const nextRoute = getRouteFromLocation();
      sessionStorage.setItem('sitemorph_active_route', nextRoute);
      setCurrentRoute(nextRoute);
    };

    window.addEventListener('popstate', handleUrlChange);
    window.addEventListener('hashchange', handleUrlChange);
    return () => {
      window.removeEventListener('popstate', handleUrlChange);
      window.removeEventListener('hashchange', handleUrlChange);
    };
  }, []);

  // Update Document Title and Meta Description for SEO
  useEffect(() => {
    const seo = SEO_CONFIG[currentRoute];
    document.title = seo.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', seo.description);
    }
  }, [currentRoute]);

  // Persist route & scroll to top when switching routes (unless navigating to a specific home section)
  useEffect(() => {
    sessionStorage.setItem('sitemorph_active_route', currentRoute);
    if (currentRoute !== 'main' || !pendingSection) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [currentRoute, pendingSection]);

  // Scroll Spy for Single Page Main Site (Order: Home, What You Get, About, Plans, Contact)
  useEffect(() => {
    if (currentRoute !== 'main') return;

    const sectionIds = ['home', 'services', 'about', 'plans', 'enquiry-form', 'contact'];

    const handleScroll = () => {
      const scrollPos = window.scrollY + 140;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const id = sectionIds[i];
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          if (scrollPos >= top) {
            // Map enquiry-form to 'contact' for nav highlighting
            const mappedSection = id === 'enquiry-form' ? 'contact' : id;
            setActiveSection(mappedSection);
            break;
          }
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentRoute]);

  const scrollToElement = useCallback(
    (elementId: string) => {
      const el = document.getElementById(elementId);
      if (el) {
        el.scrollIntoView({
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
          block: 'start',
        });
      }
    },
    [prefersReducedMotion]
  );

  const pushHomeUrl = useCallback(() => {
    try {
      window.history.pushState(null, '', '/');
    } catch {
      window.location.hash = '';
    }
  }, []);

  const navigateToSection = useCallback(
    (sectionId: string) => {
      if (sectionId === 'home') {
        setPendingSection(null);
        sessionStorage.setItem('sitemorph_active_route', 'main');
        if (currentRoute !== 'main') {
          pushHomeUrl();
          setCurrentRoute('main');
        }
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        return;
      }

      if (currentRoute !== 'main') {
        setPendingSection(sectionId);
        sessionStorage.setItem('sitemorph_active_route', 'main');
        pushHomeUrl();
        setCurrentRoute('main');
      } else {
        scrollToElement(sectionId);
      }
    },
    [currentRoute, prefersReducedMotion, pushHomeUrl, scrollToElement]
  );

  const handleGoToDesignServices = useCallback(() => {
    setPendingSection(null);
    sessionStorage.setItem('sitemorph_active_route', 'design-services');
    try {
      window.history.pushState(null, '', '/#/design-services');
    } catch {
      window.location.hash = '#/design-services';
    }
    if (currentRoute !== 'design-services') {
      setCurrentRoute('design-services');
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [currentRoute]);

  const handleGoToOurWork = useCallback(() => {
    setPendingSection(null);
    sessionStorage.setItem('sitemorph_active_route', 'our-work');
    try {
      window.history.pushState(null, '', '/our-work');
    } catch {
      window.location.hash = '#/our-work';
    }
    if (currentRoute !== 'our-work') {
      setCurrentRoute('our-work');
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [currentRoute]);

  const handleBackToHome = useCallback(() => {
    setPendingSection(null);
    sessionStorage.setItem('sitemorph_active_route', 'main');
    pushHomeUrl();
    setCurrentRoute('main');
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  }, [prefersReducedMotion, pushHomeUrl]);

  const handleGetWebsiteClick = useCallback(() => {
    navigateToSection('enquiry-form');
  }, [navigateToSection]);

  const handleSeePlansClick = useCallback(() => {
    navigateToSection('plans');
  }, [navigateToSection]);

  const handleSelectPlan = useCallback(
    (planName: PlanName) => {
      setSelectedPlan(planName);
      navigateToSection('enquiry-form');
    },
    [navigateToSection]
  );

  const handleSelectWebsiteType = useCallback(
    (type: string) => {
      setSelectedWebsiteType(type);
      navigateToSection('enquiry-form');
    },
    [navigateToSection]
  );

  const clearPendingSection = useCallback(() => {
    setPendingSection(null);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#050505] text-[#A0A0A0] relative overflow-x-clip">
      {/* Global SVG gradient definition shared by all brand button icons */}
      <svg
        aria-hidden="true"
        className="absolute w-0 h-0 overflow-hidden pointer-events-none"
      >
        <defs>
          <linearGradient
            id="sitemorph-icon-gradient"
            x1="2"
            y1="2"
            x2="22"
            y2="22"
            gradientUnits="userSpaceOnUse"
          >
            {BRAND_GRADIENT_STOPS.map((stop) => (
              <stop key={stop.offset} offset={stop.offset} stopColor={stop.color} />
            ))}
          </linearGradient>
        </defs>
      </svg>

      {/* 2.1s Intro Animation Overlay (plays once per session) */}
      {showIntro && <IntroAnimation onComplete={handleIntroComplete} />}

      {/* Universal Sticky Navbar */}
      <Navbar
        isDesignServicesPage={currentRoute === 'design-services'}
        isSubPage={currentRoute !== 'main'}
        activeSection={activeSection}
        onNavigateSection={navigateToSection}
        onGoToDesignServices={handleGoToDesignServices}
        onGetWebsiteClick={handleGetWebsiteClick}
      />

      <main className="flex-1 relative z-20">
        <AnimatePresence mode="wait">
          {currentRoute === 'main' ? (
            <motion.div
              key="main-single-page"
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.18 }}
            >
              <ScrollToPendingSection
                targetId={pendingSection}
                prefersReducedMotion={prefersReducedMotion}
                onDone={clearPendingSection}
              />

              {/* 1. Home (Hero + Chips + Counters + Tagline Strip) */}
              <HeroSection
                onGetWebsiteClick={handleGetWebsiteClick}
                onSeePlansClick={handleSeePlansClick}
                onOurWorkClick={handleGoToOurWork}
                introEnded={introEnded}
              />

              {/* 2. What You Get (Large Browser Mockup with 6 Pins + We Build Chips + Process Line) */}
              <WhatYouGetSection onSelectWebsiteType={handleSelectWebsiteType} />

              {/* 3. About (with 4 Team Members) */}
              <AboutSection />

              {/* 4. Plans (Comparison Table) */}
              <PlansSection onSelectPlan={handleSelectPlan} />

              {/* 5. Enquiry Form */}
              <EnquiryFormSection
                selectedPlan={selectedPlan}
                onPlanChange={setSelectedPlan}
                selectedWebsiteType={selectedWebsiteType}
                onWebsiteTypeChange={setSelectedWebsiteType}
              />

              {/* 6. Contact */}
              <ContactSection />
            </motion.div>
          ) : currentRoute === 'our-work' ? (
            <motion.div
              key="our-work-page"
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.18 }}
            >
              <OurWorkPage onBackToHome={handleBackToHome} />
            </motion.div>
          ) : (
            <motion.div
              key="design-services-page"
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.18 }}
              onAnimationComplete={() => {
                window.scrollTo(0, 0);
                const hero = document.getElementById('design-services-hero');
                if (hero) hero.scrollIntoView({ behavior: 'auto', block: 'start' });
              }}
            >
              <DesignServicesPage
                onBackToHome={handleBackToHome}
                onGoToMainPlans={() => {
                  navigateToSection('plans');
                }}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Universal Footer */}
      <Footer
        onNavigateSection={navigateToSection}
        onGoToDesignServices={handleGoToDesignServices}
        onGetWebsiteClick={handleGetWebsiteClick}
      />

      {/* Floating Elements (Ambient cursor glow on desktop + persistent floating WhatsApp button) */}
      <FloatingElements />
    </div>
  );
}
