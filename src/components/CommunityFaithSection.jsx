import homeCommunityGroupImg from '../assets/home-community-group.jpg';
import { getScrollAnimProps, useSectionInView } from '../hooks/useSectionInView';

/**
 * Transparent editorial section for "A Community United by Faith."
 * Shares its dark monochrome stage backdrop cleanly with ThreePillarsSection.
 */
export function CommunityFaithSection({ welcome }) {
  const [sectionRef, visible] = useSectionInView(0.1);
  const [highlightedStatement, ...descriptionParagraphs] = welcome.paragraphs || [];

  const photoAnim = getScrollAnimProps(visible, {
    direction: 'left',
    distance: 32,
    delayMs: 80,
  });
  const headerAnim = getScrollAnimProps(visible, {
    direction: 'right',
    distance: 30,
    delayMs: 0,
  });
  const quoteAnim = getScrollAnimProps(visible, {
    direction: 'right',
    distance: 32,
    delayMs: 120,
  });

  return (
    <section
      id="community-united-by-faith"
      ref={sectionRef}
      className="relative w-full overflow-hidden border-b border-brand-white/15 bg-transparent text-brand-white md:border-b-0"
    >
      {/* Main Content Grid — Compact Mobile Spacing & Heading-First Vertical Flow */}
      <div className="relative z-10 w-full px-4 py-9 sm:px-8 sm:pt-16 sm:pb-12 lg:px-12 lg:pt-24 lg:pb-14 xl:px-16 xl:pt-24 xl:pb-16">
        <div className="mx-auto grid max-w-[1380px] grid-cols-1 items-center gap-6 sm:gap-8 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          {/* Left Column on Desktop (Below Text on Mobile): Fellowship Photograph */}
          <div
            className={`relative order-2 lg:order-1 lg:col-span-6 ${photoAnim.className}`}
            style={photoAnim.style}
          >
            <div className="group overflow-hidden border border-brand-white/30 transition-all duration-500 ease-out hover:-translate-y-1 hover:border-brand-white/65 hover:shadow-[0_20px_44px_rgba(255,255,255,0.1)]">
              <img
                src={homeCommunityGroupImg}
                alt="A Community United by Faith — members of The WoW Fellowship gathered together"
                className="aspect-[16/10] sm:aspect-[4/3] w-full max-h-[64vh] object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </div>
          </div>

          {/* Right Column on Desktop (First on Mobile): Editorial Typography & Exact Client Content */}
          <div className="order-1 lg:order-2 lg:col-span-6 space-y-4 sm:space-y-5 xl:space-y-6">
            <div className={headerAnim.className} style={headerAnim.style}>
              <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-brand-white/65">
                {welcome.eyebrow}
              </p>

              <h2 className="mt-3 font-serif text-3xl font-semibold tracking-[-0.015em] text-brand-white sm:text-4xl lg:text-[2.65rem] xl:text-[3.05rem] leading-[1.1]">
                {welcome.heading}
              </h2>
            </div>

            {highlightedStatement && (
              <p
                className={`border-l border-brand-white/35 pl-4 sm:pl-5 font-serif text-lg italic leading-[1.55] text-brand-white/90 sm:text-xl xl:text-[1.35rem] ${quoteAnim.className}`}
                style={quoteAnim.style}
              >
                {highlightedStatement}
              </p>
            )}

            {descriptionParagraphs.length > 0 && (
              <div className="max-w-[58ch] space-y-4 pt-1 text-[15px] sm:text-base leading-[1.75] text-brand-white/80">
                {descriptionParagraphs.map((paragraph, index) => {
                  const pAnim = getScrollAnimProps(visible, {
                    direction: 'right',
                    distance: 30,
                    delayMs: Math.min(200 + index * 80, 420),
                  });
                  return (
                    <p key={index} className={pAnim.className} style={pAnim.style}>
                      {paragraph}
                    </p>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
