import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ChevronsDown } from 'lucide-react';
import heroStageBgImg from '../assets/hero-stage-bg.jpg';
import phoenixMarkImg from '../assets/wow-phoenix-mark.webp';

const INITIAL_PAUSE_MS = 500; // 0 - 0.5s stationary in navbar
const FLIGHT_DURATION_MS = 2500; // 0.5 - 3.0s curved flight + deceleration settle
const TRAIL_OFFSETS = [0.045, 0.09, 0.135];
const TRAIL_OPACITIES = [0.28, 0.16, 0.07];

function getPrefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Evaluates a smooth cubic-bezier easing curve (0.28, 0.04, 0.12, 1.0)
 * so the phoenix launches smoothly, glides across 0.5s-2.5s, and decelerates cleanly across 2.5s-3.0s.
 */
function flightEase(u) {
  const t = Math.max(0, Math.min(1, u));
  let s = t;
  for (let i = 0; i < 6; i += 1) {
    const inv = 1 - s;
    const x = 3 * inv * inv * s * 0.28 + 3 * inv * s * s * 0.12 + s * s * s;
    const dx =
      3 * inv * inv * 0.28 + 6 * inv * s * (0.12 - 0.28) + 3 * s * s * (1 - 0.12);
    if (Math.abs(dx) < 1e-5) break;
    s = Math.max(0, Math.min(1, s - (x - t) / dx));
  }
  const inv = 1 - s;
  return 3 * inv * inv * s * 0.04 + 3 * inv * s * s * 1.0 + s * s * s;
}

function cubicBezierPoint(p0, p1, p2, p3, t) {
  const inv = 1 - t;
  const inv2 = inv * inv;
  const t2 = t * t;
  const a = inv2 * inv;
  const b = 3 * inv2 * t;
  const c = 3 * inv * t2;
  const d = t2 * t;
  return {
    x: a * p0.x + b * p1.x + c * p2.x + d * p3.x,
    y: a * p0.y + b * p1.y + c * p2.y + d * p3.y,
  };
}

function computePoseAt(u, startDoc, endDoc, startSize, endSize, isCompact) {
  const e = flightEase(u);

  const p0 = startDoc;
  const p3 = endDoc;
  const liftY = isCompact ? 24 : 42;
  const arcY = isCompact ? 46 : 78;

  const p1 = {
    x: p0.x + (p3.x - p0.x) * 0.22,
    y: Math.max(22, p0.y - liftY),
  };
  const p2 = {
    x: p0.x + (p3.x - p0.x) * 0.84,
    y: Math.max(34, p3.y - arcY),
  };

  const pos = cubicBezierPoint(p0, p1, p2, p3, e);
  const envelope = Math.sin(Math.PI * u);
  const bobAmp = isCompact ? 5 : 9;
  const bobY = Math.sin(u * Math.PI * 6.5) * envelope * bobAmp;
  const rotDeg = envelope * 14 * Math.cos(u * Math.PI * 1.15);

  const width = startSize.w + (endSize.w - startSize.w) * e;
  const height = startSize.h + (endSize.h - startSize.h) * e;

  return {
    x: pos.x,
    y: pos.y + bobY,
    width,
    height,
    rotDeg,
    envelope,
  };
}

export function PhoenixHero({ navbarPhoenixRef, onPhaseChange }) {
  const heroPhoenixRef = useRef(null);
  const flyerRef = useRef(null);
  const trailRefs = useRef([null, null, null]);
  const hasCompletedRef = useRef(false);

  const [reducedMotion] = useState(getPrefersReducedMotion);
  const [phase, setPhase] = useState(() => (getPrefersReducedMotion() ? 'settled' : 'idle'));

  useLayoutEffect(() => {
    if (reducedMotion) {
      onPhaseChange?.('settled');
    }
  }, [reducedMotion, onPhaseChange]);

  useEffect(() => {
    if (reducedMotion || hasCompletedRef.current) {
      return undefined;
    }

    let cancelled = false;
    let rafId = 0;

    const pauseTimer = window.setTimeout(() => {
      if (cancelled) return;

      const startEl = navbarPhoenixRef?.current;
      const endEl = heroPhoenixRef.current;

      if (!startEl || !endEl) {
        hasCompletedRef.current = true;
        onPhaseChange?.('settled');
        setPhase('settled');
        return;
      }

      const startRect = startEl.getBoundingClientRect();
      const endRect = endEl.getBoundingClientRect();

      const startDoc = {
        x: startRect.left + startRect.width / 2 + window.scrollX,
        y: startRect.top + startRect.height / 2 + window.scrollY,
      };
      const endDoc = {
        x: endRect.left + endRect.width / 2 + window.scrollX,
        y: endRect.top + endRect.height / 2 + window.scrollY,
      };
      const startSize = { w: startRect.width, h: startRect.height };
      const endSize = { w: endRect.width, h: endRect.height };
      const isCompact = window.innerWidth < 768;

      onPhaseChange?.('flying');
      setPhase('flying');

      const flightStart = performance.now();

      const applyNodePose = (node, pose, opacity) => {
        if (!node) return;
        const screenX = pose.x - window.scrollX - pose.width / 2;
        const screenY = pose.y - window.scrollY - pose.height / 2;
        node.style.width = `${pose.width}px`;
        node.style.height = `${pose.height}px`;
        node.style.opacity = String(opacity);
        node.style.transform = `translate3d(${screenX}px, ${screenY}px, 0) rotate(${pose.rotDeg.toFixed(2)}deg)`;
      };

      const step = (now) => {
        if (cancelled) return;
        const elapsed = now - flightStart;
        const u = Math.min(1, elapsed / FLIGHT_DURATION_MS);

        const liveEndRect = endEl.getBoundingClientRect();
        const liveEndDoc =
          liveEndRect.width > 0
            ? {
                x: liveEndRect.left + liveEndRect.width / 2 + window.scrollX,
                y: liveEndRect.top + liveEndRect.height / 2 + window.scrollY,
              }
            : endDoc;
        const liveEndSize =
          liveEndRect.width > 0
            ? { w: liveEndRect.width, h: liveEndRect.height }
            : endSize;

        const mainPose = computePoseAt(u, startDoc, liveEndDoc, startSize, liveEndSize, isCompact);
        applyNodePose(flyerRef.current, mainPose, 1);

        TRAIL_OFFSETS.forEach((offset, idx) => {
          const tu = Math.max(0, u - offset);
          const tPose = computePoseAt(tu, startDoc, liveEndDoc, startSize, liveEndSize, isCompact);
          const trailOpacity = u > offset ? TRAIL_OPACITIES[idx] * mainPose.envelope : 0;
          applyNodePose(trailRefs.current[idx], tPose, trailOpacity);
        });

        if (u < 1) {
          rafId = window.requestAnimationFrame(step);
        } else {
          hasCompletedRef.current = true;
          onPhaseChange?.('settled');
          setPhase('settled');
        }
      };

      rafId = window.requestAnimationFrame(step);
    }, INITIAL_PAUSE_MS);

    return () => {
      cancelled = true;
      window.clearTimeout(pauseTimer);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
      if (!hasCompletedRef.current) {
        onPhaseChange?.('idle');
      }
    };
  }, [navbarPhoenixRef, onPhaseChange, reducedMotion]);

  const isSettled = phase === 'settled';
  const revealBase = reducedMotion
    ? 'opacity-100 translate-y-0'
    : `transition-all duration-500 ease-out ${
        isSettled ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3 pointer-events-none'
      }`;

  return (
    <section
      aria-label="The Phoenix Takes Flight Hero"
      style={{
        backgroundColor: '#FFFFFF',
      }}
      className="relative flex min-h-[calc(100svh-64px)] sm:min-h-[calc(100svh-72px)] lg:min-h-[calc(100svh-74px)] w-full flex-col items-center justify-between overflow-hidden border-b border-brand-border bg-brand-white px-4 text-brand-black sm:px-8 lg:px-12"
    >
      {/* Subtle light-gray decorative wave and radial glow layer adapted for pure white hero */}
      <div
        aria-hidden="true"
        style={{
          backgroundImage: `url(${heroStageBgImg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
        className="pointer-events-none absolute inset-0 invert opacity-[0.18] mix-blend-multiply"
      />

      {/* Flying Phoenix + Motion Trail Overlay (GPU-composited, clipped to viewport) */}
      {phase === 'flying' && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
        >
          {[0, 1, 2].map((idx) => (
            <img
              key={idx}
              ref={(el) => {
                trailRefs.current[idx] = el;
              }}
              src={phoenixMarkImg}
              alt=""
              className="absolute left-0 top-0 object-contain will-change-transform"
              style={{ opacity: 0 }}
            />
          ))}
          <img
            ref={flyerRef}
            src={phoenixMarkImg}
            alt=""
            className="absolute left-0 top-0 object-contain will-change-transform"
            style={{ opacity: 0 }}
          />
        </div>
      )}

      {/* Top breathing spacer */}
      <div className="h-2 sm:h-3" aria-hidden="true" />

      {/* Foreground Content (z-10 above background image) */}
      <div className="relative z-10 mx-auto my-auto flex w-full max-w-5xl flex-col items-center py-3 text-center sm:py-4">
        {/* Phoenix Visual Centrepiece */}
        <div
          ref={heroPhoenixRef}
          className="relative flex h-[clamp(96px,22svh,245px)] w-[clamp(138px,31.5svh,352px)] max-w-full items-center justify-center"
        >
          <img
            src={phoenixMarkImg}
            alt="THE WoW FELLOWSHIP Phoenix Emblem"
            className={`h-full w-full object-contain ${
              isSettled
                ? `opacity-100 ${reducedMotion ? '' : 'animate-phoenix-float'}`
                : 'opacity-0'
            }`}
          />
        </div>

        {/* Sequential Reveal: 1. Introductory "WELCOME TO" with flanking rules */}
        <div
          style={reducedMotion ? undefined : { transitionDelay: isSettled ? '0ms' : '0ms' }}
          className={`mt-4 sm:mt-5 flex items-center justify-center gap-3 sm:gap-5 ${revealBase}`}
        >
          <span className="h-px w-8 sm:w-16 lg:w-20 bg-brand-black/35" aria-hidden="true" />
          <span className="text-[10.5px] sm:text-xs lg:text-sm font-medium uppercase tracking-[0.3em] sm:tracking-[0.34em] text-brand-black">
            WELCOME TO
          </span>
          <span className="h-px w-8 sm:w-16 lg:w-20 bg-brand-black/35" aria-hidden="true" />
        </div>

        {/* Sequential Reveal: 2. Main Heading */}
        <h1
          style={reducedMotion ? undefined : { transitionDelay: isSettled ? '110ms' : '0ms' }}
          className={`mt-2.5 sm:mt-3 font-serif text-[clamp(1.85rem,5.2vw,4.75rem)] font-medium tracking-[-0.015em] text-brand-black leading-[1.06] sm:whitespace-nowrap ${revealBase}`}
        >
          The WoW Fellowship.
        </h1>

        {/* Sequential Reveal: 3. Tagline */}
        <p
          style={reducedMotion ? undefined : { transitionDelay: isSettled ? '220ms' : '0ms' }}
          className={`mt-2.5 sm:mt-3 max-w-[34ch] sm:max-w-none font-serif italic text-[clamp(0.98rem,1.65vw,1.5rem)] tracking-[0.01em] text-[#333333] leading-snug ${revealBase}`}
        >
          Rooted in the Word. United in Worship. Driven by Outreach.
        </p>

        {/* Sequential Reveal: 4. Pillar Identity */}
        <p
          style={reducedMotion ? undefined : { transitionDelay: isSettled ? '330ms' : '0ms' }}
          className={`mt-2.5 sm:mt-3 text-[10px] sm:text-xs lg:text-[13px] font-medium uppercase tracking-[0.22em] sm:tracking-[0.28em] text-brand-black ${revealBase}`}
        >
          WORSHIP • OUTREACH • WORD
        </p>

        {/* Sequential Reveal: 5. Equal-Height Single-Line CTA Buttons */}
        <div
          style={reducedMotion ? undefined : { transitionDelay: isSettled ? '440ms' : '0ms' }}
          className={`mt-6 sm:mt-8 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row sm:gap-5 ${revealBase}`}
        >
          <a
            href="#be-part-of-the-journey"
            className="inline-flex h-11 sm:h-12 w-full max-w-[260px] items-center justify-center whitespace-nowrap border border-brand-black bg-brand-black px-6 sm:px-7 text-xs sm:text-[13px] font-semibold uppercase tracking-[0.12em] text-brand-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-white hover:text-brand-black active:scale-[0.99] sm:w-[250px] sm:max-w-none"
          >
            BE PART OF THE JOURNEY
          </a>
          <a
            href="#our-gatherings"
            className="inline-flex h-11 sm:h-12 w-full max-w-[260px] items-center justify-center whitespace-nowrap border border-brand-black/80 bg-transparent px-6 sm:px-7 text-xs sm:text-[13px] font-semibold uppercase tracking-[0.12em] text-brand-black transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-black hover:bg-brand-black hover:text-brand-white active:scale-[0.99] sm:w-[250px] sm:max-w-none"
          >
            OUR GATHERINGS
          </a>
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <div
        style={reducedMotion ? undefined : { transitionDelay: isSettled ? '540ms' : '0ms' }}
        className={`relative z-10 pb-5 pt-2 sm:pb-6 ${revealBase}`}
      >
        <a
          href="#intro-section"
          className="group inline-flex flex-col items-center gap-1.5 text-[#333333] transition-colors hover:text-brand-black focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-black"
        >
          <span className="text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.28em]">
            SCROLL TO DISCOVER
          </span>
          <ChevronsDown
            aria-hidden="true"
            className={`h-4 w-4 sm:h-5 sm:w-5 text-brand-black ${
              reducedMotion ? '' : 'animate-scroll-chevron'
            }`}
          />
        </a>
      </div>
    </section>
  );
}
