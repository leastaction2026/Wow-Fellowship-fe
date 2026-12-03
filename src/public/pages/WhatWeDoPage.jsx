import heroWorshipImg from '../../assets/hero-worship.jpg';
import outreachCompassionImg from '../../assets/outreach-compassion.jpg';
import wordScriptureImg from '../../assets/word-scripture.jpg';
import { Reveal } from '../../components/Reveal';
import { APPROVED_WEBSITE_CONTENT } from '../data/approvedContent';

const PILLAR_IMAGES = {
  worship: heroWorshipImg,
  outreach: outreachCompassionImg,
  word: wordScriptureImg,
};

export function WhatWeDoPage() {
  const page = APPROVED_WEBSITE_CONTENT.what_we_do;

  return (
    <div>
      {/* Intro */}
      <section className="w-full border-b border-brand-border bg-brand-white">
        <div className="w-full px-4 py-12 sm:px-8 sm:py-18 lg:px-12 lg:py-20 xl:px-16">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="font-serif text-[clamp(1.9rem,4.2vw,3rem)] font-semibold tracking-tight text-brand-black leading-[1.1]">
              {page.intro.heading}
            </h1>
            <p className="mt-4 font-serif text-[clamp(1.1rem,2vw,1.5rem)] italic text-brand-charcoal">
              {page.intro.subheading}
            </p>
          </div>
        </div>
      </section>

      {/* W — WORSHIP, O — OUTREACH, W — WORD */}
      {page.pillars.map((pillar, index) => {
        const isEven = index % 2 === 0;
        const imgSrc = PILLAR_IMAGES[pillar.key] || heroWorshipImg;

        return (
          <section
            key={pillar.heading}
            className={`w-full border-b border-brand-border ${
              isEven ? 'bg-brand-light' : 'bg-brand-white'
            }`}
          >
            <div className="w-full px-4 py-12 sm:px-8 sm:py-18 lg:px-12 lg:py-20 xl:px-16">
              <Reveal>
                <div className="grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-16">
                  <div className={`min-w-0 lg:col-span-6 space-y-4 ${isEven ? '' : 'lg:order-2'}`}>
                    <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-brand-charcoal">
                      {pillar.heading}
                    </h2>
                    <h3 className="font-serif text-[clamp(1.6rem,3.2vw,2.25rem)] font-semibold tracking-tight text-brand-black leading-[1.12]">
                      {pillar.subheading}
                    </h3>
                    <div className="max-w-[62ch] space-y-4 pt-1 text-[15px] sm:text-base leading-[1.7] text-brand-charcoal">
                      {pillar.paragraphs.map((paragraph, pIdx) => (
                        <p key={pIdx}>{paragraph}</p>
                      ))}
                    </div>
                  </div>

                  <div className={`min-w-0 lg:col-span-6 ${isEven ? '' : 'lg:order-1'}`}>
                    <div className="overflow-hidden border border-brand-border bg-brand-white">
                      <img
                        src={imgSrc}
                        alt={pillar.heading}
                        className="aspect-[4/3] w-full object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
                      />
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </section>
        );
      })}

      {/* Our Approach */}
      <section className="w-full border-b border-brand-border bg-brand-white">
        <div className="w-full px-4 py-12 sm:px-8 sm:py-18 lg:px-12 lg:py-20 xl:px-16">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-charcoal">
                {page.ourApproach.eyebrow}
              </p>
              <h2 className="mt-3 font-serif text-[clamp(1.65rem,3.4vw,2.25rem)] font-semibold tracking-tight text-brand-black leading-[1.15]">
                {page.ourApproach.heading}
              </h2>
            </div>

            <div className="mt-10 sm:mt-12 grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {page.ourApproach.items.map((item, idx) => (
                <div
                  key={item.title}
                  className={`border border-brand-border bg-brand-light p-6 sm:p-8 lg:p-10 transition-colors hover:border-brand-black ${
                    idx === 2 ? 'md:col-span-2 lg:col-span-1' : ''
                  }`}
                >
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-brand-black">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-brand-charcoal">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Three Pillars. One Purpose. (Black Banner) */}
      <section className="w-full bg-brand-black text-brand-white">
        <div className="w-full px-4 py-14 sm:px-8 sm:py-20 lg:px-12 xl:px-16">
          <Reveal>
            <div className="mx-auto max-w-5xl text-center">
              <h2 className="font-serif text-[clamp(1.75rem,4vw,3rem)] font-semibold tracking-wide text-brand-white leading-[1.12]">
                {page.closing.heading}
              </h2>
              <p className="mt-4 font-serif text-[clamp(1.1rem,2vw,1.5rem)] italic text-brand-border">
                {page.closing.subheading}
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
