import { useState } from 'react';
import { CommunityFaithSection } from './CommunityFaithSection';
import { ThreePillarsSection } from './ThreePillarsSection';

function getPrefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Single continuous dark stage wrapper containing both "A Community United by Faith."
 * and "INTRODUCING OUR THREE PILLARS" over one shared monochrome background
 * without seams, borders, or restarted light waves.
 */
export function CommunityAndPillarsStage({ welcome, threePillars }) {
  const [reducedMotion] = useState(getPrefersReducedMotion);

  return (
    <div className="relative w-full overflow-hidden bg-brand-black text-brand-white">
      {/* Shared Continuous Ambient Lighting Behind Both Sections */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background: [
            'radial-gradient(ellipse 64% 38% at 54% 25%, rgba(255,255,255,0.065) 0%, rgba(255,255,255,0.022) 44%, rgba(0,0,0,0) 76%)',
            'radial-gradient(ellipse 68% 40% at 50% 76%, rgba(255,255,255,0.055) 0%, rgba(255,255,255,0.02) 48%, rgba(0,0,0,0) 78%)',
          ].join(', '),
        }}
      />

      {/* Shared Top-Left Curved Silver-White Light Wave */}
      <svg
        aria-hidden="true"
        viewBox="0 0 600 320"
        fill="none"
        preserveAspectRatio="none"
        className={`pointer-events-none absolute -top-2 -left-2 z-0 h-[145px] w-[270px] sm:h-[190px] sm:w-[380px] lg:h-[235px] lg:w-[490px] xl:h-[260px] xl:w-[540px] ${
          reducedMotion ? '' : 'animate-wave-float-tl'
        }`}
      >
        <defs>
          <linearGradient id="stage-wave-tl-stroke-1" x1="0%" y1="68%" x2="88%" y2="0%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.22" />
            <stop offset="30%" stopColor="#ffffff" stopOpacity="0.9" />
            <stop offset="72%" stopColor="#d4d4d4" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.06" />
          </linearGradient>
          <linearGradient id="stage-wave-tl-stroke-2" x1="0%" y1="38%" x2="82%" y2="5%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.32" />
            <stop offset="40%" stopColor="#ffffff" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="stage-wave-tl-ribbon" x1="10%" y1="70%" x2="80%" y2="0%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.02" />
            <stop offset="40%" stopColor="#ffffff" stopOpacity="0.17" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="stage-wave-tl-glint" cx="22%" cy="32%" r="22%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.72" />
            <stop offset="45%" stopColor="#ffffff" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>
        </defs>
        <path
          d="M -10 148 C 75 95, 130 58, 228 66 C 305 72, 378 36, 442 -10 L 340 -10 C 265 48, 175 18, 86 58 C 44 77, 15 90, -10 92 Z"
          fill="url(#stage-wave-tl-ribbon)"
        />
        <ellipse cx="132" cy="100" rx="92" ry="34" fill="url(#stage-wave-tl-glint)" />
        <path
          d="M -12 158 C 68 106, 128 52, 224 68 C 304 82, 368 42, 438 -12"
          stroke="url(#stage-wave-tl-stroke-1)"
          strokeWidth="1.7"
        />
        <path
          d="M -12 104 C 82 76, 148 118, 232 102 C 306 88, 342 36, 362 -12"
          stroke="url(#stage-wave-tl-stroke-2)"
          strokeWidth="1.15"
        />
      </svg>

      {/* Shared Faint Oversized Serif "W" Watermark in Upper-Right */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute top-2 right-4 z-0 sm:top-4 sm:right-8 lg:top-6 lg:right-12"
      >
        <span className="block font-serif text-[7.5rem] font-bold leading-none tracking-tight text-brand-white/[0.055] sm:text-[10.5rem] lg:text-[13.5rem] xl:text-[15.5rem]">
          W
        </span>
      </div>

      {/* Shared Bottom-Right Curved Silver-White Light Wave */}
      <svg
        aria-hidden="true"
        viewBox="0 0 680 340"
        fill="none"
        preserveAspectRatio="none"
        className={`pointer-events-none absolute -right-2 -bottom-2 z-0 h-[155px] w-[290px] sm:h-[210px] sm:w-[440px] lg:h-[250px] lg:w-[560px] xl:h-[280px] xl:w-[640px] ${
          reducedMotion ? '' : 'animate-wave-float-br'
        }`}
      >
        <defs>
          <linearGradient id="stage-wave-br-stroke-1" x1="15%" y1="95%" x2="96%" y2="25%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.08" />
            <stop offset="48%" stopColor="#e5e5e5" stopOpacity="0.68" />
            <stop offset="70%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.24" />
          </linearGradient>
          <linearGradient id="stage-wave-br-stroke-2" x1="5%" y1="100%" x2="98%" y2="62%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.12" />
            <stop offset="52%" stopColor="#ffffff" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.22" />
          </linearGradient>
          <linearGradient id="stage-wave-br-ribbon" x1="18%" y1="100%" x2="96%" y2="42%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="48%" stopColor="#ffffff" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.02" />
          </linearGradient>
          <radialGradient id="stage-wave-br-glint" cx="68%" cy="68%" r="24%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.78" />
            <stop offset="45%" stopColor="#ffffff" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>
        </defs>
        <path
          d="M 130 350 C 235 280, 355 286, 470 250 C 565 220, 615 162, 692 152 L 692 272 C 598 256, 515 288, 422 350 Z"
          fill="url(#stage-wave-br-ribbon)"
        />
        <ellipse cx="468" cy="236" rx="112" ry="40" fill="url(#stage-wave-br-glint)" />
        <path
          d="M 110 352 C 216 266, 342 292, 466 238 C 568 194, 610 144, 692 146"
          stroke="url(#stage-wave-br-stroke-1)"
          strokeWidth="1.7"
        />
        <path
          d="M 382 352 C 458 292, 530 226, 692 246"
          stroke="url(#stage-wave-br-stroke-2)"
          strokeWidth="1.2"
        />
      </svg>

      {/* Transparent Stacked Sections Sharing One Continuous Backdrop */}
      <div className="relative z-10">
        <CommunityFaithSection welcome={welcome} />
        <ThreePillarsSection threePillars={threePillars} />
      </div>
    </div>
  );
}
