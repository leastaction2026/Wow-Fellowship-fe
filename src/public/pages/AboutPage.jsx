import aboutBgImg from '../../assets/about-bg.jpg';
import aboutHeroPrayerImg from '../../assets/about-hero-prayer.jpg';
import aboutMissionFellowshipImg from '../../assets/about-mission-fellowship.jpg';
import aboutVisionWorshipImg from '../../assets/about-vision-worship.jpg';
import { getScrollAnimProps, useSectionInView } from '../../hooks/useSectionInView';
import { APPROVED_WEBSITE_CONTENT } from '../data/approvedContent';

export function AboutPage() {
  const about = APPROVED_WEBSITE_CONTENT.about;

  const [whoRef, whoVisible] = useSectionInView(0.05);
  const [storyRef, storyVisible] = useSectionInView(0.1);
  const [visionRef, visionVisible] = useSectionInView(0.1);
  const [missionRef, missionVisible] = useSectionInView(0.1);
  const [purposeRef, purposeVisible] = useSectionInView(0.1);

  const whoEyebrowAnim = getScrollAnimProps(whoVisible, { direction: 'left', distance: 28, delayMs: 0 });
  const whoHeadingAnim = getScrollAnimProps(whoVisible, { direction: 'left', distance: 32, delayMs: 80 });
  const whoPhotoAnim = getScrollAnimProps(whoVisible, { direction: 'right', distance: 36, delayMs: 120 });

  const storyEyebrowAnim = getScrollAnimProps(storyVisible, { direction: 'left', distance: 26, delayMs: 0 });
  const storyHeadingAnim = getScrollAnimProps(storyVisible, { direction: 'right', distance: 28, delayMs: 90 });

  const visionPhotoAnim = getScrollAnimProps(visionVisible, { direction: 'left', distance: 36, delayMs: 100 });
  const visionCardAnim = getScrollAnimProps(visionVisible, { direction: 'right', distance: 36, delayMs: 100 });
  const visionEyebrowAnim = getScrollAnimProps(visionVisible, { direction: 'right', distance: 26, delayMs: 150 });
  const visionHeadingAnim = getScrollAnimProps(visionVisible, { direction: 'right', distance: 28, delayMs: 210 });

  const missionCardAnim = getScrollAnimProps(missionVisible, { direction: 'left', distance: 36, delayMs: 100 });
  const missionEyebrowAnim = getScrollAnimProps(missionVisible, { direction: 'left', distance: 26, delayMs: 150 });
  const missionHeadingAnim = getScrollAnimProps(missionVisible, { direction: 'left', distance: 28, delayMs: 210 });
  const missionPhotoAnim = getScrollAnimProps(missionVisible, { direction: 'right', distance: 36, delayMs: 100 });

  const purposeEyebrowAnim = getScrollAnimProps(purposeVisible, { direction: 'left', distance: 24, delayMs: 0 });
  const purposeStatementAnim = getScrollAnimProps(purposeVisible, { direction: 'right', distance: 28, delayMs: 110 });

  return (
    <div
      style={{
        backgroundColor: '#000000',
        backgroundImage: `url(${aboutBgImg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center center',
        backgroundRepeat: 'no-repeat',
      }}
      className="relative w-full min-h-screen overflow-x-hidden text-brand-white"
    >
      {/* Subtle Uniform Dark Scrim to Guarantee Text Contrast Across Every Region */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-brand-black/35"
      />

      <div className="relative z-10">
        {/* Who We Are */}
        <section
          ref={whoRef}
          className="w-full overflow-hidden border-b border-brand-white/15 bg-brand-black/80 lg:border-b-0 lg:bg-transparent"
        >
          <div className="w-full px-4 py-9 sm:px-8 sm:py-14 lg:px-12 lg:py-20 xl:px-16">
            <div className="mx-auto grid max-w-[1380px] grid-cols-1 items-center gap-6 sm:gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-16">
              <div className="min-w-0 lg:col-span-6 space-y-4 sm:space-y-5">
                <p
                  className={`text-xs font-semibold uppercase tracking-[0.18em] text-brand-white/75 ${whoEyebrowAnim.className}`}
                  style={whoEyebrowAnim.style}
                >
                  {about.whoWeAre.eyebrow}
                </p>
                <h1
                  className={`font-serif text-[clamp(1.9rem,4.2vw,3.1rem)] font-semibold tracking-tight text-brand-white leading-[1.1] ${whoHeadingAnim.className}`}
                  style={whoHeadingAnim.style}
                >
                  {about.whoWeAre.heading}
                </h1>
                <div className="max-w-[62ch] space-y-3.5 sm:space-y-4 text-[15px] sm:text-base leading-[1.7] text-brand-border/90">
                  {about.whoWeAre.paragraphs.map((paragraph, index) => {
                    const pAnim = getScrollAnimProps(whoVisible, {
                      direction: 'left',
                      distance: 30,
                      delayMs: Math.min(150 + index * 70, 380),
                    });
                    return (
                      <p key={index} className={pAnim.className} style={pAnim.style}>
                        {paragraph}
                      </p>
                    );
                  })}
                </div>
              </div>
              <div
                className={`min-w-0 lg:col-span-6 ${whoPhotoAnim.className}`}
                style={whoPhotoAnim.style}
              >
                <div className="group overflow-hidden border border-brand-white/25 bg-brand-black/40 transition-all duration-500 ease-out hover:-translate-y-1.5 hover:border-brand-white/75 hover:shadow-[0_22px_48px_rgba(255,255,255,0.14)]">
                  <img
                    src={aboutHeroPrayerImg}
                    alt="Members of The WoW Fellowship gathered around Scripture in prayer"
                    className="aspect-[16/10] sm:aspect-[4/3] w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Our Story */}
        <section
          ref={storyRef}
          className="w-full overflow-hidden border-b border-brand-white/15 bg-[#141414]/85 lg:border-b-0 lg:bg-transparent"
        >
          <div className="w-full px-4 py-9 sm:px-8 sm:py-14 lg:px-12 lg:py-20 xl:px-16">
            <div className="mx-auto max-w-4xl space-y-4 sm:space-y-5 text-left lg:text-center">
              <p
                className={`text-xs font-semibold uppercase tracking-[0.18em] text-brand-white/75 ${storyEyebrowAnim.className}`}
                style={storyEyebrowAnim.style}
              >
                {about.ourStory.eyebrow}
              </p>
              <h2
                className={`font-serif text-[clamp(1.65rem,3.6vw,2.75rem)] font-semibold tracking-tight text-brand-white leading-[1.12] ${storyHeadingAnim.className}`}
                style={storyHeadingAnim.style}
              >
                {about.ourStory.heading}
              </h2>
              <div className="lg:mx-auto max-w-3xl space-y-3.5 sm:space-y-4 pt-1 sm:pt-2 text-[15px] sm:text-base leading-[1.7] text-brand-border/90">
                {about.ourStory.paragraphs.map((paragraph, index) => {
                  const pAnim = getScrollAnimProps(storyVisible, {
                    direction: 'up',
                    distance: 18,
                    delayMs: Math.min(165 + index * 75, 390),
                  });
                  return (
                    <p key={index} className={pAnim.className} style={pAnim.style}>
                      {paragraph}
                    </p>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Our Vision */}
        <section
          ref={visionRef}
          className="w-full overflow-hidden border-b border-brand-white/15 bg-brand-black/80 lg:border-b-0 lg:bg-transparent"
        >
          <div className="mx-auto w-full max-w-[1380px] px-4 py-9 sm:px-8 sm:py-14 lg:px-12 lg:py-16 xl:px-16">
            <div className="grid grid-cols-1 items-center gap-6 sm:gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-16">
              <div
                className={`min-w-0 order-2 lg:order-1 lg:col-span-6 ${visionPhotoAnim.className}`}
                style={visionPhotoAnim.style}
              >
                <div className="group overflow-hidden border border-brand-white/25 bg-brand-black/40 transition-all duration-500 ease-out hover:-translate-y-1.5 hover:border-brand-white/75 hover:shadow-[0_22px_48px_rgba(255,255,255,0.14)]">
                  <img
                    src={aboutVisionWorshipImg}
                    alt="Growing together in faith during worship"
                    className="aspect-[16/10] sm:aspect-[4/3] w-full object-cover object-[52%_42%] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
              </div>
              <div
                className={`min-w-0 order-1 lg:order-2 lg:col-span-6 ${visionCardAnim.className}`}
                style={visionCardAnim.style}
              >
                <div className="space-y-4 border border-brand-white/15 bg-brand-black/55 p-6 backdrop-blur-[2px] transition-all duration-500 ease-out hover:-translate-y-1.5 hover:border-brand-white/60 hover:bg-brand-black/80 hover:shadow-[0_22px_48px_rgba(255,255,255,0.1)] sm:p-8 lg:border-brand-white/20 lg:bg-brand-black/65 lg:p-12">
                  <p
                    className={`text-xs font-semibold uppercase tracking-[0.18em] text-brand-white/75 ${visionEyebrowAnim.className}`}
                    style={visionEyebrowAnim.style}
                  >
                    {about.ourVision.eyebrow}
                  </p>
                  <h2
                    className={`font-serif text-[clamp(1.6rem,3.2vw,2.25rem)] font-semibold leading-[1.15] text-brand-white ${visionHeadingAnim.className}`}
                    style={visionHeadingAnim.style}
                  >
                    {about.ourVision.heading}
                  </h2>
                  <div className="max-w-[60ch] space-y-3.5 text-[15px] sm:text-base leading-[1.7] text-brand-border/90">
                    {about.ourVision.paragraphs.map((paragraph, index) => {
                      const pAnim = getScrollAnimProps(visionVisible, {
                        direction: 'right',
                        distance: 28,
                        delayMs: Math.min(265 + index * 75, 420),
                      });
                      return (
                        <p key={index} className={pAnim.className} style={pAnim.style}>
                          {paragraph}
                        </p>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Our Mission */}
        <section
          ref={missionRef}
          className="w-full overflow-hidden border-b border-brand-white/15 bg-[#141414]/85 lg:border-b-0 lg:bg-transparent"
        >
          <div className="mx-auto w-full max-w-[1380px] px-4 py-9 sm:px-8 sm:py-14 lg:px-12 lg:py-16 xl:px-16">
            <div className="grid grid-cols-1 items-center gap-6 sm:gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-16">
              <div
                className={`min-w-0 order-1 lg:col-span-6 ${missionCardAnim.className}`}
                style={missionCardAnim.style}
              >
                <div className="space-y-4 border border-brand-white/15 bg-brand-black/55 p-6 backdrop-blur-[2px] transition-all duration-500 ease-out hover:-translate-y-1.5 hover:border-brand-white/60 hover:bg-brand-black/80 hover:shadow-[0_22px_48px_rgba(255,255,255,0.1)] sm:p-8 lg:border-brand-white/20 lg:bg-brand-black/65 lg:p-12">
                  <p
                    className={`text-xs font-semibold uppercase tracking-[0.18em] text-brand-white/75 ${missionEyebrowAnim.className}`}
                    style={missionEyebrowAnim.style}
                  >
                    {about.ourMission.eyebrow}
                  </p>
                  <h2
                    className={`font-serif text-[clamp(1.6rem,3.2vw,2.25rem)] font-semibold leading-[1.15] text-brand-white ${missionHeadingAnim.className}`}
                    style={missionHeadingAnim.style}
                  >
                    {about.ourMission.heading}
                  </h2>
                  <div className="max-w-[60ch] space-y-3.5 text-[15px] sm:text-base leading-[1.7] text-brand-border/90">
                    {about.ourMission.paragraphs.map((paragraph, index) => {
                      const pAnim = getScrollAnimProps(missionVisible, {
                        direction: 'left',
                        distance: 28,
                        delayMs: Math.min(265 + index * 75, 420),
                      });
                      return (
                        <p key={index} className={pAnim.className} style={pAnim.style}>
                          {paragraph}
                        </p>
                      );
                    })}
                  </div>
                </div>
              </div>
              <div
                className={`min-w-0 order-2 lg:col-span-6 ${missionPhotoAnim.className}`}
                style={missionPhotoAnim.style}
              >
                <div className="group overflow-hidden border border-brand-white/25 bg-brand-black/40 transition-all duration-500 ease-out hover:-translate-y-1.5 hover:border-brand-white/75 hover:shadow-[0_22px_48px_rgba(255,255,255,0.14)]">
                  <img
                    src={aboutMissionFellowshipImg}
                    alt="Fellowship community sharing Scripture and encouragement together"
                    className="aspect-[16/10] sm:aspect-[4/3] w-full object-cover object-[50%_40%] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Our Purpose */}
        <section ref={purposeRef} className="w-full overflow-hidden bg-brand-black/80 lg:bg-transparent">
          <div className="w-full px-4 py-10 sm:px-8 sm:py-16 lg:px-12 lg:py-20 xl:px-16">
            <div className="mx-auto max-w-5xl text-left lg:text-center">
              <p
                className={`text-xs font-semibold uppercase tracking-[0.18em] text-brand-white/75 ${purposeEyebrowAnim.className}`}
                style={purposeEyebrowAnim.style}
              >
                {about.ourPurpose.eyebrow}
              </p>
              <p
                className={`mt-4 sm:mt-5 font-serif text-[clamp(1.35rem,3vw,2.25rem)] font-medium leading-snug text-brand-white ${purposeStatementAnim.className}`}
                style={purposeStatementAnim.style}
              >
                {about.ourPurpose.statement}
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
