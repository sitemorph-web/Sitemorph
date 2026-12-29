import React, { useState } from 'react';
import { BRAND_CONFIG } from '../siteConfig';

interface SiteMorphLogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

/**
 * Placeholder Logo Component matching the SiteMorph glowing folded-ribbon "M"
 * and "Site" (white) + "Morph" (green-to-cyan gradient) wordmark.
 *
 * To swap in a real PNG/SVG logo image file later:
 * Set `BRAND_CONFIG.customLogoImageUrl = '/your-logo.png'` in `src/siteConfig.ts`.
 */
export const SiteMorphLogo: React.FC<SiteMorphLogoProps> = ({ size = 'md', className = '' }) => {
  const [imgError, setImgError] = useState(false);

  const iconSizes = {
    sm: 'w-8 h-8',
    md: 'w-9 h-9 sm:w-10 sm:h-10',
    lg: 'w-12 h-12',
  };

  const textSizes = {
    sm: 'text-lg',
    md: 'text-xl sm:text-[22px]',
    lg: 'text-2xl',
  };

  if (BRAND_CONFIG.customLogoImageUrl && !imgError) {
    return (
      <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
        <img
          src={BRAND_CONFIG.customLogoImageUrl}
          alt={`${BRAND_CONFIG.name} logo`}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className={`${iconSizes[size]} object-contain`}
        />
        <span className={`${textSizes[size]} font-extrabold tracking-tight leading-none text-brand-gradient`}>
          SiteMorph
        </span>
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none group ${className}`}>
      <span className={`relative ${iconSizes[size]} flex items-center justify-center shrink-0`}>
        {/* Subtle ambient glow behind folded M */}
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-xl bg-gradient-to-br from-[#39FF14]/25 via-[#00E5FF]/20 to-[#1E90FF]/25 blur-md opacity-80 group-hover:opacity-100 transition-opacity duration-200"
        />
        <svg
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="relative w-full h-full drop-shadow-[0_0_10px_rgba(0,229,255,0.28)]"
          role="img"
          aria-label="SiteMorph folded ribbon M mark"
        >
          <defs>
            <linearGradient id="sm-brand-grad" x1="8" y1="28" x2="56" y2="34" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#39FF14" />
              <stop offset="28%" stopColor="#22E55E" />
              <stop offset="72%" stopColor="#00E5FF" />
              <stop offset="100%" stopColor="#1E90FF" />
            </linearGradient>
          </defs>

          {/* Left straight vertical leg */}
          <path
            d="M8 14C8 10.686 10.686 8 14 8H20V52C20 54.209 18.209 56 16 56H12C9.791 56 8 54.209 8 52V14Z"
            fill="url(#sm-brand-grad)"
          />
          {/* Right straight vertical leg */}
          <path
            d="M56 14C56 10.686 53.314 8 50 8H44V52C44 54.209 45.791 56 48 56H52C54.209 56 56 54.209 56 52V14Z"
            fill="url(#sm-brand-grad)"
          />

          {/* Subtle inner ribbon fold shadow for depth */}
          <path d="M8 22L20 34V40L8 28V22Z" fill="#000000" fillOpacity="0.18" />
          <path d="M56 22L44 34V40L56 28V22Z" fill="#000000" fillOpacity="0.18" />

          {/* Center-left V fold */}
          <path
            d="M14 8L32 25.5V39L10.2 16.5C8.5 14.8 8.3 12 10 10C11.1 8.7 12.5 8 14 8Z"
            fill="url(#sm-brand-grad)"
          />
          <path
            d="M14 8L32 25.5V39L10.2 16.5C8.5 14.8 8.3 12 10 10C11.1 8.7 12.5 8 14 8Z"
            fill="#FFFFFF"
            fillOpacity="0.12"
          />

          {/* Center-right V fold */}
          <path
            d="M50 8L32 25.5V39L53.8 16.5C55.5 14.8 55.7 12 54 10C52.9 8.7 51.5 8 50 8Z"
            fill="url(#sm-brand-grad)"
          />
          <path
            d="M50 8L32 25.5V39L53.8 16.5C55.5 14.8 55.7 12 54 10C52.9 8.7 51.5 8 50 8Z"
            fill="#000000"
            fillOpacity="0.08"
          />

          {/* Specular ribbon edge highlights */}
          <path
            d="M14 8L32 25.5L50 8"
            stroke="#FFFFFF"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeOpacity="0.45"
          />
        </svg>
      </span>

      <span className={`${textSizes[size]} font-extrabold tracking-tight leading-none text-brand-gradient`}>
        SiteMorph
      </span>
    </span>
  );
};
