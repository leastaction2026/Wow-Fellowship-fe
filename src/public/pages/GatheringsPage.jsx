import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Clock,
  Heart,
  MapPin,
  Music,
  Sprout,
  Users,
} from 'lucide-react';
import gatheringsApproachFellowshipImg from '../../assets/gatherings-approach-fellowship.jpg';
import gatheringsHeroWorshipImg from '../../assets/gatherings-hero-worship.jpg';
import gatheringsIntroCommunityImg from '../../assets/gatherings-intro-community.jpg';
import whatwedoClosingMountainsImg from '../../assets/whatwedo-closing-mountains.jpg';
import { getScrollAnimProps, useSectionInView } from '../../hooks/useSectionInView';
import { LoadingState } from '../../components/ui/LoadingState';
import { APPROVED_WEBSITE_CONTENT } from '../data/approvedContent';
import { publicService } from '../../services/public.service';
import { formatDate } from '../../utils/formatters';

function PrayingHandsIcon({ className = '' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 3v3" />
      <path d="M8.5 5l1.5 2" />
      <path d="M15.5 5L14 7" />
      <path d="M12 9c-1.1 0-1.8.9-2 2.2L8.5 17l-2 1.8a1.5 1.5 0 0 0 1 2.6h9a1.5 1.5 0 0 0 1-2.6l-2-1.8-1.5-5.8C13.8 9.9 13.1 9 12 9z" />
      <path d="M12 9v9" />
    </svg>
  );
}

const EXPECT_TITLES_FRIENDLY = {
  'WORSHIP & PRAISE': 'Worship & Praise',
  'PRAYER & INTERCESSION': 'Prayer & Intercession',
  'BIBLICAL TEACHINGS': 'Biblical Teachings',
  'SPIRITUAL CONVERSATIONS': 'Spiritual Conversations',
  'FELLOWSHIP & COMMUNITY ACTIVITIES': 'Fellowship & Community Activities',
};

const EXPECT_ICONS = [Music, PrayingHandsIcon, BookOpen, Users];

export function GatheringsPage() {
  const page = APPROVED_WEBSITE_CONTENT.gatherings;
  const approach = APPROVED_WEBSITE_CONTENT.what_we_do.ourApproach;
  const approachFeatureItems = approach.items.slice(1); // Grow Together, Reach Together

  const [introRef, introVisible] = useSectionInView(0.08);
  const [expectRef, expectVisible] = useSectionInView(0.08);
  const [approachRef, approachVisible] = useSectionInView(0.08);
  const [bannerRef, bannerVisible] = useSectionInView(0.08);
  const [connectedRef, connectedVisible] = useSectionInView(0.1);

  const [upcomingGatherings, setUpcomingGatherings] = useState([]);
  const [loadingGatherings, setLoadingGatherings] = useState(true);
  const [gatheringsError, setGatheringsError] = useState('');

  useEffect(() => {
    let active = true;
    publicService
      .getUpcomingGatherings()
      .then((list) => {
        if (active) {
          setUpcomingGatherings(list);
          setGatheringsError('');
        }
      })
      .catch(() => {
        if (active) {
          setUpcomingGatherings([]);
          setGatheringsError('Unable to load gathering announcements right now.');
        }
      })
      .finally(() => {
        if (active) setLoadingGatherings(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const [heroSubtitle, ...introBodyParagraphs] = page.intro.paragraphs;
  const primaryExpectItems = page.whatToExpect.items.slice(0, 4);
  const extraExpectItem = page.whatToExpect.items[4];

  const introFrameAnim = getScrollAnimProps(introVisible, {
    direction: 'right',
    distance: 34,
    delayMs: 130,
  });
  const expectHeaderAnim = getScrollAnimProps(expectVisible, {
    direction: 'up',
    distance: 18,
    delayMs: 0,
  });
  const expectExtraAnim = getScrollAnimProps(expectVisible, {
    direction: 'up',
    distance: 18,
    delayMs: 360,
  });
  const approachPhotoAnim = getScrollAnimProps(approachVisible, {
    direction: 'left',
    distance: 34,
    delayMs: 110,
  });
  const approachEyebrowAnim = getScrollAnimProps(approachVisible, {
    direction: 'right',
    distance: 28,
    delayMs: 0,
  });
  const approachHeadingAnim = getScrollAnimProps(approachVisible, {
    direction: 'right',
    distance: 32,
    delayMs: 90,
  });
  const bannerCardAnim = getScrollAnimProps(bannerVisible, {
    direction: 'up',
    distance: 22,
    delayMs: 0,
  });
  const bannerLeftAnim = getScrollAnimProps(bannerVisible, {
    direction: 'left',
    distance: 26,
    delayMs: 100,
  });
  const bannerHeadingAnim = getScrollAnimProps(bannerVisible, {
    direction: 'right',
    distance: 28,
    delayMs: 130,
  });
  const bannerCopyAnim = getScrollAnimProps(bannerVisible, {
    direction: 'right',
    distance: 28,
    delayMs: 210,
  });
  const bannerActionAnim = getScrollAnimProps(bannerVisible, {
    direction: 'up',
    distance: 18,
    delayMs: 300,
  });
  const connectedEyebrowAnim = getScrollAnimProps(connectedVisible, {
    direction: 'left',
    distance: 26,
    delayMs: 0,
  });
  const connectedHeadingAnim = getScrollAnimProps(connectedVisible, {
    direction: 'right',
    distance: 28,
    delayMs: 110,
  });
  const connectedActionAnim = getScrollAnimProps(connectedVisible, {
    direction: 'up',
    distance: 18,
    delayMs: 220,
  });

  return (
    <div className="w-full overflow-x-hidden bg-brand-white text-brand-black">
      {/* 1. Hero Section */}
      <section className="relative w-full overflow-hidden border-b border-brand-border bg-brand-white text-brand-black">
        <img
          src={gatheringsHeroWorshipImg}
          alt="Monochrome meadow landscape in natural light"
          className="absolute inset-0 h-full w-full object-cover object-center grayscale"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(255,255,255,0.97) 0%, rgba(255,255,255,0.90) 48%, rgba(255,255,255,0.48) 78%, rgba(255,255,255,0.32) 100%)',
          }}
        />
        <div className="relative z-10 mx-auto max-w-[1260px] px-4 py-12 sm:px-8 sm:py-18 lg:px-12 lg:py-22">
          <div className="max-w-2xl min-w-0">
            <div className="flex items-center gap-3">
              <span className="text-xs sm:text-[13px] font-semibold uppercase tracking-[0.22em] text-[#555555]">
                OUR GATHERINGS
              </span>
              <span className="h-px w-10 sm:w-12 bg-brand-black/35" aria-hidden="true" />
            </div>

            <h1 className="mt-3.5 font-serif text-[clamp(1.85rem,4.5vw,3.55rem)] font-semibold uppercase tracking-[0.02em] leading-[1.08] text-brand-black max-w-[16ch] break-words">
              {page.intro.heading}
            </h1>

            {heroSubtitle && (
              <p className="mt-3.5 font-serif text-[17px] sm:text-[20px] lg:text-[21px] italic text-[#333333] leading-snug">
                {heroSubtitle}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* 2. Introduction Section with Layered Floating Photo Frame */}
      <section ref={introRef} className="w-full overflow-hidden bg-brand-white">
        <div className="mx-auto max-w-[1260px] px-4 py-10 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
          <div className="grid grid-cols-1 items-center gap-9 lg:grid-cols-12 lg:gap-12">
            {/* Left: Introduction Copy with Vertical Black Divider */}
            <div className="min-w-0 lg:col-span-6">
              <div className="border-l-[1.5px] border-brand-black pl-5 sm:pl-7 space-y-4 text-[16px] sm:text-[17px] lg:text-[17.5px] leading-[1.76] text-[#222222]">
                {introBodyParagraphs.map((paragraph, index) => {
                  const pAnim = getScrollAnimProps(introVisible, {
                    direction: 'left',
                    distance: 32,
                    delayMs: index * 100,
                  });
                  return (
                    <p key={index} className={pAnim.className} style={pAnim.style}>
                      {paragraph}
                    </p>
                  );
                })}
              </div>
            </div>

            {/* Right: Overlapping Scrapbook Photo Frame Layers (Natural Colors) */}
            <div className={`min-w-0 lg:col-span-6 ${introFrameAnim.className}`} style={introFrameAnim.style}>
              <div className="group relative mx-auto w-full max-w-[550px] px-4 py-5 sm:px-6 sm:py-6">
                {/* Small decorative accent strokes at top-right */}
                <svg
                  viewBox="0 0 28 28"
                  fill="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute right-1 top-1 z-20 h-6 w-6 text-brand-black/80 transition-transform duration-500 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                >
                  <path d="M6 12L11 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  <path d="M12 16L20 11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  <path d="M14 21L23 20" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>

                {/* Back white frame layer */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-4 sm:inset-6 -rotate-3 border border-[#E5E5E5] bg-brand-white shadow-[0_10px_28px_rgba(0,0,0,0.08)] transition-transform duration-500 ease-out group-hover:-rotate-6"
                />
                {/* Middle white frame layer */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-4 sm:inset-6 rotate-2 border border-[#E5E5E5] bg-brand-white shadow-[0_12px_32px_rgba(0,0,0,0.1)] transition-transform duration-500 ease-out group-hover:rotate-3"
                />
                {/* Front photo frame */}
                <div className="relative z-10 -rotate-1 border border-[#E2E2E2] bg-brand-white p-2.5 sm:p-3 shadow-[0_16px_38px_rgba(0,0,0,0.14)] transition-all duration-500 ease-out group-hover:rotate-0 group-hover:-translate-y-1.5 group-hover:shadow-[0_24px_48px_rgba(0,0,0,0.18)]">
                  <div className="overflow-hidden">
                    <img
                      src={gatheringsIntroCommunityImg}
                      alt="The WoW Fellowship gathering together in community and fellowship"
                      className="aspect-[16/10] w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. What to Expect Section (Textured Light-Grey Band with Irregular Edges) */}
      <section ref={expectRef} className="gatherings-torn-paper w-full overflow-hidden bg-[#F2F2F2]">
        <div className="mx-auto max-w-[1260px] px-4 py-12 sm:px-8 sm:py-18 lg:px-12">
          <div className={`text-center ${expectHeaderAnim.className}`} style={expectHeaderAnim.style}>
            <div className="inline-flex items-center justify-center gap-3 sm:gap-4">
              <span className="h-px w-8 sm:w-12 bg-[#CCCCCC]" aria-hidden="true" />
              <h2 className="text-xs sm:text-[13px] font-bold uppercase tracking-[0.22em] text-brand-black">
                {page.whatToExpect.heading}
              </h2>
              <span className="h-px w-8 sm:w-12 bg-[#CCCCCC]" aria-hidden="true" />
            </div>
          </div>

          {/* 4 Equally Spaced Editorial Columns */}
          <div className="mt-9 sm:mt-11 grid grid-cols-1 gap-y-6 min-[420px]:grid-cols-2 lg:grid-cols-4 lg:gap-y-0 lg:divide-x lg:divide-[#D9D9D9]">
            {primaryExpectItems.map((item, idx) => {
              const Icon = EXPECT_ICONS[idx] || Music;
              const displayTitle = EXPECT_TITLES_FRIENDLY[item.title] || item.title;
              const colAnim = getScrollAnimProps(expectVisible, {
                direction: 'up',
                distance: 22,
                delayMs: 80 + idx * 85,
              });
              return (
                <div key={item.title} className={colAnim.className} style={colAnim.style}>
                  <div className="group flex h-full flex-col items-center rounded-xl px-4 py-4 text-center transition-all duration-300 ease-out hover:-translate-y-1 hover:bg-brand-white/60 sm:px-6 lg:px-7">
                    <Icon
                      className="h-10 w-10 sm:h-11 sm:w-11 text-brand-black transition-transform duration-300 ease-out group-hover:scale-110 group-hover:-translate-y-0.5"
                      strokeWidth={1.4}
                      aria-hidden="true"
                    />
                    <h3 className="mt-4 font-serif text-[1.3rem] sm:text-[1.42rem] lg:text-[1.5rem] font-semibold text-brand-black">
                      {displayTitle}
                    </h3>
                    <p className="mt-2.5 max-w-[28ch] text-[14px] sm:text-[15px] leading-[1.65] text-[#444444] transition-colors duration-300 group-hover:text-brand-black">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {extraExpectItem && (
            <div
              className={`mt-9 border-t border-[#DFDFDF] pt-5 text-center ${expectExtraAnim.className}`}
              style={expectExtraAnim.style}
            >
              <p className="text-[14px] sm:text-[15px] text-[#444444]">
                <span className="font-serif text-[15px] sm:text-base font-semibold text-brand-black">
                  {EXPECT_TITLES_FRIENDLY[extraExpectItem.title] || extraExpectItem.title}:{' '}
                </span>
                {extraExpectItem.description}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* 4. Our Approach Section */}
      <section ref={approachRef} className="w-full overflow-hidden bg-brand-white">
        <div className="mx-auto max-w-[1260px] px-4 py-10 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
          <div className="grid grid-cols-1 items-center gap-9 lg:grid-cols-12 lg:gap-12">
            {/* Left: Grayscale Fellowship Photo with Brush-Stroke Edges */}
            <div
              className={`min-w-0 order-2 lg:order-1 lg:col-span-6 ${approachPhotoAnim.className}`}
              style={approachPhotoAnim.style}
            >
              <div className="group mx-auto w-full max-w-[580px]">
                <div className="word-brush-mask overflow-hidden">
                  <img
                    src={gatheringsApproachFellowshipImg}
                    alt="Fellowship friends growing together in conversation and Scripture"
                    className="aspect-[16/10] w-full object-cover object-[50%_28%] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
              </div>
            </div>

            {/* Right: Thin Vertical Divider + Approach Copy & 2 Feature Items */}
            <div className="min-w-0 order-1 lg:order-2 lg:col-span-6 lg:border-l lg:border-[#E0E0E0] lg:pl-11">
              <div className="space-y-3">
                <p
                  className={`text-xs sm:text-[13px] font-semibold uppercase tracking-[0.2em] text-[#555555] ${approachEyebrowAnim.className}`}
                  style={approachEyebrowAnim.style}
                >
                  {approach.eyebrow}
                </p>
                <h2
                  className={`font-serif text-[1.9rem] sm:text-[2.25rem] lg:text-[2.55rem] font-semibold leading-[1.14] tracking-tight text-brand-black ${approachHeadingAnim.className}`}
                  style={approachHeadingAnim.style}
                >
                  {approach.heading}
                </h2>
              </div>

              <div className="mt-7 space-y-4">
                {approachFeatureItems.map((item, idx) => {
                  const Icon = idx === 0 ? Sprout : Heart;
                  const itemAnim = getScrollAnimProps(approachVisible, {
                    direction: 'right',
                    distance: 32,
                    delayMs: 180 + idx * 95,
                  });
                  return (
                    <div key={item.title} className={itemAnim.className} style={itemAnim.style}>
                      <div className="group -mx-3 flex items-start gap-4 rounded-xl p-3 transition-all duration-300 ease-out hover:bg-[#F5F5F5]">
                        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#EFEFEF] text-brand-black transition-all duration-300 ease-out group-hover:scale-105 group-hover:bg-brand-black group-hover:text-brand-white">
                          <Icon className="h-5.5 w-5.5 sm:h-6 sm:w-6" strokeWidth={1.6} aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <h3 className="font-serif text-[1.3rem] sm:text-[1.4rem] font-semibold text-brand-black">
                            {item.title}
                          </h3>
                          <p className="mt-1.5 text-[14.5px] sm:text-[15.5px] leading-[1.65] text-[#444444] transition-colors duration-300 group-hover:text-brand-black">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Upcoming Gathering Banner (Live API + Mountain/Cross Coming Soon Banner) */}
      <section ref={bannerRef} className="w-full overflow-hidden bg-brand-white">
        <div className="mx-auto max-w-[1260px] px-4 pb-12 pt-2 sm:px-8 sm:pb-18 lg:px-12">
          {loadingGatherings ? (
            <LoadingState label="Loading gathering announcements..." />
          ) : upcomingGatherings.length > 0 ? (
            <div className="space-y-8">
              <div className={`text-center ${bannerCardAnim.className}`} style={bannerCardAnim.style}>
                <p className="text-xs sm:text-[13px] font-semibold uppercase tracking-[0.25em] text-brand-charcoal">
                  UPCOMING FELLOWSHIP GATHERINGS
                </p>
                <h2 className="mt-3 font-serif text-3xl font-semibold text-brand-black sm:text-4xl lg:text-[2.5rem]">
                  Gathering Announcements
                </h2>
              </div>

              <div className="space-y-6">
                {upcomingGatherings.map((gathering, idx) => {
                  const cardAnim = getScrollAnimProps(bannerVisible, {
                    direction: idx % 2 === 0 ? 'left' : 'right',
                    distance: 30,
                    delayMs: 90 + idx * 100,
                  });
                  return (
                    <div key={gathering._id} className={cardAnim.className} style={cardAnim.style}>
                      <article className="group overflow-hidden rounded-2xl border border-brand-black bg-brand-white transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_18px_38px_rgba(0,0,0,0.1)]">
                        <div className="grid grid-cols-1 md:grid-cols-12">
                          {gathering.coverImage?.url && (
                            <div className="overflow-hidden border-b border-brand-border bg-brand-light md:col-span-4 md:border-b-0 md:border-r">
                              <img
                                src={gathering.coverImage.url}
                                alt={gathering.coverImage.altText || gathering.title}
                                className="aspect-[4/3] w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03] md:aspect-auto md:h-full"
                              />
                            </div>
                          )}
                          <div
                            className={`${
                              gathering.coverImage?.url ? 'md:col-span-8' : 'md:col-span-12'
                            } space-y-4 p-7 sm:p-10`}
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="border border-brand-black bg-brand-black px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-brand-white">
                                UPCOMING
                              </span>
                              {gathering.announcement && (
                                <span className="text-xs sm:text-sm font-medium text-brand-charcoal">
                                  {gathering.announcement}
                                </span>
                              )}
                            </div>

                            <h3 className="font-serif text-2xl font-semibold text-brand-black sm:text-[2rem]">
                              {gathering.title}
                            </h3>

                            <p className="text-[15px] sm:text-base leading-relaxed text-brand-charcoal whitespace-pre-wrap">
                              {gathering.description}
                            </p>

                            <div className="flex flex-wrap gap-5 pt-2 text-xs sm:text-sm font-medium text-brand-black">
                              {gathering.eventDate && (
                                <span className="inline-flex items-center gap-1.5">
                                  <Calendar className="h-4 w-4" />
                                  {formatDate(gathering.eventDate)}
                                </span>
                              )}
                              {gathering.startTime && (
                                <span className="inline-flex items-center gap-1.5">
                                  <Clock className="h-4 w-4" />
                                  {gathering.startTime}
                                  {gathering.endTime ? ` – ${gathering.endTime}` : ''}
                                </span>
                              )}
                              {gathering.venue && (
                                <span className="inline-flex items-center gap-1.5">
                                  <MapPin className="h-4 w-4" />
                                  {gathering.venue}
                                </span>
                              )}
                            </div>

                            <div className="pt-2">
                              <Link
                                to="/contact"
                                className="inline-flex min-h-[46px] w-full sm:w-auto items-center justify-center rounded-xl border border-brand-black bg-brand-black px-7 py-3 text-[13px] font-semibold uppercase tracking-[0.16em] text-brand-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-charcoal hover:shadow-[0_10px_24px_rgba(0,0,0,0.16)]"
                              >
                                {page.comingSoon.button.label}
                              </Link>
                            </div>
                          </div>
                        </div>
                      </article>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className={bannerCardAnim.className} style={bannerCardAnim.style}>
              <div className="group relative overflow-hidden rounded-2xl border border-[#E0E0E0] bg-[#EAEAEA] shadow-[0_6px_24px_rgba(0,0,0,0.05)] transition-all duration-500 ease-out hover:-translate-y-1 hover:border-[#BDBDBD] hover:shadow-[0_20px_44px_rgba(0,0,0,0.1)]">
                {/* Grayscale mountain landscape + cross silhouette on right */}
                <img
                  src={whatwedoClosingMountainsImg}
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[82%_36%] opacity-80 transition-transform duration-700 ease-out group-hover:scale-[1.025] sm:object-[80%_34%]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(244,244,244,0.95) 0%, rgba(242,242,242,0.82) 52%, rgba(235,235,235,0.28) 100%)',
                  }}
                />

                <div className="relative z-10 flex flex-col items-center gap-6 px-6 py-10 sm:px-12 sm:py-12 md:flex-row md:items-center md:gap-9 lg:px-14 lg:py-14">
                  {/* Left: Calendar Icon + Vertical Divider */}
                  <div
                    className={`flex items-center gap-7 shrink-0 ${bannerLeftAnim.className}`}
                    style={bannerLeftAnim.style}
                  >
                    <Calendar
                      className="h-10 w-10 sm:h-11 sm:w-11 text-brand-black transition-transform duration-300 group-hover:scale-110"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                    <span
                      aria-hidden="true"
                      className="hidden md:block h-32 w-px bg-[#D0D0D0]"
                    />
                  </div>

                  {/* Center Content */}
                  <div className="flex-1 text-center md:pr-20 lg:pr-28">
                    {gatheringsError && (
                      <p className="mb-2 text-xs text-brand-charcoal">{gatheringsError}</p>
                    )}
                    <h2
                      className={`font-serif text-[1.55rem] sm:text-[2rem] lg:text-[2.25rem] font-semibold uppercase tracking-[0.02em] leading-[1.15] text-brand-black ${bannerHeadingAnim.className}`}
                      style={bannerHeadingAnim.style}
                    >
                      {page.comingSoon.heading}
                    </h2>
                    <div
                      className={`mt-3 space-y-1.5 text-[14.5px] sm:text-[16px] leading-[1.68] text-[#333333] ${bannerCopyAnim.className}`}
                      style={bannerCopyAnim.style}
                    >
                      {page.comingSoon.paragraphs.map((paragraph, index) => (
                        <p key={index}>{paragraph}</p>
                      ))}
                      <p className="pt-2 font-serif text-[16px] sm:text-[19px] italic text-[#222222]">
                        {page.comingSoon.closingLine}
                      </p>
                    </div>
                    <div className={`mt-6 ${bannerActionAnim.className}`} style={bannerActionAnim.style}>
                      <Link
                        to={page.comingSoon.button.href}
                        className="group/btn inline-flex min-h-[46px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-brand-black px-7 py-3.5 text-[13px] font-semibold uppercase tracking-[0.12em] text-brand-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-charcoal hover:shadow-[0_10px_24px_rgba(0,0,0,0.18)]"
                      >
                        <span>{page.comingSoon.button.label}</span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 6. Stay Connected Section */}
      <section ref={connectedRef} className="relative w-full overflow-hidden border-t border-brand-border bg-brand-white text-brand-black">
        {/* Subtle flowing curved line patterns near bottom */}
        <svg
          viewBox="0 0 1440 160"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 w-full opacity-15 sm:h-32"
        >
          <path
            d="M-40 110 C 260 40, 560 155, 860 95 C 1120 42, 1300 120, 1480 75"
            stroke="#000000"
            strokeWidth="1.2"
          />
          <path
            d="M-40 135 C 240 70, 540 170, 880 118 C 1140 78, 1320 145, 1480 105"
            stroke="#555555"
            strokeWidth="0.9"
          />
          <path
            d="M-40 155 C 300 95, 620 165, 940 132 C 1180 108, 1340 152, 1480 130"
            stroke="#888888"
            strokeWidth="0.7"
          />
        </svg>

        <div className="relative z-10 mx-auto max-w-4xl px-4 py-12 text-center sm:px-8 sm:py-16 lg:py-22">
          <div
            className={`inline-flex items-center justify-center gap-3 ${connectedEyebrowAnim.className}`}
            style={connectedEyebrowAnim.style}
          >
            <span className="h-px w-8 sm:w-10 bg-brand-black/30" aria-hidden="true" />
            <h2 className="text-xs sm:text-[13px] font-bold uppercase tracking-[0.22em] text-[#555555]">
              {page.stayConnected.heading}
            </h2>
            <span className="h-px w-8 sm:w-10 bg-brand-black/30" aria-hidden="true" />
          </div>

          <p
            className={`mx-auto mt-4 max-w-2xl font-serif text-[clamp(1.55rem,3.3vw,2.35rem)] font-normal leading-snug text-brand-black ${connectedHeadingAnim.className}`}
            style={connectedHeadingAnim.style}
          >
            {page.stayConnected.paragraph}
          </p>

          <div className={`mt-7 ${connectedActionAnim.className}`} style={connectedActionAnim.style}>
            <Link
              to={page.stayConnected.button.href}
              className="group/btn inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-brand-black px-8 py-3.5 text-[13px] font-semibold uppercase tracking-[0.12em] text-brand-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-charcoal hover:shadow-[0_12px_28px_rgba(0,0,0,0.16)]"
            >
              <span>{page.stayConnected.button.label}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
