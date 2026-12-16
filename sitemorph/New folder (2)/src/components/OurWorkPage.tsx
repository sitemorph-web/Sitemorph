import React, { useEffect } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowLeft,
  ArrowUpRight,
  Building2,
  Coffee,
  Dumbbell,
  HeartPulse,
  Scissors,
  Sparkles,
} from 'lucide-react';
import { OUR_WORK_DEMOS, OurWorkDemo, OurWorkVisualType } from '../siteConfig';

interface OurWorkPageProps {
  onBackToHome: () => void;
}

const NicheIcon: React.FC<{ type: OurWorkVisualType }> = ({ type }) => {
  switch (type) {
    case 'gym':
      return <Dumbbell className="w-5 h-5 text-[#39FF14]" />;
    case 'clinic':
      return <HeartPulse className="w-5 h-5 text-[#00E5FF]" />;
    case 'hostel':
      return <Building2 className="w-5 h-5 text-[#22E55E]" />;
    case 'salon':
      return <Scissors className="w-5 h-5 text-[#F43F5E]" />;
    case 'cafe':
      return <Coffee className="w-5 h-5 text-[#F59E0B]" />;
  }
};

const NicheVisual: React.FC<{ demo: OurWorkDemo; prefersReducedMotion: boolean | null }> = ({
  demo,
  prefersReducedMotion,
}) => {
  switch (demo.visualType) {
    case 'gym':
      return (
        <div className="relative h-44 rounded-xl bg-gradient-to-br from-[#07110B] via-[#0A1014] to-[#05070A] border border-white/10 p-4 overflow-hidden flex flex-col justify-between select-none">
          <div
            aria-hidden="true"
            className="absolute -right-8 -top-8 w-36 h-36 rounded-full bg-[#39FF14]/14 blur-2xl pointer-events-none"
          />
          <div className="flex items-center justify-between relative z-10">
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#39FF14] font-semibold">
              Strength · Coaching
            </span>
            <span className="px-2 py-0.5 rounded bg-[#39FF14]/15 border border-[#39FF14]/30 text-[9px] font-bold text-[#39FF14]">
              LIVE SITE
            </span>
          </div>

          {/* Animated kinetic power bars */}
          <div className="flex items-end gap-2 h-16 my-auto relative z-10 px-1">
            {[42, 74, 58, 92, 66, 86, 52].map((heightPct, idx) => (
              <motion.div
                key={idx}
                initial={prefersReducedMotion ? false : { scaleY: 0.45 }}
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { scaleY: [0.55, 1, 0.65, 0.95, 0.55] }
                }
                transition={{
                  duration: 2.6,
                  repeat: Infinity,
                  delay: idx * 0.14,
                  ease: 'easeInOut',
                }}
                style={{
                  height: `${heightPct}%`,
                  transformOrigin: 'bottom',
                }}
                className="flex-1 rounded-t-md bg-gradient-to-t from-[#22E55E]/40 via-[#39FF14]/80 to-[#00E5FF]"
              />
            ))}
          </div>

          <div className="grid grid-cols-3 gap-1.5 relative z-10">
            {['Programs', 'Trainers', 'Join Now'].map((tag) => (
              <div
                key={tag}
                className="py-1 px-1.5 rounded bg-white/[0.04] border border-white/8 text-center text-[9px] font-semibold text-white/80"
              >
                {tag}
              </div>
            ))}
          </div>
        </div>
      );

    case 'clinic':
      return (
        <div className="relative h-44 rounded-xl bg-gradient-to-br from-[#061018] via-[#09121B] to-[#05070A] border border-white/10 p-4 overflow-hidden flex flex-col justify-between select-none">
          <div
            aria-hidden="true"
            className="absolute -left-6 -bottom-8 w-36 h-36 rounded-full bg-[#00E5FF]/15 blur-2xl pointer-events-none"
          />
          <div className="flex items-center justify-between relative z-10">
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#00E5FF] font-semibold">
              Care · Diagnostics
            </span>
            <span className="inline-flex items-center gap-1 text-[9px] font-bold text-[#00E5FF]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00E5FF] animate-pulse" />
              24/7 Booking
            </span>
          </div>

          {/* Animated ECG pulse SVG */}
          <div className="relative h-16 flex items-center justify-center z-10">
            <svg viewBox="0 0 240 60" className="w-full h-full overflow-visible">
              <defs>
                <linearGradient id="clinic-ecg-grad" x1="0" y1="0" x2="240" y2="0" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#1E90FF" stopOpacity="0.2" />
                  <stop offset="50%" stopColor="#00E5FF" stopOpacity="1" />
                  <stop offset="100%" stopColor="#22E55E" stopOpacity="0.9" />
                </linearGradient>
              </defs>
              <path
                d="M0 34 H55 L68 34 L76 18 L86 48 L96 8 L106 42 L114 34 H155 L164 26 L172 38 L180 34 H240"
                fill="none"
                stroke="rgba(0,229,255,0.16)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <motion.path
                d="M0 34 H55 L68 34 L76 18 L86 48 L96 8 L106 42 L114 34 H155 L164 26 L172 38 L180 34 H240"
                fill="none"
                stroke="url(#clinic-ecg-grad)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={prefersReducedMotion ? false : { pathLength: 0.25, pathOffset: 0 }}
                animate={prefersReducedMotion ? undefined : { pathOffset: [0, 1] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: 'linear' }}
              />
            </svg>
          </div>

          <div className="flex items-center justify-between gap-2 relative z-10">
            <div className="px-2.5 py-1 rounded-md bg-[#00E5FF]/12 border border-[#00E5FF]/30 text-[9px] font-bold text-[#00E5FF]">
              Book Consultation
            </div>
            <div className="text-[9px] font-medium text-white/70">Doctors · Slots · Lab</div>
          </div>
        </div>
      );

    case 'hostel':
      return (
        <div className="relative h-44 rounded-xl bg-gradient-to-br from-[#07120E] via-[#0B1218] to-[#05070A] border border-white/10 p-4 overflow-hidden flex flex-col justify-between select-none">
          <div
            aria-hidden="true"
            className="absolute right-0 bottom-0 w-36 h-36 rounded-full bg-[#22E55E]/14 blur-2xl pointer-events-none"
          />
          <div className="flex items-center justify-between relative z-10">
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#22E55E] font-semibold">
              Modern Coliving
            </span>
            <span className="px-2 py-0.5 rounded bg-[#22E55E]/15 border border-[#22E55E]/30 text-[9px] font-bold text-[#22E55E]">
              Rooms Open
            </span>
          </div>

          {/* Architectural room & floor grid visual */}
          <div className="grid grid-cols-3 gap-2 my-auto relative z-10">
            {[
              { room: 'Single', detail: 'AC · Wi-Fi' },
              { room: 'Twin', detail: 'Meals Incl.' },
              { room: 'Studio', detail: 'Balcony' },
            ].map((item, idx) => (
              <motion.div
                key={item.room}
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { y: [0, -3, 0] }
                }
                transition={{ duration: 3, repeat: Infinity, delay: idx * 0.35, ease: 'easeInOut' }}
                className="p-2 rounded-lg bg-white/[0.04] border border-white/12 flex flex-col justify-between h-16"
              >
                <span className="w-4 h-1 rounded-full bg-gradient-to-r from-[#22E55E] to-[#00E5FF]" />
                <div>
                  <p className="text-[10px] font-bold text-white leading-tight">{item.room}</p>
                  <p className="text-[8px] text-white/60 mt-0.5">{item.detail}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="flex items-center justify-between text-[9px] text-white/75 relative z-10">
            <span>24×7 Security · High-Speed Wi-Fi</span>
            <span className="text-[#22E55E] font-bold">Schedule Visit</span>
          </div>
        </div>
      );

    case 'salon':
      return (
        <div className="relative h-44 rounded-xl bg-gradient-to-br from-[#160A11] via-[#100B14] to-[#05070A] border border-white/10 p-4 overflow-hidden flex flex-col justify-between select-none">
          <div
            aria-hidden="true"
            className="absolute -right-6 top-2 w-36 h-36 rounded-full bg-[#F43F5E]/16 blur-2xl pointer-events-none"
          />
          <div className="flex items-center justify-between relative z-10">
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#FB7185] font-semibold">
              Studio &amp; Spa
            </span>
            <Sparkles className="w-3.5 h-3.5 text-[#FB7185]" />
          </div>

          {/* Editorial luxury beauty cards */}
          <div className="relative my-auto z-10 flex items-center gap-2.5">
            <motion.div
              animate={prefersReducedMotion ? undefined : { rotate: [0, 3, 0, -3, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#F43F5E]/30 to-[#00E5FF]/20 border border-[#F43F5E]/40 flex items-center justify-center shrink-0"
            >
              <Scissors className="w-6 h-6 text-white" />
            </motion.div>
            <div className="flex-1 space-y-1.5">
              <div className="h-2.5 w-3/4 rounded-full bg-gradient-to-r from-[#F43F5E]/80 to-[#00E5FF]/70" />
              <div className="h-2 w-full rounded-full bg-white/12" />
              <div className="flex gap-1.5 pt-1">
                <span className="px-2 py-0.5 rounded bg-white/[0.06] border border-white/10 text-[8px] font-semibold text-white/85">
                  Hair
                </span>
                <span className="px-2 py-0.5 rounded bg-white/[0.06] border border-white/10 text-[8px] font-semibold text-white/85">
                  Skin
                </span>
                <span className="px-2 py-0.5 rounded bg-white/[0.06] border border-white/10 text-[8px] font-semibold text-white/85">
                  Bridal
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-[9px] text-white/75 relative z-10">
            <span>Curated Lookbook &amp; Pricing</span>
            <span className="text-[#FB7185] font-bold">Reserve Slot</span>
          </div>
        </div>
      );

    case 'cafe':
      return (
        <div className="relative h-44 rounded-xl bg-gradient-to-br from-[#161007] via-[#100D08] to-[#05070A] border border-white/10 p-4 overflow-hidden flex flex-col justify-between select-none">
          <div
            aria-hidden="true"
            className="absolute -left-6 top-0 w-36 h-36 rounded-full bg-[#F59E0B]/15 blur-2xl pointer-events-none"
          />
          <div className="flex items-center justify-between relative z-10">
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#FBBF24] font-semibold">
              Artisan Menu · Kitchen
            </span>
            <span className="px-2 py-0.5 rounded bg-[#F59E0B]/15 border border-[#F59E0B]/30 text-[9px] font-bold text-[#FBBF24]">
              Fresh Daily
            </span>
          </div>

          {/* Animated rising steam & menu preview */}
          <div className="flex items-center gap-3 my-auto relative z-10">
            <div className="relative w-14 h-14 rounded-xl bg-[#F59E0B]/10 border border-[#F59E0B]/30 flex flex-col items-center justify-center shrink-0">
              <div className="flex gap-1 mb-0.5">
                {[0, 1, 2].map((s) => (
                  <motion.span
                    key={s}
                    animate={
                      prefersReducedMotion
                        ? undefined
                        : { y: [0, -4, 0], opacity: [0.3, 1, 0.3] }
                    }
                    transition={{ duration: 1.8, repeat: Infinity, delay: s * 0.25 }}
                    className="w-0.5 h-2 rounded-full bg-[#FBBF24]"
                  />
                ))}
              </div>
              <Coffee className="w-5 h-5 text-[#FBBF24]" />
            </div>

            <div className="flex-1 space-y-1.5">
              <div className="flex items-center justify-between text-[9px] text-white/90 font-semibold border-b border-white/10 pb-1">
                <span>Signature Brews</span>
                <span className="text-[#FBBF24]">Menu →</span>
              </div>
              <div className="flex items-center justify-between text-[9px] text-white/75">
                <span>All-Day Kitchen</span>
                <span className="text-[#22E55E]">Open</span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-[9px] text-white/75 relative z-10">
            <span>Table Reservations &amp; Specials</span>
            <span className="text-[#FBBF24] font-bold">Explore Menu</span>
          </div>
        </div>
      );
  }
};

export const OurWorkPage: React.FC<OurWorkPageProps> = ({ onBackToHome }) => {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, []);

  const handleOpenDemo = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div id="our-work-page" className="pt-24 sm:pt-28 pb-20 sm:pb-24 relative overflow-hidden">
      {/* Subtle background glow matching main site */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[480px] bg-radial from-[#00E5FF]/10 via-[#22E55E]/5 to-transparent blur-3xl pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12 sm:space-y-14">
        {/* Top Back to Home & Heading */}
        <div className="space-y-6">
          <button
            type="button"
            onClick={onBackToHome}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#00E5FF] hover:text-[#22E55E] transition-colors cursor-pointer group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            <span>Back to Home</span>
          </button>

          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-xs font-semibold">
              <span className="w-2 h-2 rounded-full bg-[#22E55E]" />
              <span className="text-white">Live Website Showcase</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-tight leading-[1.08] text-white">
              Our <span className="text-brand-gradient">Work</span>
            </h1>

            <div className="w-16 h-[2px] bg-gradient-to-r from-[#39FF14] to-[#00E5FF] rounded-full" />

            <p className="text-base sm:text-lg text-[#A0A0A0] leading-relaxed max-w-2xl">
              Explore custom, mobile-first websites tailored for different industries. Select any project below to experience the live site in a new tab.
            </p>
          </div>
        </div>

        {/* 5 Animated Niche Blocks:
            - Laptop (lg): 3 blocks on row 1, 2 centered below (6-col grid, each col-span-2, 4th starts at col-start-2)
            - Mobile: 1 block per row, full-width button */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
          {OUR_WORK_DEMOS.map((demo, idx) => {
            const total = OUR_WORK_DEMOS.length;
            const remainder = total % 3;
            const isSecondRowOfTwoStart = remainder === 2 && idx === total - 2;
            const isSingleRemainderLast = remainder === 1 && idx === total - 1;

            const spanClass = isSecondRowOfTwoStart
              ? 'lg:col-span-2 lg:col-start-2'
              : isSingleRemainderLast
              ? 'lg:col-span-2 lg:col-start-3'
              : 'lg:col-span-2';

            return (
              <motion.article
                key={demo.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.42,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={prefersReducedMotion ? undefined : { y: -6 }}
                className={`${spanClass} group relative rounded-2xl p-[1.5px] overflow-hidden bg-white/10 transition-shadow duration-300 hover:shadow-[0_18px_48px_-14px_rgba(0,229,255,0.28),0_0_24px_-8px_rgba(57,255,20,0.22)]`}
              >
                {/* Animated gradient border layer */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-[120%] opacity-45 group-hover:opacity-100 transition-opacity duration-300 bg-[conic-gradient(from_0deg,transparent_0deg,#39FF14_65deg,#22E55E_110deg,#00E5FF_175deg,#1E90FF_225deg,transparent_280deg)] animate-[spin_6s_linear_infinite]"
                />

                {/* Card inner surface */}
                <div className="relative z-10 h-full rounded-[15px] bg-[#090C10] p-5 sm:p-6 flex flex-col justify-between gap-5">
                  <div className="space-y-4">
                    {/* Unique Visual */}
                    <NicheVisual demo={demo} prefersReducedMotion={prefersReducedMotion} />

                    {/* Unique Icon + Title */}
                    <div className="flex items-start gap-3 pt-1">
                      <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/12 group-hover:border-[#00E5FF]/50 flex items-center justify-center shrink-0 transition-colors">
                        <NicheIcon type={demo.visualType} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-[#00E5FF]">
                          {demo.nicheTag}
                        </p>
                        <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight mt-0.5">
                          {demo.title}
                        </h2>
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-[#A0A0A0] leading-relaxed">
                      {demo.summary}
                    </p>
                  </div>

                  {/* Single full-width real <button> opening URL in new tab */}
                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={() => handleOpenDemo(demo.url)}
                      className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-bold btn-brand-outline cursor-pointer whitespace-nowrap"
                    >
                      <span className="text-brand-gradient">{demo.buttonLabel}</span>
                      <ArrowUpRight className="w-4 h-4 stroke-[2.5] text-[#00E5FF]" />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </div>
  );
};
