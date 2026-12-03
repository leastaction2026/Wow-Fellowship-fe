import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import pillarWorshipImg from '../assets/pillar-worship.jpg';
import pillarOutreachImg from '../assets/pillar-outreach.jpg';
import pillarWordImg from '../assets/pillar-word.jpg';

function getPrefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

const PILLAR_VISUALS = {
  WORSHIP: {
    image: pillarWorshipImg,
    alt: 'Collective Christian worship and praise in The WoW Fellowship',
    objectPosition: '52% 28%',
  },
  OUTREACH: {
    image: pillarOutreachImg,
    alt: 'Compassion, encouragement, and community outreach through The WoW Fellowship',
    objectPosition: '50% 42%',
  },
  WORD: {
    image: pillarWordImg,
    alt: 'Open Bible illuminated by rays of light for spiritual reflection',
    objectPosition: '50% 50%',
  },
};

/**
 * Transparent three-panel monochrome editorial presentation for
 * "INTRODUCING OUR THREE PILLARS" with scroll-triggered staggered reveals,
 * subtle scroll parallax, desktop hover polish, and touch-safe interactions.
 */
export function ThreePillarsSection({ threePillars }) {
  const sectionRef = useRef(null);
  const parallaxRefs = useRef([]);
  const [reducedMotion] = useState(getPrefersReducedMotion);
  const [entered, setEntered] = useState(() => getPrefersReducedMotion());

  // Trigger entrance sequence once when the section enters the viewport
  useEffect(() => {
    if (reducedMotion || entered) return undefined;

    const node = sectionRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setEntered(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setEntered(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.14 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [entered, reducedMotion]);

  // Lightweight GPU scroll parallax (+/- 7px range) for upper card images
  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') return undefined;

    let rafId = 0;

    const updateParallax = () => {
      rafId = 0;
      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      if (rect.bottom < -120 || rect.top > vh + 120) return;

      const centerOffset = (rect.top + rect.height * 0.5 - vh * 0.5) / (vh * 0.85);
      const clamped = Math.max(-1, Math.min(1, centerOffset));
      const baseShift = clamped * 7;

      parallaxRefs.current.forEach((node, idx) => {
        if (!node) return;
        const factor = idx === 1 ? 0.85 : 1;
        node.style.transform = `translate3d(0, ${(baseShift * factor).toFixed(2)}px, 0)`;
      });
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateParallax);
      }
    };

    updateParallax();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [reducedMotion]);

  const smoothRevealStyle = (delayMs) =>
    reducedMotion
      ? undefined
      : {
          transitionDelay: entered ? `${delayMs}ms` : '0ms',
          transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
        };

  return (
    <section
      id="introducing-three-pillars"
      ref={sectionRef}
      className="relative w-full bg-transparent text-brand-white"
    >
      {/* Main Content Container */}
      <div className="relative z-10 w-full px-4 py-9 sm:px-8 sm:pt-10 sm:pb-16 lg:px-12 lg:pt-10 lg:pb-24 xl:px-16">
        <div className="mx-auto max-w-[1160px]">
          {/* Section Heading: Progressive Word Reveal Preserving Exact Typography */}
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-center">
              <span
                style={smoothRevealStyle(0)}
                className={`inline-flex items-center justify-center gap-3 sm:gap-3.5 text-[10.5px] sm:text-xs font-medium uppercase tracking-[0.26em] sm:tracking-[0.32em] text-brand-white/80 ${
                  reducedMotion
                    ? ''
                    : `transition-all duration-700 ${
                        entered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
                      }`
                }`}
              >
                <span
                  className={`h-px w-6 sm:w-12 bg-brand-white/35 ${
                    reducedMotion
                      ? ''
                      : `origin-right transition-transform duration-700 ${
                          entered ? 'scale-x-100' : 'scale-x-0'
                        }`
                  }`}
                  aria-hidden="true"
                />
                <span>INTRODUCING OUR</span>
                <span
                  className={`h-px w-6 sm:w-12 bg-brand-white/35 ${
                    reducedMotion
                      ? ''
                      : `origin-left transition-transform duration-700 ${
                          entered ? 'scale-x-100' : 'scale-x-0'
                        }`
                  }`}
                  aria-hidden="true"
                />
              </span>
              <span className="sr-only"> </span>
              <span className="mt-2.5 block font-serif text-[clamp(1.85rem,4.5vw,3.1rem)] font-semibold uppercase tracking-[0.12em] sm:tracking-[0.14em] text-brand-white leading-none">
                <span
                  style={smoothRevealStyle(90)}
                  className={`inline-block ${
                    reducedMotion
                      ? ''
                      : `transition-all duration-700 ${
                          entered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3.5'
                        }`
                  }`}
                >
                  THREE
                </span>{' '}
                <span
                  style={smoothRevealStyle(180)}
                  className={`inline-block ${
                    reducedMotion
                      ? ''
                      : `transition-all duration-700 ${
                          entered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3.5'
                        }`
                  }`}
                >
                  PILLARS
                </span>
              </span>
            </h2>
          </div>

          {/* Responsive Cards: Staggered Scale + Vertical Entrance & Cinematic Hover */}
          <div className="mt-8 sm:mt-9 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {threePillars.items.map((pillar, index) => {
              const visual = PILLAR_VISUALS[pillar.title] || PILLAR_VISUALS.WORSHIP;
              const panelNumber = `0${index + 1}`;
              const cardDelay = reducedMotion ? 0 : 140 + index * 140;
              const isThirdTablet =
                index === 2
                  ? 'md:col-span-2 md:mx-auto md:w-full md:max-w-[calc(50%-0.5rem)] lg:col-span-1 lg:max-w-none lg:mx-0'
                  : '';

              return (
                <article
                  key={pillar.title}
                  style={smoothRevealStyle(cardDelay)}
                  className={`pillar-card group relative flex flex-col justify-end overflow-hidden border border-brand-white/25 bg-[#121212] md:h-[405px] md:border-brand-white/30 md:bg-brand-black lg:h-[420px] shadow-[inset_0_1px_0_rgba(255,255,255,0.22)] ${
                    reducedMotion
                      ? 'opacity-100 translate-y-0 scale-100'
                      : entered
                      ? 'opacity-100 translate-y-0 scale-100'
                      : 'opacity-0 translate-y-6 scale-[0.97]'
                  } ${isThirdTablet}`}
                >
                  {/* Upper Portion Image Wrapper: Clean Full-Width Aspect Ratio on Mobile, Parallax Overlay on Tablet/Desktop */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden md:aspect-auto md:absolute md:inset-x-0 md:top-0 md:h-[76%]">
                    <div
                      ref={(el) => {
                        parallaxRefs.current[index] = el;
                      }}
                      className="h-full w-full will-change-transform"
                    >
                      <div
                        style={smoothRevealStyle(cardDelay + 40)}
                        className={`h-full w-full ${
                          reducedMotion
                            ? 'scale-100 opacity-100'
                            : `transition-all duration-1000 ${
                                entered ? 'scale-100 opacity-100' : 'scale-[1.08] opacity-75'
                              }`
                        }`}
                      >
                        <img
                          src={visual.image}
                          alt={visual.alt}
                          style={{ objectPosition: visual.objectPosition }}
                          className="pillar-card-img h-full w-full object-cover grayscale contrast-[1.08] brightness-[0.88]"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Seamless Dark Gradient Scrim Melting Image Into Solid Black Text Area (md+) */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none hidden md:block md:absolute md:inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(0,0,0,0.16) 0%, rgba(0,0,0,0.06) 32%, rgba(0,0,0,0.68) 54%, rgba(0,0,0,0.95) 68%, #000000 76%, rgba(18,18,18,0.98) 100%)',
                    }}
                  />

                  {/* Subtle Soft Bottom Illumination Haze (Monochrome, md+) */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none hidden md:block md:absolute md:inset-x-0 md:bottom-0 md:h-28 transition-opacity duration-500 group-hover:opacity-100 opacity-85"
                    style={{
                      background:
                        'radial-gradient(ellipse 85% 65% at 50% 100%, rgba(255,255,255,0.08) 0%, rgba(0,0,0,0) 75%)',
                    }}
                  />

                  {/* Uniform Content Block */}
                  <div className="pillar-card-content relative z-10 flex flex-col items-start justify-start border-t border-brand-white/15 px-5 py-5 text-left md:min-h-[186px] md:items-center md:border-t-0 md:px-6 md:pb-7 md:pt-2 md:text-center lg:px-7">
                    {/* Numbered Label Centrally Below Main Visual Subject */}
                    <span
                      style={smoothRevealStyle(cardDelay + 140)}
                      className={`inline-flex items-center gap-2.5 text-[11px] font-medium tracking-[0.26em] text-brand-white/80 ${
                        reducedMotion
                          ? ''
                          : `transition-all duration-600 ${
                              entered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2.5'
                            }`
                      }`}
                    >
                      <span className="h-px w-4 bg-brand-white/45 transition-all duration-300 group-hover:w-6 group-hover:bg-brand-white/85" aria-hidden="true" />
                      <span>{panelNumber}</span>
                      <span className="h-px w-4 bg-brand-white/45 transition-all duration-300 group-hover:w-6 group-hover:bg-brand-white/85" aria-hidden="true" />
                    </span>

                    {/* Pillar Title Directly Below Number */}
                    <h3
                      style={smoothRevealStyle(cardDelay + 220)}
                      className={`pillar-card-title mt-2 font-serif text-[1.85rem] font-semibold uppercase tracking-[0.08em] leading-[1.08] text-brand-white/95 sm:text-[1.95rem] lg:text-[2.05rem] ${
                        reducedMotion
                          ? ''
                          : `${entered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'}`
                      }`}
                    >
                      {pillar.title}
                    </h3>

                    {/* Description Below Title */}
                    <p
                      style={smoothRevealStyle(cardDelay + 310)}
                      className={`pillar-card-desc mt-2.5 max-w-[29ch] text-[13px] sm:text-[13.5px] leading-[1.58] text-brand-white/75 ${
                        reducedMotion
                          ? ''
                          : `${entered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2.5'}`
                      }`}
                    >
                      {pillar.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Sequenced Monochrome CTA Button with Color Transition, Sliding Arrow & Touch Active State */}
          <div
            style={smoothRevealStyle(560)}
            className={`mt-8 sm:mt-9 text-center ${
              reducedMotion
                ? 'opacity-100 translate-y-0'
                : `transition-all duration-700 ${
                    entered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3.5'
                  }`
            }`}
          >
            <Link
              to={threePillars.button.href}
              className="group/cta inline-flex min-h-[44px] items-center justify-center gap-2.5 border border-brand-white bg-brand-white px-7 py-3 text-[11.5px] font-semibold uppercase tracking-[0.18em] text-brand-black transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-black hover:text-brand-white hover:shadow-[0_12px_28px_rgba(255,255,255,0.16)] active:scale-[0.97]"
            >
              <span>{threePillars.button.label}</span>
              <span
                aria-hidden="true"
                className={`inline-block ${
                  reducedMotion
                    ? ''
                    : 'transition-transform duration-300 group-hover/cta:translate-x-1.5'
                }`}
              >
                →
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
