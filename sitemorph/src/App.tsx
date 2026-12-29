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

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { PlanName } from './siteConfig';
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
      'Explore live demo websites built by SiteMorph for gyms, clinics, hostels & PGs, salons, and cafes.',
  },
};

function resolveRouteFromLocation(): AppRoute | null {
  if (typeof window === 'undefined') return 'main';
  const pathname = window.location.pathname.toLowerCase();
  const hash = window.location.hash.toLowerCase();

  // Always prioritize real URL paths so direct visits & refreshes work reliably
  if (pathname === '/our-work' || pathname.startsWith('/our-work/')) {
    return 'our-work';
  }
  if (pathname === '/design-services' || pathname.startsWith('/design-services/')) {
    return 'design-services';
  }

  // Fallback for hash routes
  if (hash.includes('our-work')) {
    return 'our-work';
  }
  if (hash.includes('design-services')) {
    return 'design-services';
  }

  return null;
}

function getInitialRoute(): AppRoute {
  if (typeof window === 'undefined') return 'main';

  const fromUrl = resolveRouteFromLocation();
  if (fromUrl) {
    return fromUrl;
  }

  return 'main';
}

export default function App() {
  const prefersReducedMotion = useReducedMotion();
  const [currentRoute, setCurrentRoute] = useState<AppRoute>(getInitialRoute);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [selectedPlan, setSelectedPlan] = useState<string>('Business');
  const [selectedWebsiteType, setSelectedWebsiteType] = useState<string>('Business');
  const pendingSectionRef = useRef<string | null>(null);

  // Intro Animation State: plays once per browser session
  const [showIntro, setShowIntro] = useState(() => !hasSeenIntro());
  const [introEnded, setIntroEnded] = useState(() => hasSeenIntro());

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
    setIntroEnded(true);
  }, []);

  // Handle URL changes, browser back/forward & popstate
  useEffect(() => {
    const handleUrlChange = () => {
      const nextRoute = resolveRouteFromLocation() || 'main';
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

  // Keep session route in sync and scroll to top on route switches (unless targeting a section)
  useEffect(() => {
    sessionStorage.setItem('sitemorph_active_route', currentRoute);
    if (!pendingSectionRef.current) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [currentRoute]);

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

  const pushUrl = useCallback((path: string) => {
    try {
      if (window.location.pathname !== path || window.location.hash) {
        window.history.pushState(null, '', path);
      }
    } catch {
      // ignore
    }
  }, []);

  const navigateToSection = useCallback(
    (sectionId: string) => {
      if (sectionId === 'home') {
        pendingSectionRef.current = null;
        sessionStorage.setItem('sitemorph_active_route', 'main');
        if (currentRoute !== 'main') {
          pushUrl('/');
          setCurrentRoute('main');
        } else if (window.location.hash) {
          pushUrl('/');
        }
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        return;
      }

      if (currentRoute !== 'main') {
        pendingSectionRef.current = sectionId;
        sessionStorage.setItem('sitemorph_active_route', 'main');
        pushUrl('/');
        setCurrentRoute('main');
        // Fallback timer in case reduced-motion skips animation callback
        setTimeout(() => {
          if (pendingSectionRef.current === sectionId) {
            scrollToElement(sectionId);
            pendingSectionRef.current = null;
          }
        }, 280);
      } else {
        scrollToElement(sectionId);
      }
    },
    [currentRoute, prefersReducedMotion, pushUrl, scrollToElement]
  );

  const handleGoToDesignServices = useCallback(() => {
    pendingSectionRef.current = null;
    sessionStorage.setItem('sitemorph_active_route', 'design-services');
    pushUrl('/design-services');
    if (currentRoute !== 'design-services') {
      setCurrentRoute('design-services');
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    const hero = document.getElementById('design-services-hero');
    if (hero) {
      hero.scrollIntoView({ behavior: 'auto', block: 'start' });
    }
    setTimeout(() => {
      window.scrollTo(0, 0);
      const h = document.getElementById('design-services-hero');
      if (h) h.scrollIntoView({ behavior: 'auto', block: 'start' });
    }, 40);
  }, [currentRoute, pushUrl]);

  const handleGoToOurWork = useCallback(() => {
    pendingSectionRef.current = null;
    sessionStorage.setItem('sitemorph_active_route', 'our-work');
    pushUrl('/our-work');
    if (currentRoute !== 'our-work') {
      setCurrentRoute('our-work');
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    setTimeout(() => {
      window.scrollTo(0, 0);
    }, 40);
  }, [currentRoute, pushUrl]);

  const handleBackToHome = useCallback(() => {
    pendingSectionRef.current = null;
    sessionStorage.setItem('sitemorph_active_route', 'main');
    pushUrl('/');
    setCurrentRoute('main');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pushUrl]);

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

  return (
    <div className="min-h-screen flex flex-col bg-[#050505] text-[#A0A0A0] relative overflow-x-clip">
      {/* Shared SVG gradient for arrow/icon strokes inside .btn-brand-outline buttons */}
      <svg aria-hidden="true" width="0" height="0" className="absolute pointer-events-none">
        <defs>
          <linearGradient id="brand-icon-gradient" x1="0" y1="0" x2="24" y2="24" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#39FF14" />
            <stop offset="28%" stopColor="#22E55E" />
            <stop offset="72%" stopColor="#00E5FF" />
            <stop offset="100%" stopColor="#1E90FF" />
          </linearGradient>
        </defs>
      </svg>

      {/* 2.1s Intro Animation Overlay (plays once per session) */}
      {showIntro && <IntroAnimation onComplete={handleIntroComplete} />}

      {/* Universal Sticky Navbar */}
      <Navbar
        isDesignServicesPage={currentRoute === 'design-services'}
        isOurWorkPage={currentRoute === 'our-work'}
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
              onAnimationComplete={() => {
                if (pendingSectionRef.current) {
                  const target = pendingSectionRef.current;
                  pendingSectionRef.current = null;
                  scrollToElement(target);
                }
              }}
            >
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
              onAnimationComplete={() => {
                window.scrollTo(0, 0);
              }}
            >
              <OurWorkPage
                onBackToHome={handleBackToHome}
                onGetWebsiteClick={handleGetWebsiteClick}
              />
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
