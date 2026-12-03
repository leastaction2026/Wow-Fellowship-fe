import { useEffect, useRef, useState } from 'react';
import aboutCommunityImg from '../assets/about-community.jpg';

function getPrefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Transparent editorial section for "A Community United by Faith."
 * Shares its dark monochrome stage backdrop cleanly with ThreePillarsSection.
 */
export function CommunityFaithSection({ welcome }) {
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
      { threshold: 0.14 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [entered, reducedMotion]);

  const [highlightedStatement, ...descriptionParagraphs] = welcome.paragraphs || [];

  const getRevealClass = (delayClass = '') => {
    if (reducedMotion) return 'opacity-100 translate-y-0';
    return `transition-all duration-700 ease-out ${delayClass} ${
      entered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
    }`;
  };

  return (
    <section
      id="community-united-by-faith"
      ref={sectionRef}
      className="relative w-full bg-transparent text-brand-white"
    >
      {/* Main Content Grid — Compact Bottom Spacing for Natural Transition */}
      <div className="relative z-10 w-full px-4 pt-16 pb-10 sm:px-8 sm:pt-20 sm:pb-12 lg:px-12 lg:pt-24 lg:pb-14 xl:px-16 xl:pt-24 xl:pb-16">
        <div className="mx-auto grid max-w-[1380px] grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          {/* Left Column: Prominent Fellowship Photograph with Thin White Border */}
          <div className={`relative lg:col-span-6 ${getRevealClass('')}`}>
            <div className="overflow-hidden border border-brand-white/30">
              <img
                src={aboutCommunityImg}
                alt="A Community United by Faith — members of The WoW Fellowship gathered together"
                className="aspect-[4/3] w-full max-h-[64vh] object-cover object-center transition-transform duration-700 hover:scale-[1.015]"
              />
            </div>
          </div>

          {/* Right Column: Editorial Typography & Exact Client Content */}
          <div className="lg:col-span-6 space-y-5 xl:space-y-6">
            <div className={getRevealClass('delay-100')}>
              <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-brand-white/65">
                {welcome.eyebrow}
              </p>

              <h2 className="mt-3 font-serif text-3xl font-semibold tracking-[-0.015em] text-brand-white sm:text-4xl lg:text-[2.65rem] xl:text-[3.05rem] leading-[1.1]">
                {welcome.heading}
              </h2>
            </div>

            {highlightedStatement && (
              <p
                className={`border-l border-brand-white/35 pl-4 sm:pl-5 font-serif text-lg italic leading-[1.55] text-brand-white/90 sm:text-xl xl:text-[1.35rem] ${getRevealClass(
                  'delay-200'
                )}`}
              >
                {highlightedStatement}
              </p>
            )}

            {descriptionParagraphs.length > 0 && (
              <div
                className={`max-w-[58ch] space-y-4 pt-1 text-[15px] sm:text-base leading-[1.75] text-brand-white/80 ${getRevealClass(
                  'delay-300'
                )}`}
              >
                {descriptionParagraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
