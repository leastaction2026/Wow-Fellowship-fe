import { Link, useOutletContext } from 'react-router-dom';
import wordScriptureImg from '../../assets/word-scripture.jpg';
import { CommunityAndPillarsStage } from '../../components/CommunityAndPillarsStage';
import { PhoenixHero } from '../../components/PhoenixHero';
import { Reveal } from '../../components/Reveal';
import { WelcomeEditorialSection } from '../../components/WelcomeEditorialSection';
import { APPROVED_WEBSITE_CONTENT } from '../data/approvedContent';

export function HomePage() {
  const home = APPROVED_WEBSITE_CONTENT.homepage;
  const outletContext = useOutletContext() || {};

  return (
    <div>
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
      <section id="our-gatherings" className="w-full border-b border-brand-border bg-brand-light">
        <div className="w-full px-4 py-12 sm:px-8 sm:py-18 lg:px-12 lg:py-20 xl:px-16">
          <Reveal>
            <div className="grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-16">
              <div className="min-w-0 lg:col-span-6 space-y-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-charcoal">
                  {home.ourGatherings.eyebrow}
                </p>
                <h2 className="font-serif text-[clamp(1.75rem,3.6vw,2.75rem)] font-semibold tracking-tight text-brand-black leading-[1.12]">
                  {home.ourGatherings.heading}
                </h2>
                <div className="max-w-[62ch] space-y-4 text-[15px] sm:text-base leading-[1.7] text-brand-charcoal">
                  {home.ourGatherings.paragraphs.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
                <div className="pt-2">
                  <Link
                    to={home.ourGatherings.button.href}
                    className="inline-flex min-h-[46px] w-full sm:w-auto items-center justify-center border border-brand-black bg-brand-white px-7 py-3.5 text-xs sm:text-[13px] font-semibold uppercase tracking-[0.1em] text-brand-black hover:bg-brand-black hover:text-brand-white transition-colors"
                  >
                    {home.ourGatherings.button.label}
                  </Link>
                </div>
              </div>
              <div className="min-w-0 lg:col-span-6">
                <div className="overflow-hidden border border-brand-border bg-brand-white">
                  <img
                    src={wordScriptureImg}
                    alt="Rooted in Scripture and Prayer"
                    className="aspect-[4/3] w-full object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Be Part of the Journey (Black Closing Section) */}
      <section id="be-part-of-the-journey" className="w-full bg-brand-black text-brand-white">
        <div className="w-full px-4 py-14 sm:px-8 sm:py-20 lg:px-12 xl:px-16">
          <Reveal>
            <div className="mx-auto max-w-4xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-border">
                {home.bePartOfJourney.eyebrow}
              </p>
              <h2 className="mt-3.5 font-serif text-[clamp(1.8rem,4.2vw,3rem)] font-semibold tracking-tight text-brand-white leading-[1.12]">
                {home.bePartOfJourney.heading}
              </h2>
              <div className="mt-5 mx-auto max-w-2xl space-y-3.5 text-[15px] sm:text-base leading-[1.7] text-brand-border">
                {home.bePartOfJourney.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
              <div className="mt-8">
                <Link
                  to={home.bePartOfJourney.button.href}
                  className="inline-flex min-h-[46px] w-full sm:w-auto items-center justify-center border border-brand-white bg-brand-white px-8 py-3.5 text-xs sm:text-[13px] font-semibold uppercase tracking-[0.1em] text-brand-black hover:bg-brand-light transition-colors"
                >
                  {home.bePartOfJourney.button.label}
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
