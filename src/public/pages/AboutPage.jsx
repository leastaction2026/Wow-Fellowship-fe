import aboutBgImg from '../../assets/about-bg.jpg';
import aboutCommunityImg from '../../assets/about-community.jpg';
import outreachCompassionImg from '../../assets/outreach-compassion.jpg';
import wordScriptureImg from '../../assets/word-scripture.jpg';
import { Reveal } from '../../components/Reveal';
import { APPROVED_WEBSITE_CONTENT } from '../data/approvedContent';

export function AboutPage() {
  const about = APPROVED_WEBSITE_CONTENT.about;

  return (
    <div
      style={{
        backgroundColor: '#000000',
        backgroundImage: `url(${aboutBgImg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center center',
        backgroundRepeat: 'no-repeat',
      }}
      className="relative w-full min-h-screen overflow-hidden text-brand-white"
    >
      {/* Subtle Uniform Dark Scrim to Guarantee Text Contrast Across Every Region */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-brand-black/35"
      />

      <div className="relative z-10">
        {/* Who We Are */}
        <section className="w-full bg-transparent">
          <div className="w-full px-4 py-12 sm:px-8 sm:py-18 lg:px-12 lg:py-20 xl:px-16">
            <div className="mx-auto grid max-w-[1380px] grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-16">
              <div className="min-w-0 lg:col-span-6 space-y-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-white/75">
                  {about.whoWeAre.eyebrow}
                </p>
                <h1 className="font-serif text-[clamp(1.9rem,4.2vw,3.1rem)] font-semibold tracking-tight text-brand-white leading-[1.1]">
                  {about.whoWeAre.heading}
                </h1>
                <div className="max-w-[62ch] space-y-4 text-[15px] sm:text-base leading-[1.7] text-brand-border/90">
                  {about.whoWeAre.paragraphs.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              </div>
              <div className="min-w-0 lg:col-span-6">
                <div className="overflow-hidden border border-brand-white/25 bg-brand-black/40">
                  <img
                    src={aboutCommunityImg}
                    alt="The WoW Fellowship Community"
                    className="aspect-[4/3] w-full object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Our Story */}
        <section className="w-full bg-transparent">
          <div className="w-full px-4 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20 xl:px-16">
            <Reveal>
              <div className="mx-auto max-w-4xl space-y-5 text-center">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-white/75">
                  {about.ourStory.eyebrow}
                </p>
                <h2 className="font-serif text-[clamp(1.65rem,3.6vw,2.75rem)] font-semibold tracking-tight text-brand-white leading-[1.12]">
                  {about.ourStory.heading}
                </h2>
                <div className="mx-auto max-w-3xl space-y-4 pt-2 text-[15px] sm:text-base leading-[1.7] text-brand-border/90">
                  {about.ourStory.paragraphs.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Our Vision & Our Mission */}
        <section className="w-full bg-transparent">
          <div className="mx-auto w-full max-w-[1380px] space-y-10 px-4 py-12 sm:space-y-14 sm:px-8 sm:py-16 lg:space-y-16 lg:px-12 lg:py-20 xl:px-16">
            <Reveal>
              <div className="grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-16">
                <div className="min-w-0 lg:col-span-6">
                  <div className="overflow-hidden border border-brand-white/25 bg-brand-black/40">
                    <img
                      src={wordScriptureImg}
                      alt="Rooted in God's Word"
                      className="aspect-[4/3] w-full object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
                    />
                  </div>
                </div>
                <div className="min-w-0 lg:col-span-6 space-y-4 border border-brand-white/20 bg-brand-black/65 p-6 backdrop-blur-[2px] sm:p-10 lg:p-12">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-white/75">
                    {about.ourVision.eyebrow}
                  </p>
                  <h2 className="font-serif text-[clamp(1.6rem,3.2vw,2.25rem)] font-semibold leading-[1.15] text-brand-white">
                    {about.ourVision.heading}
                  </h2>
                  <div className="max-w-[60ch] space-y-3.5 text-[15px] sm:text-base leading-[1.7] text-brand-border/90">
                    {about.ourVision.paragraphs.map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal>
              <div className="grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-16">
                <div className="min-w-0 order-2 space-y-4 border border-brand-white/20 bg-brand-black/65 p-6 backdrop-blur-[2px] sm:p-10 lg:order-1 lg:col-span-6 lg:p-12">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-white/75">
                    {about.ourMission.eyebrow}
                  </p>
                  <h2 className="font-serif text-[clamp(1.6rem,3.2vw,2.25rem)] font-semibold leading-[1.15] text-brand-white">
                    {about.ourMission.heading}
                  </h2>
                  <div className="max-w-[60ch] space-y-3.5 text-[15px] sm:text-base leading-[1.7] text-brand-border/90">
                    {about.ourMission.paragraphs.map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    ))}
                  </div>
                </div>
                <div className="min-w-0 order-1 lg:order-2 lg:col-span-6">
                  <div className="overflow-hidden border border-brand-white/25 bg-brand-black/40">
                    <img
                      src={outreachCompassionImg}
                      alt="Bringing Faith Into Everyday Life"
                      className="aspect-[4/3] w-full object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
                    />
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Our Purpose */}
        <section className="w-full bg-transparent">
          <div className="w-full px-4 py-14 sm:px-8 sm:py-20 lg:px-12 xl:px-16">
            <Reveal>
              <div className="mx-auto max-w-5xl text-center">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-white/75">
                  {about.ourPurpose.eyebrow}
                </p>
                <p className="mt-5 font-serif text-[clamp(1.35rem,3vw,2.25rem)] font-medium leading-snug text-brand-white">
                  {about.ourPurpose.statement}
                </p>
              </div>
            </Reveal>
          </div>
        </section>
      </div>
    </div>
  );
}
