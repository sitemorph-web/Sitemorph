import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Coffee, Scissors, Sparkles } from 'lucide-react';
import type { OurWorkVisualType } from '../siteConfig';

const GYM_BARS = [
  { min: 32, mid: 68, max: 52, duration: 2.1, delay: 0.0 },
  { min: 48, mid: 82, max: 60, duration: 1.85, delay: 0.18 },
  { min: 40, mid: 72, max: 46, duration: 2.25, delay: 0.36 },
  { min: 56, mid: 94, max: 64, duration: 1.75, delay: 0.12 },
  { min: 34, mid: 66, max: 44, duration: 2.15, delay: 0.44 },
  { min: 46, mid: 84, max: 54, duration: 1.95, delay: 0.24 },
  { min: 30, mid: 62, max: 38, duration: 2.3, delay: 0.52 },
];

const GYM_TAGS = ['Programs', 'Trainers', 'Join Now'] as const;

const GymVisual: React.FC<{ reduced: boolean }> = ({ reduced }) => (
  <div className="relative h-[196px] sm:h-[208px] w-full rounded-xl bg-[#050807] border border-white/[0.08] overflow-hidden p-4 flex flex-col justify-between select-none">
    {/* Ambient green glow */}
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-6 bottom-6 h-24 rounded-full bg-[#22E55E]/15 blur-2xl"
    />

    {/* Top header */}
    <div className="relative z-10 flex items-center justify-between gap-2">
      <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#39FF14]/90">
        Strength &middot; Coaching
      </span>
      <span className="inline-flex items-center px-2 py-0.5 rounded bg-[#22E55E]/12 border border-[#22E55E]/30 text-[9px] font-bold uppercase tracking-[0.12em] text-[#39FF14]">
        Live Site
      </span>
    </div>

    {/* Animated strength / equalizer bars */}
    <div className="relative z-10 flex items-end justify-between gap-2 h-[78px] px-0.5 my-1">
      {GYM_BARS.map((bar, idx) => (
        <div
          key={idx}
          className="relative flex-1 h-full flex items-end overflow-hidden rounded-t-md bg-white/[0.03]"
        >
          <motion.div
            className="w-full rounded-t-md"
            style={{
              background:
                'linear-gradient(180deg, #00E5FF 0%, #39FF14 48%, #0E3B22 100%)',
              boxShadow: '0 0 14px rgba(57, 255, 20, 0.25)',
              height: `${bar.mid}%`,
              transformOrigin: 'bottom',
            }}
            animate={
              reduced
                ? undefined
                : {
                    scaleY: [bar.min / bar.mid, 1, bar.max / bar.mid, bar.min / bar.mid],
                    opacity: [0.82, 1, 0.9, 0.82],
                  }
            }
            transition={{
              duration: bar.duration,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: bar.delay,
            }}
          />
        </div>
      ))}
    </div>

    {/* Bottom tags with subtle synchronized pulse */}
    <div className="relative z-10 grid grid-cols-3 gap-2">
      {GYM_TAGS.map((tag, idx) => (
        <motion.div
          key={tag}
          className="text-center py-1.5 px-2 rounded-md border border-white/[0.09] bg-white/[0.04] text-[10px] font-medium text-[#D1D5DB]"
          animate={
            reduced
              ? undefined
              : {
                  borderColor: [
                    'rgba(255,255,255,0.09)',
                    'rgba(57,255,20,0.38)',
                    'rgba(255,255,255,0.09)',
                  ],
                  color: ['#D1D5DB', '#FFFFFF', '#D1D5DB'],
                }
          }
          transition={{
            duration: 3.6,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: idx * 1.2,
          }}
        >
          {tag}
        </motion.div>
      ))}
    </div>
  </div>
);

const ECG_PATH =
  'M 0 42 L 74 42 L 86 42 L 94 26 L 103 58 L 113 10 L 123 64 L 132 34 L 141 48 L 150 42 L 240 42';

const ClinicVisual: React.FC<{ reduced: boolean }> = ({ reduced }) => (
  <div className="relative h-[196px] sm:h-[208px] w-full rounded-xl bg-[#04090D] border border-white/[0.08] overflow-hidden p-4 flex flex-col justify-between select-none">
    {/* Soft cyan radial core glow */}
    <div
      aria-hidden="true"
      className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-28 rounded-full bg-[#00E5FF]/14 blur-2xl"
    />

    {/* Top header */}
    <div className="relative z-10 flex items-center justify-between gap-2">
      <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#00E5FF]/90">
        Care &middot; Diagnostics
      </span>
      <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-[#00E5FF]">
        <motion.span
          className="w-1.5 h-1.5 rounded-full bg-[#00E5FF]"
          animate={reduced ? undefined : { opacity: [0.35, 1, 0.35], scale: [0.9, 1.25, 0.9] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        />
        24/7 Booking
      </span>
    </div>

    {/* Animated ECG Heartbeat Waveform */}
    <div className="relative z-10 flex items-center justify-center h-[84px]">
      <svg
        viewBox="0 0 240 84"
        fill="none"
        className="w-full h-full overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <filter id="ecg-glow" x="-20%" y="-40%" width="140%" height="180%">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <linearGradient id="ecg-line-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.1" />
            <stop offset="45%" stopColor="#00E5FF" stopOpacity="1" />
            <stop offset="65%" stopColor="#38BDF8" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#00E5FF" stopOpacity="0.1" />
          </linearGradient>
        </defs>

        {/* Faint base trace */}
        <path
          d={ECG_PATH}
          stroke="rgba(0, 229, 255, 0.16)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Animated sweeping glowing heartbeat pulse */}
        <motion.path
          d={ECG_PATH}
          pathLength={100}
          stroke="url(#ecg-line-grad)"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#ecg-glow)"
          strokeDasharray={reduced ? '100 0' : '38 100'}
          initial={reduced ? { strokeDashoffset: 0 } : { strokeDashoffset: 38 }}
          animate={
            reduced
              ? undefined
              : {
                  strokeDashoffset: [38, -100],
                }
          }
          transition={{
            duration: 2.3,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      </svg>
    </div>

    {/* Bottom row */}
    <div className="relative z-10 flex items-center justify-between gap-2">
      <motion.span
        className="inline-flex items-center px-3 py-1 rounded-md bg-[#00E5FF]/15 border border-[#00E5FF]/30 text-[10px] font-semibold text-[#38BDF8]"
        animate={
          reduced
            ? undefined
            : {
                boxShadow: [
                  '0 0 0 rgba(0,229,255,0)',
                  '0 0 14px rgba(0,229,255,0.28)',
                  '0 0 0 rgba(0,229,255,0)',
                ],
              }
        }
        transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
      >
        Book Consultation
      </motion.span>
      <span className="text-[10px] font-medium text-[#9CA3AF]">
        Doctors &middot; Slots &middot; Lab
      </span>
    </div>
  </div>
);

const HOSTEL_TIERS = [
  { name: 'Single', meta: 'AC • Wi-Fi' },
  { name: 'Twin', meta: 'Meals Incl.' },
  { name: 'Studio', meta: 'Balcony' },
] as const;

const HostelVisual: React.FC<{ reduced: boolean }> = ({ reduced }) => (
  <div className="relative h-[196px] sm:h-[208px] w-full rounded-xl bg-[#050908] border border-white/[0.08] overflow-hidden p-4 flex flex-col justify-between select-none">
    {/* Soft emerald ambient glow */}
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -top-6 right-4 w-44 h-28 rounded-full bg-[#22E55E]/12 blur-2xl"
    />

    {/* Top header */}
    <div className="relative z-10 flex items-center justify-between gap-2">
      <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#22E55E]/90">
        Modern Coliving
      </span>
      <span className="inline-flex items-center px-2 py-0.5 rounded bg-[#22E55E]/10 border border-[#22E55E]/25 text-[9px] font-semibold text-[#22E55E]">
        Rooms Open
      </span>
    </div>

    {/* 3 Room tier cards with sequential animated highlight */}
    <div className="relative z-10 grid grid-cols-3 gap-2 my-1">
      {HOSTEL_TIERS.map((tier, idx) => (
        <motion.div
          key={tier.name}
          className="rounded-lg border border-white/[0.09] bg-white/[0.03] px-2.5 py-3 flex flex-col justify-between min-h-[78px]"
          animate={
            reduced
              ? undefined
              : {
                  y: [0, -4, 0, 0],
                  borderColor: [
                    'rgba(255,255,255,0.09)',
                    'rgba(34,229,94,0.48)',
                    'rgba(255,255,255,0.09)',
                    'rgba(255,255,255,0.09)',
                  ],
                  backgroundColor: [
                    'rgba(255,255,255,0.03)',
                    'rgba(34,229,94,0.08)',
                    'rgba(255,255,255,0.03)',
                    'rgba(255,255,255,0.03)',
                  ],
                }
          }
          transition={{
            duration: 4.5,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: idx * 1.5,
          }}
        >
          <motion.span
            className="w-5 h-1 rounded-full bg-gradient-to-r from-[#22E55E] to-[#00E5FF]"
            animate={
              reduced
                ? undefined
                : {
                    width: ['16px', '28px', '16px', '16px'],
                    opacity: [0.6, 1, 0.6, 0.6],
                  }
            }
            transition={{
              duration: 4.5,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: idx * 1.5,
            }}
          />
          <div className="space-y-0.5 pt-3">
            <p className="text-[11px] font-bold text-white leading-tight">{tier.name}</p>
            <p className="text-[9px] text-[#9CA3AF] leading-tight whitespace-nowrap">{tier.meta}</p>
          </div>
        </motion.div>
      ))}
    </div>

    {/* Bottom footer row */}
    <div className="relative z-10 flex items-center justify-between gap-2 text-[10px]">
      <span className="text-[#9CA3AF] truncate">24x7 Security &middot; High-Speed Wi-Fi</span>
      <span className="text-[#22E55E] font-semibold shrink-0">Schedule Visit</span>
    </div>
  </div>
);

const SALON_TAGS = ['Hair', 'Skin', 'Bridal'] as const;

const SalonVisual: React.FC<{ reduced: boolean }> = ({ reduced }) => (
  <div className="relative h-[196px] sm:h-[208px] w-full rounded-xl bg-[#090609] border border-white/[0.08] overflow-hidden p-4 flex flex-col justify-between select-none">
    {/* Soft rose radial glow */}
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -top-8 -left-6 w-48 h-32 rounded-full bg-[#FB7185]/16 blur-2xl"
    />

    {/* Top header */}
    <div className="relative z-10 flex items-center justify-between gap-2">
      <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#FB7185]/90">
        Studio &amp; Spa
      </span>
      <motion.div
        animate={reduced ? undefined : { rotate: [0, 14, -10, 0], scale: [1, 1.15, 1] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
      >
        <Sparkles className="w-3.5 h-3.5 text-[#FB7185]" />
      </motion.div>
    </div>

    {/* Center icon + animated progress bars + category chips */}
    <div className="relative z-10 flex items-center gap-3.5 my-1">
      <motion.div
        className="w-14 h-14 rounded-2xl bg-[#FB7185]/10 border border-[#FB7185]/28 flex items-center justify-center shrink-0"
        animate={
          reduced
            ? undefined
            : {
                boxShadow: [
                  '0 0 0 rgba(251,113,133,0)',
                  '0 0 22px rgba(251,113,133,0.22)',
                  '0 0 0 rgba(251,113,133,0)',
                ],
              }
        }
        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <motion.div
          animate={reduced ? undefined : { rotate: [-6, 8, -6] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Scissors className="w-6 h-6 text-[#F8FAFC]/90" />
        </motion.div>
      </motion.div>

      <div className="flex-1 min-w-0 space-y-2.5">
        {/* Animated gradient slider bars */}
        <div className="space-y-1.5">
          <div className="h-2.5 w-full rounded-full bg-white/[0.06] overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{
                background: 'linear-gradient(90deg, #FB7185 0%, #EC4899 48%, #38BDF8 100%)',
              }}
              animate={reduced ? { width: '76%' } : { width: ['44%', '88%', '62%', '44%'] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
            />
          </div>
          <div className="h-2 w-full rounded-full bg-white/[0.05] overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-[#FB7185]/45 to-white/25"
              animate={reduced ? { width: '88%' } : { width: ['82%', '56%', '94%', '82%'] }}
              transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
            />
          </div>
        </div>

        {/* Category chips */}
        <div className="flex items-center gap-1.5">
          {SALON_TAGS.map((tag, idx) => (
            <motion.span
              key={tag}
              className="px-2.5 py-0.5 rounded bg-white/[0.05] border border-white/[0.09] text-[10px] font-medium text-[#D1D5DB]"
              animate={
                reduced
                  ? undefined
                  : {
                      borderColor: [
                        'rgba(255,255,255,0.09)',
                        'rgba(251,113,133,0.45)',
                        'rgba(255,255,255,0.09)',
                      ],
                      color: ['#D1D5DB', '#FFF1F2', '#D1D5DB'],
                    }
              }
              transition={{
                duration: 3.6,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: idx * 1.2,
              }}
            >
              {tag}
            </motion.span>
          ))}
        </div>
      </div>
    </div>

    {/* Bottom footer row */}
    <div className="relative z-10 flex items-center justify-between gap-2 text-[10px]">
      <span className="text-[#9CA3AF]">Curated Lookbook &amp; Pricing</span>
      <span className="text-[#FB7185] font-semibold shrink-0">Reserve Slot</span>
    </div>
  </div>
);

const CafeVisual: React.FC<{ reduced: boolean }> = ({ reduced }) => (
  <div className="relative h-[196px] sm:h-[208px] w-full rounded-xl bg-[#090703] border border-white/[0.08] overflow-hidden p-4 flex flex-col justify-between select-none">
    {/* Warm amber ambient glow */}
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -top-6 -left-4 w-48 h-32 rounded-full bg-[#F59E0B]/14 blur-2xl"
    />

    {/* Top header */}
    <div className="relative z-10 flex items-center justify-between gap-2">
      <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#F59E0B]/95">
        Artisan Menu &middot; Kitchen
      </span>
      <span className="inline-flex items-center px-2 py-0.5 rounded bg-[#F59E0B]/10 border border-[#F59E0B]/28 text-[9px] font-semibold text-[#FBBF24]">
        Fresh Daily
      </span>
    </div>

    {/* Center coffee icon with animated steam + live menu rows */}
    <div className="relative z-10 flex items-center gap-3.5 my-1">
      <div className="relative w-14 h-14 rounded-2xl bg-[#F59E0B]/10 border border-[#F59E0B]/28 flex items-center justify-center shrink-0">
        {/* Subtle rising steam wisps */}
        {!reduced && (
          <div className="pointer-events-none absolute top-1.5 flex gap-1.5" aria-hidden="true">
            {[0, 0.55].map((delay, i) => (
              <motion.span
                key={i}
                className="w-[2px] h-2 rounded-full bg-[#FBBF24]/70"
                animate={{ y: [2, -5], opacity: [0, 0.85, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut', delay }}
              />
            ))}
          </div>
        )}
        <motion.div
          animate={reduced ? undefined : { y: [0, -1.5, 0] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Coffee className="w-6 h-6 text-[#FBBF24]" />
        </motion.div>
      </div>

      <div className="flex-1 min-w-0">
        <motion.div
          className="flex items-center justify-between gap-2 py-2 border-b border-white/[0.08]"
          animate={
            reduced
              ? undefined
              : {
                  borderColor: [
                    'rgba(255,255,255,0.08)',
                    'rgba(245,158,11,0.4)',
                    'rgba(255,255,255,0.08)',
                  ],
                }
          }
          transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <span className="text-[11px] font-bold text-white truncate">Signature Brews</span>
          <motion.span
            className="text-[10px] font-semibold text-[#FBBF24] shrink-0"
            animate={reduced ? undefined : { x: [0, 3, 0] }}
            transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
          >
            Menu &rarr;
          </motion.span>
        </motion.div>

        <div className="flex items-center justify-between gap-2 py-2">
          <span className="text-[11px] font-medium text-[#A3A3A3] truncate">All-Day Kitchen</span>
          <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-[#22E55E] shrink-0">
            <motion.span
              className="w-1.5 h-1.5 rounded-full bg-[#22E55E]"
              animate={reduced ? undefined : { opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            />
            Open
          </span>
        </div>
      </div>
    </div>

    {/* Bottom footer row */}
    <div className="relative z-10 flex items-center justify-between gap-2 text-[10px]">
      <span className="text-[#9CA3AF]">Table Reservations &amp; Specials</span>
      <span className="text-[#F59E0B] font-semibold shrink-0">Explore Menu</span>
    </div>
  </div>
);

interface OurWorkVisualProps {
  visualType: OurWorkVisualType;
}

export const OurWorkVisual: React.FC<OurWorkVisualProps> = ({ visualType }) => {
  const prefersReducedMotion = useReducedMotion() ?? false;

  switch (visualType) {
    case 'gym':
      return <GymVisual reduced={prefersReducedMotion} />;
    case 'clinic':
      return <ClinicVisual reduced={prefersReducedMotion} />;
    case 'hostel':
      return <HostelVisual reduced={prefersReducedMotion} />;
    case 'salon':
      return <SalonVisual reduced={prefersReducedMotion} />;
    case 'cafe':
      return <CafeVisual reduced={prefersReducedMotion} />;
  }
};
