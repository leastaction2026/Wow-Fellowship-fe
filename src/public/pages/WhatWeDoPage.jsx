import { HandHeart, Sprout, Users } from 'lucide-react';
import whatwedoClosingMountainsImg from '../../assets/whatwedo-closing-mountains.jpg';
import whatwedoHeroBibleImg from '../../assets/whatwedo-hero-bible.jpg';
import whatwedoOutreachImg from '../../assets/whatwedo-outreach.jpg';
import whatwedoWordImg from '../../assets/whatwedo-word.jpg';
import whatwedoWorshipImg from '../../assets/whatwedo-worship.jpg';
import { getScrollAnimProps, useSectionInView } from '../../hooks/useSectionInView';
import { APPROVED_WEBSITE_CONTENT } from '../data/approvedContent';

const APPROACH_ICONS = [Users, Sprout, HandHeart];
const getAnimProps = getScrollAnimProps;

function PillarImage({ index, alt }) {
  if (index === 0) {
    return (
      <div className="relative mx-auto w-full max-w-[600px] overflow-hidden pr-3 pb-2.5 sm:pr-4 sm:pb-3">
        <div
          aria-hidden="true"
          className="worship-polygon-clip pointer-events-none absolute inset-0 translate-x-2.5 translate-y-2 bg-[#EFEFEF] sm:translate-x-3.5 sm:translate-y-2.5"
        />
        <div className="worship-polygon-clip relative overflow-hidden bg-brand-light">
          <img
            src={whatwedoWorshipImg}
            alt={alt}
            className="aspect-[16/10] w-full object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
          />
        </div>
      </div>
    );
  }

  if (index === 1) {
    return (
      <div className="mx-auto w-full max-w-[580px] overflow-hidden rounded-tl-[44px] rounded-br-[44px] rounded-tr-[4px] rounded-bl-[4px] sm:rounded-tl-[68px] sm:rounded-br-[68px] bg-brand-white">
        <img
          src={whatwedoOutreachImg}
          alt={alt}
          className="aspect-[16/10] w-full object-cover object-[50%_22%] transition-transform duration-700 hover:scale-[1.02]"
        />
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-[580px]">
      <div className="word-brush-mask overflow-hidden">
        <img
          src={whatwedoWordImg}
          alt={alt}
          className="aspect-[16/10] w-full object-cover object-[50%_58%] transition-transform duration-700 hover:scale-[1.02]"
        />
      </div>
    </div>
  );
}

function PillarSection({ pillar, index }) {
  const [sectionRef, visible] = useSectionInView(0.08);
  const textFirstOnDesktop = index % 2 === 0;
  const textDirection = textFirstOnDesktop ? 'left' : 'right';
  const imageDirection = textFirstOnDesktop ? 'right' : 'left';
  const sectionNumber = String(index + 1).padStart(2, '0');
  const isAlternateSurface = index % 2 === 1;

  const numberAnim = getAnimProps(visible, {
    direction: textDirection,
    distance: 26,
    delayMs: 0,
  });
  const eyebrowAnim = getAnimProps(visible, {
    direction: textDirection,
    distance: 30,
    delayMs: 70,
  });
  const headingAnim = getAnimProps(visible, {
    direction: textDirection,
    distance: 34,
    delayMs: 130,
  });
  const imageAnim = getAnimProps(visible, {
    direction: imageDirection,
    distance: 36,
    delayMs: 120,
  });

  const numberColumn = (
    <span
      aria-hidden="true"
      className={`hidden md:block shrink-0 select-none font-serif md:text-[3.75rem] lg:text-[4.25rem] xl:text-[4.65rem] italic font-normal leading-[0.86] ${
        isAlternateSurface ? 'text-[#DADADA]' : 'text-[#DCDCDC]'
      } ${numberAnim.className}`}
      style={numberAnim.style}
    >
      {sectionNumber}
    </span>
  );

  const verticalDivider = (
    <span
      aria-hidden="true"
      className={`hidden md:block mt-1 w-px self-stretch shrink-0 ${
        isAlternateSurface ? 'bg-[#DCDCDC]' : 'bg-[#E2E2E2]'
      } ${numberAnim.className}`}
      style={numberAnim.style}
    />
  );

  const textColumn = (
    <div className={`min-w-0 ${textFirstOnDesktop ? 'lg:col-span-6' : 'order-1 lg:order-2 lg:col-span-6'}`}>
      <div className="flex items-start md:gap-5 lg:gap-6">
        {textFirstOnDesktop && numberColumn}
        {textFirstOnDesktop && verticalDivider}
        <div className="min-w-0 flex-1 space-y-3 sm:space-y-3.5">
          <h2
            className={`text-xs sm:text-[13px] font-semibold uppercase tracking-[0.2em] text-[#555555] ${eyebrowAnim.className}`}
            style={eyebrowAnim.style}
          >
            {pillar.heading}
          </h2>
          <h3
            className={`font-serif text-[1.65rem] sm:text-[2.05rem] lg:text-[2.25rem] xl:text-[2.45rem] font-semibold leading-[1.15] tracking-tight text-brand-black ${headingAnim.className}`}
            style={headingAnim.style}
          >
            {pillar.subheading}
          </h3>
          <div className="space-y-3 pt-1 text-[15.5px] sm:text-[16.5px] lg:text-[17px] leading-[1.72] text-[#333333]">
            {pillar.paragraphs.map((paragraph, pIdx) => {
              const paragraphAnim = getAnimProps(visible, {
                direction: textDirection,
                distance: 32,
                delayMs: Math.min(190 + pIdx * 65, 385),
              });
              return (
                <p key={pIdx} className={paragraphAnim.className} style={paragraphAnim.style}>
                  {paragraph}
                </p>
              );
            })}
          </div>
        </div>
        {!textFirstOnDesktop && verticalDivider}
        {!textFirstOnDesktop && numberColumn}
      </div>
    </div>
  );

  const imageColumn = (
    <div
      className={`min-w-0 ${
        textFirstOnDesktop ? 'lg:col-span-6' : 'order-2 lg:order-1 lg:col-span-6'
      } ${imageAnim.className}`}
      style={imageAnim.style}
    >
      <PillarImage index={index} alt={pillar.heading} />
    </div>
  );

  return (
    <section
      ref={sectionRef}
      className={`w-full overflow-hidden border-b ${
        isAlternateSurface
          ? 'border-[#E8E8E8] bg-[#F4F4F4]'
          : 'border-[#EBEBEB] bg-brand-white'
      }`}
    >
      <div className="mx-auto max-w-[1260px] px-4 py-9 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-7 sm:gap-9 lg:grid-cols-12 lg:gap-12">
          {textFirstOnDesktop ? (
            <>
              {textColumn}
              {imageColumn}
            </>
          ) : (
            <>
              {imageColumn}
              {textColumn}
            </>
          )}
        </div>
      </div>
    </section>
  );
}

function OurApproachSection({ ourApproach, sectionIndex }) {
  const [sectionRef, visible] = useSectionInView(0.08);
  const headerDirection = sectionIndex % 2 === 1 ? 'right' : 'left';
  const cardsDirection = sectionIndex % 2 === 1 ? 'left' : 'right';

  const headerAnim = getAnimProps(visible, {
    direction: headerDirection,
    distance: 28,
    delayMs: 0,
  });

  return (
    <section ref={sectionRef} className="w-full overflow-hidden bg-brand-white">
      <div className="mx-auto max-w-[1240px] px-4 py-10 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
        <div className={`mx-auto max-w-3xl text-center ${headerAnim.className}`} style={headerAnim.style}>
          <div className="inline-flex items-center justify-center gap-3">
            <span className="h-px w-6 sm:w-8 bg-[#D9D9D9]" aria-hidden="true" />
            <p className="text-xs sm:text-[13px] font-semibold uppercase tracking-[0.22em] text-[#555555]">
              {ourApproach.eyebrow}
            </p>
            <span className="h-px w-6 sm:w-8 bg-[#D9D9D9]" aria-hidden="true" />
          </div>
          <h2 className="mt-3 font-serif text-[clamp(1.7rem,3.5vw,2.55rem)] font-semibold tracking-tight text-brand-black leading-[1.15]">
            {ourApproach.heading}
          </h2>
        </div>

        <div className="mt-8 sm:mt-11 grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-7">
          {ourApproach.items.map((item, idx) => {
            const Icon = APPROACH_ICONS[idx] || Users;
            const cardAnim = getAnimProps(visible, {
              direction: cardsDirection,
              distance: 28,
              delayMs: 90 + idx * 90,
            });
            return (
              <div key={item.title} className={`h-full ${cardAnim.className}`} style={cardAnim.style}>
                <div className="group flex h-full flex-col items-center rounded-xl border border-[#E5E5E5] bg-[#F5F5F5] px-6 py-8 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#A3A3A3] hover:shadow-[0_14px_30px_rgba(0,0,0,0.06)] sm:px-7 sm:py-9 lg:px-8 lg:py-10">
                  <Icon
                    className="mb-3.5 h-9 w-9 sm:h-10 sm:w-10 lg:h-11 lg:w-11 text-brand-black transition-transform duration-300 group-hover:scale-110"
                    strokeWidth={1.4}
                    aria-hidden="true"
                  />
                  <h3 className="font-serif text-[1.4rem] sm:text-[1.5rem] lg:text-[1.6rem] font-semibold text-brand-black">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 max-w-[30ch] text-[14.5px] sm:text-[15.5px] lg:text-[16px] leading-[1.65] text-[#444444]">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ClosingBannerSection({ closing, sectionIndex }) {
  const [sectionRef, visible] = useSectionInView(0.1);
  const headingDirection = sectionIndex % 2 === 0 ? 'left' : 'right';
  const subheadingDirection = sectionIndex % 2 === 0 ? 'right' : 'left';

  const headingAnim = getAnimProps(visible, {
    direction: headingDirection,
    distance: 28,
    delayMs: 0,
  });
  const subheadingAnim = getAnimProps(visible, {
    direction: subheadingDirection,
    distance: 28,
    delayMs: 110,
  });
  const ruleAnim = getAnimProps(visible, {
    direction: 'up',
    distance: 12,
    delayMs: 190,
  });

  return (
    <section ref={sectionRef} className="relative w-full overflow-hidden bg-[#141414] text-brand-white">
      <img
        src={whatwedoClosingMountainsImg}
        alt="Monochrome mountain landscape with cross silhouette"
        className="absolute inset-0 h-full w-full object-cover object-[76%_36%] sm:object-[50%_38%]"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-brand-black/45" />
      <div className="relative z-10 mx-auto max-w-4xl px-4 py-12 text-center sm:px-8 sm:py-16 lg:py-22">
        <h2
          className={`font-serif text-[clamp(1.6rem,4vw,2.95rem)] font-semibold uppercase tracking-[0.04em] text-brand-white leading-[1.14] ${headingAnim.className}`}
          style={headingAnim.style}
        >
          {closing.heading}
        </h2>
        <p
          className={`mt-3 font-serif text-[16px] sm:text-[20px] lg:text-[22px] italic text-brand-white/90 ${subheadingAnim.className}`}
          style={subheadingAnim.style}
        >
          {closing.subheading}
        </p>
        <span
          aria-hidden="true"
          className={`mx-auto mt-4 block h-px w-14 bg-brand-white/55 ${ruleAnim.className}`}
          style={ruleAnim.style}
        />
      </div>
    </section>
  );
}

export function WhatWeDoPage() {
  const page = APPROVED_WEBSITE_CONTENT.what_we_do;
  const pillarsCount = page.pillars.length;

  return (
    <div className="w-full overflow-x-hidden bg-brand-white text-brand-black">
      {/* 1. Hero Section */}
      <section className="relative w-full overflow-hidden border-b border-brand-border bg-brand-white text-brand-black">
        <img
          src={whatwedoHeroBibleImg}
          alt="Open Bible in monochrome lighting"
          className="absolute inset-0 h-full w-full object-cover object-[70%_62%] sm:object-[78%_60%] lg:object-[80%_62%]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(255,255,255,0.97) 0%, rgba(255,255,255,0.92) 48%, rgba(255,255,255,0.52) 78%, rgba(255,255,255,0.35) 100%)',
          }}
        />
        <div className="relative z-10 mx-auto max-w-[1260px] px-4 py-11 sm:px-8 sm:py-16 lg:px-12 lg:py-22">
          <div className="max-w-xl min-w-0">
            <div className="flex items-center gap-3">
              <span className="text-xs sm:text-[13px] font-semibold uppercase tracking-[0.22em] text-[#555555]">
                WHAT WE DO
              </span>
              <span className="h-px w-10 sm:w-12 bg-brand-black/35" aria-hidden="true" />
            </div>

            <h1 className="mt-3.5 font-serif text-[clamp(1.75rem,4.5vw,3.65rem)] font-semibold uppercase tracking-[0.02em] leading-[1.08] text-brand-black max-w-[13ch] break-words">
              {page.intro.heading}
            </h1>

            <p className="mt-3.5 font-serif text-[16px] sm:text-[20px] lg:text-[21px] italic text-[#333333] leading-snug">
              {page.intro.subheading}
            </p>
          </div>
        </div>
      </section>

      {/* 2–4. Worship (01), Outreach (02), Word (03) & any additional pillars */}
      {page.pillars.map((pillar, index) => (
        <PillarSection key={pillar.heading || index} pillar={pillar} index={index} />
      ))}

      {/* 5. Our Approach Section */}
      <OurApproachSection ourApproach={page.ourApproach} sectionIndex={pillarsCount} />

      {/* 6. Closing Banner */}
      <ClosingBannerSection closing={page.closing} sectionIndex={pillarsCount + 1} />
    </div>
  );
}
