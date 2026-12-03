import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import homeWelcomeBibleImg from '../assets/home-welcome-bible.jpg';

function getPrefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function WelcomeEditorialSection({ home }) {
  const sectionRef = useRef(null);
  const [reducedMotion] = useState(getPrefersReducedMotion);
  const [entered, setEntered] = useState(() => getPrefersReducedMotion());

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
      { threshold: 0.12 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [entered, reducedMotion]);

  const [leadParagraph, purposeParagraph, beliefParagraph, aspirationParagraph] =
    home.hero.paragraphs;

  const getRevealStyle = (delayMs) => {
    if (reducedMotion) return undefined;
    return { transitionDelay: entered ? `${delayMs}ms` : '0ms' };
  };

  const textTransition = reducedMotion
    ? 'opacity-100 translate-y-0'
    : `transition-all duration-700 ease-out ${
        entered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      }`;

  return (
    <section
      id="intro-section"
      ref={sectionRef}
      className="relative w-full overflow-hidden border-b border-brand-border bg-brand-white"
    >
      {/* Subtle Oversized Monochrome "WOW" Watermark */}
      <div
        aria-hidden="true"
        className={`pointer-events-none select-none absolute -top-6 left-2 z-0 sm:left-6 lg:left-10 ${
          reducedMotion ? '' : 'animate-watermark-drift'
        }`}
      >
        <span className="block font-serif text-[8.5rem] font-semibold leading-none tracking-[0.06em] text-brand-black/[0.032] sm:text-[13rem] lg:text-[18rem] xl:text-[21rem]">
          WOW
        </span>
      </div>

      {/* Main Two-Column Editorial Container */}
      <div className="relative z-10 w-full px-4 py-9 sm:px-8 sm:py-16 lg:px-12 lg:py-24 xl:px-16 xl:py-28">
        <div className="grid grid-cols-1 items-center gap-7 sm:gap-12 lg:grid-cols-12 lg:gap-14 xl:gap-20">
          {/* Left Content Area */}
          <div className="min-w-0 lg:col-span-6">
            {/* Editorial Header Block */}
            <div style={getRevealStyle(0)} className={textTransition}>
              <div className="flex items-center gap-3.5">
                <span className="h-px w-8 bg-brand-black shrink-0" aria-hidden="true" />
                <p className="text-[11px] sm:text-xs font-semibold tracking-[0.2em] sm:tracking-[0.24em] text-brand-charcoal">
                  {home.brandHeading}
                </p>
              </div>

              <h2 className="mt-4 font-serif text-[clamp(1.9rem,4.4vw,3.5rem)] font-medium tracking-[-0.015em] text-brand-black leading-[1.06]">
                {home.hero.welcomeHeading}
              </h2>
            </div>

            {/* Distinct Italic Tagline */}
            <p
              style={getRevealStyle(120)}
              className={`mt-4 font-serif text-[clamp(1.1rem,2vw,1.5rem)] italic text-brand-charcoal leading-snug ${textTransition}`}
            >
              {home.tagline}
            </p>

            {/* Minimal Horizontal Divider */}
            <div
              style={getRevealStyle(180)}
              className={`mt-7 h-px w-20 bg-brand-black/75 ${textTransition}`}
              aria-hidden="true"
            />

            {/* Organized Editorial Paragraph Groups (Exact Client Copy) */}
            <div className="mt-7 max-w-[54ch] space-y-6">
              {/* Group 1: Lead Community Statement */}
              {leadParagraph && (
                <p
                  style={getRevealStyle(220)}
                  className={`text-base sm:text-[17px] font-medium leading-[1.75] text-brand-black ${textTransition}`}
                >
                  {leadParagraph}
                </p>
              )}

              {/* Group 2: Purpose & Core Belief */}
              {(purposeParagraph || beliefParagraph) && (
                <div
                  style={getRevealStyle(320)}
                  className={`space-y-3.5 border-t border-brand-border pt-5 text-[15px] sm:text-base leading-[1.78] text-brand-charcoal ${textTransition}`}
                >
                  {purposeParagraph && <p>{purposeParagraph}</p>}
                  {beliefParagraph && <p>{beliefParagraph}</p>}
                </div>
              )}

              {/* Group 3: Gatherings & Community Aspiration */}
              {aspirationParagraph && (
                <p
                  style={getRevealStyle(420)}
                  className={`border-t border-brand-border pt-5 text-[15px] sm:text-base leading-[1.78] text-brand-charcoal ${textTransition}`}
                >
                  {aspirationParagraph}
                </p>
              )}
            </div>

            {/* Distinctive Editorial Closing Statement */}
            <div
              style={getRevealStyle(480)}
              className={`mt-7 border-l-2 border-brand-black pl-5 py-0.5 ${textTransition}`}
            >
              <p className="font-serif text-xl font-semibold tracking-tight text-brand-black sm:text-2xl">
                {home.hero.closingLine}
              </p>
            </div>

            {/* CTA Buttons */}
            <div
              style={getRevealStyle(560)}
              className={`mt-9 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4 ${textTransition}`}
            >
              {home.hero.buttons.map((btn, index) => (
                <Link
                  key={btn.label}
                  to={btn.href}
                  className={
                    index === 0
                      ? 'inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center border border-brand-black bg-brand-black px-7 py-3 text-xs sm:text-[13px] font-semibold uppercase tracking-[0.12em] text-brand-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-charcoal hover:shadow-[0_10px_24px_rgba(0,0,0,0.16)]'
                      : 'inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center border border-brand-black bg-brand-white px-7 py-3 text-xs sm:text-[13px] font-semibold uppercase tracking-[0.12em] text-brand-black transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-black hover:text-brand-white hover:shadow-[0_10px_24px_rgba(0,0,0,0.14)]'
                  }
                >
                  {btn.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Right Image Area: Offset Monochrome Frame & Bottom-to-Top Reveal */}
          <div className="lg:col-span-6">
            <div
              style={
                reducedMotion
                  ? undefined
                  : {
                      transitionDelay: entered ? '180ms' : '0ms',
                      clipPath: entered ? 'inset(0 0 0 0)' : 'inset(14% 0 0 0)',
                    }
              }
              className={`group relative pb-3.5 pr-3.5 sm:pb-5 sm:pr-5 ${
                reducedMotion
                  ? 'opacity-100 translate-y-0'
                  : `transition-all duration-[850ms] ease-out ${
                      entered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
                    }`
              }`}
            >
              {/* Clean Offset Frame Backplate */}
              <div
                aria-hidden="true"
                className="absolute bottom-0 right-0 left-4 top-4 border border-brand-black/25 bg-brand-light transition-transform duration-500 ease-out group-hover:translate-x-1 group-hover:translate-y-1 sm:left-6 sm:top-6"
              />

              {/* Crisp Framed Fellowship Photograph */}
              <div className="relative overflow-hidden border border-brand-black/80 bg-brand-light transition-all duration-500 ease-out group-hover:-translate-y-1 group-hover:border-brand-black group-hover:shadow-[0_20px_44px_rgba(0,0,0,0.14)]">
                <img
                  src={homeWelcomeBibleImg}
                  alt="Open Bible on a wooden table in warm light at The WoW Fellowship"
                  className="aspect-[16/10] sm:aspect-[10/9] w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
