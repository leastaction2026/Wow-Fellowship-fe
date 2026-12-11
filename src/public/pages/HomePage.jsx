import { ArrowRight } from 'lucide-react';
import { Link, useOutletContext } from 'react-router-dom';
import wordScriptureImg from '../../assets/word-scripture.jpg';
import { CommunityAndPillarsStage } from '../../components/CommunityAndPillarsStage';
import { HomeGallerySection } from '../../components/HomeGallerySection';
import { PhoenixHero } from '../../components/PhoenixHero';
import { WelcomeEditorialSection } from '../../components/WelcomeEditorialSection';
import { getScrollAnimProps, useSectionInView } from '../../hooks/useSectionInView';
import { APPROVED_WEBSITE_CONTENT } from '../data/approvedContent';

export function HomePage() {
  const home = APPROVED_WEBSITE_CONTENT.homepage;
  const outletContext = useOutletContext() || {};

  const [gatheringsRef, gatheringsVisible] = useSectionInView(0.1);
  const [journeyRef, journeyVisible] = useSectionInView(0.1);

  const gatheringsEyebrowAnim = getScrollAnimProps(gatheringsVisible, {
    direction: 'left',
    distance: 28,
    delayMs: 0,
  });
  const gatheringsHeadingAnim = getScrollAnimProps(gatheringsVisible, {
    direction: 'left',
    distance: 32,
    delayMs: 85,
  });
  const gatheringsButtonAnim = getScrollAnimProps(gatheringsVisible, {
    direction: 'left',
    distance: 28,
    delayMs: 280,
  });
  const gatheringsImageAnim = getScrollAnimProps(gatheringsVisible, {
    direction: 'right',
    distance: 34,
    delayMs: 120,
  });

  const journeyEyebrowAnim = getScrollAnimProps(journeyVisible, {
    direction: 'left',
    distance: 24,
    delayMs: 0,
  });
  const journeyHeadingAnim = getScrollAnimProps(journeyVisible, {
    direction: 'right',
    distance: 28,
    delayMs: 90,
  });
  const journeyButtonAnim = getScrollAnimProps(journeyVisible, {
    direction: 'up',
    distance: 18,
    delayMs: 300,
  });

  return (
    <div className="w-full overflow-x-hidden">
      {/* Cinematic Opening Hero: The Phoenix Takes Flight */}
      <PhoenixHero
        navbarPhoenixRef={outletContext.navbarPhoenixRef}
        onPhaseChange={outletContext.onPhoenixPhaseChange}
      />

      {/* Editorial Welcome to The WoW Fellowship Section */}
      <WelcomeEditorialSection home={home} />

      {/* Continuous Dark Stage: A Community United by Faith + Introducing Our Three Pillars */}
      <CommunityAndPillarsStage welcome={home.welcome} threePillars={home.threePillars} />

      {/* Our Gatherings Preview (Light Grey Section) */}
      <section
        id="our-gatherings"
        ref={gatheringsRef}
        className="w-full overflow-hidden border-b border-brand-border bg-brand-light"
      >
        <div className="mx-auto w-full max-w-[1380px] px-4 py-9 sm:px-8 sm:py-16 lg:px-12 lg:py-20 xl:px-16">
          <div className="grid grid-cols-1 items-center gap-6 sm:gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-16">
            <div className="min-w-0 lg:col-span-6 space-y-4 sm:space-y-5">
              <p
                className={`text-xs font-semibold uppercase tracking-[0.18em] text-brand-charcoal ${gatheringsEyebrowAnim.className}`}
                style={gatheringsEyebrowAnim.style}
              >
                {home.ourGatherings.eyebrow}
              </p>
              <h2
                className={`font-serif text-[clamp(1.75rem,3.6vw,2.75rem)] font-semibold tracking-tight text-brand-black leading-[1.12] ${gatheringsHeadingAnim.className}`}
                style={gatheringsHeadingAnim.style}
              >
                {home.ourGatherings.heading}
              </h2>
              <div className="max-w-[62ch] space-y-4 text-[15px] sm:text-base leading-[1.7] text-brand-charcoal">
                {home.ourGatherings.paragraphs.map((paragraph, index) => {
                  const pAnim = getScrollAnimProps(gatheringsVisible, {
                    direction: 'left',
                    distance: 30,
                    delayMs: Math.min(155 + index * 70, 320),
                  });
                  return (
                    <p key={index} className={pAnim.className} style={pAnim.style}>
                      {paragraph}
                    </p>
                  );
                })}
              </div>
              <div className={`pt-2 ${gatheringsButtonAnim.className}`} style={gatheringsButtonAnim.style}>
                <Link
                  to={home.ourGatherings.button.href}
                  className="group/btn inline-flex min-h-[46px] w-full sm:w-auto items-center justify-center gap-2.5 border border-brand-black bg-brand-white px-7 py-3.5 text-xs sm:text-[13px] font-semibold uppercase tracking-[0.1em] text-brand-black transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-black hover:text-brand-white hover:shadow-[0_10px_24px_rgba(0,0,0,0.14)]"
                >
                  <span>{home.ourGatherings.button.label}</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
            <div
              className={`min-w-0 lg:col-span-6 ${gatheringsImageAnim.className}`}
              style={gatheringsImageAnim.style}
            >
              <div className="group overflow-hidden border border-brand-border bg-brand-white transition-all duration-500 ease-out hover:-translate-y-1 hover:border-brand-black hover:shadow-[0_18px_40px_rgba(0,0,0,0.12)]">
                <img
                  src={wordScriptureImg}
                  alt="Rooted in Scripture and Prayer"
                  className="aspect-[16/10] sm:aspect-[4/3] w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Moments of Fellowship (Dynamic Gallery Preview - max 3 latest images) */}
      <HomeGallerySection />

      {/* Be Part of the Journey (White Closing Section) */}
      <section
        id="be-part-of-the-journey"
        ref={journeyRef}
        className="w-full overflow-hidden bg-brand-white text-brand-black"
      >
        <div className="mx-auto w-full max-w-[1380px] px-4 py-10 sm:px-8 sm:py-16 lg:px-12 lg:py-20 xl:px-16">
          <div className="mx-auto max-w-4xl text-center">
            <p
              className={`text-xs font-semibold uppercase tracking-[0.18em] text-[#555555] ${journeyEyebrowAnim.className}`}
              style={journeyEyebrowAnim.style}
            >
              {home.bePartOfJourney.eyebrow}
            </p>
            <h2
              className={`mt-3.5 font-serif text-[clamp(1.8rem,4.2vw,3rem)] font-semibold tracking-tight text-brand-black leading-[1.12] ${journeyHeadingAnim.className}`}
              style={journeyHeadingAnim.style}
            >
              {home.bePartOfJourney.heading}
            </h2>
            <div className="mt-5 mx-auto max-w-2xl space-y-3.5 text-[15px] sm:text-base leading-[1.7] text-[#333333]">
              {home.bePartOfJourney.paragraphs.map((paragraph, index) => {
                const pAnim = getScrollAnimProps(journeyVisible, {
                  direction: 'up',
                  distance: 18,
                  delayMs: Math.min(165 + index * 75, 340),
                });
                return (
                  <p key={index} className={pAnim.className} style={pAnim.style}>
                    {paragraph}
                  </p>
                );
              })}
            </div>
            <div className={`mt-8 ${journeyButtonAnim.className}`} style={journeyButtonAnim.style}>
              <Link
                to={home.bePartOfJourney.button.href}
                className="group/btn inline-flex min-h-[46px] w-full sm:w-auto items-center justify-center gap-2.5 border border-brand-black bg-brand-black px-8 py-3.5 text-xs sm:text-[13px] font-semibold uppercase tracking-[0.1em] text-brand-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-charcoal hover:shadow-[0_12px_28px_rgba(0,0,0,0.14)]"
              >
                <span>{home.bePartOfJourney.button.label}</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
