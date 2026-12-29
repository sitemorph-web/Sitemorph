import React, { useEffect } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Building2,
  Coffee,
  Dumbbell,
  HeartPulse,
  Scissors,
} from 'lucide-react';
import { OUR_WORK_DEMOS, OurWorkIconName } from '../siteConfig';
import { OurWorkVisual } from './OurWorkVisuals';

interface OurWorkPageProps {
  onBackToHome: () => void;
  onGetWebsiteClick: () => void;
}

const renderNicheIcon = (iconName: OurWorkIconName, accentHex: string) => {
  const cls = 'w-5 h-5';
  const style = { color: accentHex };
  switch (iconName) {
    case 'dumbbell':
      return <Dumbbell className={cls} style={style} />;
    case 'heartPulse':
      return <HeartPulse className={cls} style={style} />;
    case 'building':
      return <Building2 className={cls} style={style} />;
    case 'scissors':
      return <Scissors className={cls} style={style} />;
    case 'coffee':
      return <Coffee className={cls} style={style} />;
  }
};

export const OurWorkPage: React.FC<OurWorkPageProps> = ({
  onBackToHome,
  onGetWebsiteClick,
}) => {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    const t = setTimeout(() => window.scrollTo(0, 0), 40);
    return () => clearTimeout(t);
  }, []);

  const handleOpenDemo = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div id="our-work-hero" className="relative pt-24 sm:pt-28 pb-20 sm:pb-24 overflow-hidden scroll-mt-24">
      {/* Subtle ambient hero glow matching main SiteMorph theme */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[460px] bg-radial from-[#00E5FF]/12 via-[#22E55E]/6 to-transparent blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12 sm:space-y-14">
        {/* Back to Home + Showcase Badge + Heading */}
        <div className="space-y-5">
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onBackToHome}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#00E5FF] hover:text-[#22E55E] transition-colors cursor-pointer group"
            >
              <ArrowLeft className="w-4 h-4 transition-transform duration-150 group-hover:-translate-x-1" />
              <span>Back to Home</span>
            </button>

            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0A1110]/90 border border-white/[0.12] text-xs font-semibold text-[#E5E7EB]">
              <span className="w-2 h-2 rounded-full bg-[#39FF14]" />
              Live Website Showcase
            </span>
          </div>

          <div className="max-w-2xl space-y-4">
            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight leading-[1.08] text-white"
            >
              Our <span className="text-brand-gradient">Work</span>
            </motion.h1>

            <div className="w-16 h-[2px] bg-gradient-to-r from-[#39FF14] to-[#00E5FF] rounded-full" />

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="text-base sm:text-lg text-[#A0A0A0] leading-relaxed"
            >
              Explore custom, mobile-first websites tailored for different industries. Select any
              project below to experience the live site in a new tab.
            </motion.p>
          </div>
        </div>

        {/* Niche Showcase Grid: 1 col mobile, 2 cols tablet, 3 + 2 centered on laptop */}
        <div className="flex flex-wrap justify-center gap-6">
          {OUR_WORK_DEMOS.map((demo, index) => (
            <motion.article
              key={demo.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.45,
                delay: index * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="our-work-card-border w-full md:w-[calc(50%-0.75rem)] lg:w-[calc(33.333333%-1rem)] hover:-translate-y-1.5 group"
            >
              <div className="h-full rounded-[calc(1.25rem-1.5px)] bg-[#070B0E]/96 backdrop-blur-xl p-4 sm:p-5 flex flex-col justify-between gap-5">
                <div className="space-y-5">
                  {/* Live Animated Industry Preview */}
                  <OurWorkVisual visualType={demo.visualType} />

                  {/* Icon + Category + Title */}
                  <div className="flex items-center gap-3.5">
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105"
                      style={{
                        backgroundColor: `${demo.accentHex}14`,
                        border: `1px solid ${demo.accentHex}38`,
                      }}
                    >
                      {renderNicheIcon(demo.iconName, demo.accentHex)}
                    </div>
                    <div className="min-w-0 space-y-0.5">
                      <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#00E5FF]">
                        {demo.category}
                      </p>
                      <h2 className="text-xl font-extrabold text-white tracking-tight leading-snug">
                        {demo.title}
                      </h2>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-[#A0A0A0] leading-relaxed">
                    {demo.description}
                  </p>
                </div>

                {/* Single Real <button> opening demo safely in a new tab (URL never shown as text) */}
                <button
                  type="button"
                  onClick={() => handleOpenDemo(demo.url)}
                  className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-bold btn-brand-outline transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF]"
                >
                  <span className="text-brand-gradient font-bold">{demo.buttonLabel}</span>
                  <ArrowUpRight className="w-4 h-4 stroke-[2.5] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Bottom CTA Strip */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="rounded-2xl glass-surface p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5"
        >
          <div className="space-y-1.5">
            <h3 className="text-lg sm:text-xl font-extrabold text-white">
              Want a custom website built for your business?
            </h3>
            <p className="text-sm text-[#A0A0A0]">
              Every SiteMorph website includes a free .com domain and 1 year of dedicated support.
            </p>
          </div>
          <button
            type="button"
            onClick={onGetWebsiteClick}
            className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-bold btn-brand-outline hover:-translate-y-0.5 transition-all duration-150 whitespace-nowrap cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF]"
          >
            <span className="text-brand-gradient font-bold">Get Your Website</span>
            <ArrowRight className="w-4 h-4 stroke-[2.5]" />
          </button>
        </motion.div>
      </div>
    </div>
  );
};
