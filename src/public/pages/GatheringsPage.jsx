import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, MapPin } from 'lucide-react';
import heroWorshipImg from '../../assets/hero-worship.jpg';
import { Reveal } from '../../components/Reveal';
import { LoadingState } from '../../components/ui/LoadingState';
import { APPROVED_WEBSITE_CONTENT } from '../data/approvedContent';
import { publicService } from '../../services/public.service';
import { formatDate } from '../../utils/formatters';

export function GatheringsPage() {
  const page = APPROVED_WEBSITE_CONTENT.gatherings;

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

  return (
    <div>
      {/* Coming Together in His Presence */}
      <section className="w-full border-b border-brand-border bg-brand-white">
        <div className="w-full px-4 py-12 sm:px-8 sm:py-18 lg:px-12 lg:py-20 xl:px-16">
          <div className="grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-16">
            <div className="min-w-0 lg:col-span-6 space-y-5">
              <h1 className="font-serif text-[clamp(1.9rem,4.2vw,3rem)] font-semibold tracking-tight text-brand-black leading-[1.1]">
                {page.intro.heading}
              </h1>
              <div className="max-w-[62ch] space-y-4 text-[15px] sm:text-base leading-[1.7] text-brand-charcoal">
                {page.intro.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>
            <div className="min-w-0 lg:col-span-6">
              <div className="overflow-hidden border border-brand-border bg-brand-light">
                <img
                  src={heroWorshipImg}
                  alt="Coming Together in His Presence"
                  className="aspect-[4/3] w-full object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What to Expect */}
      <section className="w-full border-b border-brand-border bg-brand-light">
        <div className="w-full px-4 py-12 sm:px-8 sm:py-18 lg:px-12 lg:py-20 xl:px-16">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="font-serif text-[clamp(1.65rem,3.4vw,2.25rem)] font-semibold tracking-tight text-brand-black leading-[1.15]">
                {page.whatToExpect.heading}
              </h2>
            </div>

            <div className="mt-10 sm:mt-12 grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {page.whatToExpect.items.map((item, idx) => (
                <div
                  key={item.title}
                  className={`border border-brand-border bg-brand-white p-6 sm:p-8 transition-colors hover:border-brand-black ${
                    idx === 2 ? 'md:col-span-2 lg:col-span-1' : ''
                  }`}
                >
                  <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-brand-black">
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

      {/* Published Gatherings OR Approved Coming Soon Section */}
      <section className="w-full border-b border-brand-border bg-brand-white">
        <div className="w-full px-4 py-12 sm:px-8 sm:py-18 lg:px-12 lg:py-20 xl:px-16">
          <Reveal>
            {loadingGatherings ? (
              <LoadingState label="Loading gathering announcements..." />
            ) : upcomingGatherings.length > 0 ? (
              <div className="space-y-8">
                <div className="text-center">
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-charcoal">
                    UPCOMING FELLOWSHIP GATHERINGS
                  </p>
                  <h2 className="mt-3 font-serif text-3xl font-semibold text-brand-black sm:text-4xl">
                    Gathering Announcements
                  </h2>
                </div>

                <div className="space-y-6">
                  {upcomingGatherings.map((gathering) => (
                    <article
                      key={gathering._id}
                      className="border border-brand-black bg-brand-white overflow-hidden"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-12">
                        {gathering.coverImage?.url && (
                          <div className="md:col-span-4 border-b md:border-b-0 md:border-r border-brand-border bg-brand-light">
                            <img
                              src={gathering.coverImage.url}
                              alt={gathering.coverImage.altText || gathering.title}
                              className="aspect-[4/3] md:aspect-auto md:h-full w-full object-cover object-center"
                            />
                          </div>
                        )}
                        <div
                          className={`${
                            gathering.coverImage?.url ? 'md:col-span-8' : 'md:col-span-12'
                          } p-6 sm:p-8 space-y-4`}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="border border-brand-black bg-brand-black px-2.5 py-1 text-[10px] font-semibold uppercase tracking-widest text-brand-white">
                              UPCOMING
                            </span>
                            {gathering.announcement && (
                              <span className="text-xs font-medium text-brand-charcoal">
                                {gathering.announcement}
                              </span>
                            )}
                          </div>

                          <h3 className="font-serif text-2xl font-semibold text-brand-black sm:text-3xl">
                            {gathering.title}
                          </h3>

                          <p className="text-sm leading-relaxed text-brand-charcoal whitespace-pre-wrap">
                            {gathering.description}
                          </p>

                          <div className="flex flex-wrap gap-5 pt-2 text-xs font-medium text-brand-black">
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
                              className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center border border-brand-black bg-brand-black px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-brand-white hover:bg-brand-charcoal transition-colors"
                            >
                              {page.comingSoon.button.label}
                            </Link>
                          </div>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            ) : (
              <div className="border border-brand-black bg-brand-light p-6 sm:p-14 text-center space-y-5">
                {gatheringsError && (
                  <p className="text-xs text-brand-charcoal">{gatheringsError}</p>
                )}
                <h2 className="font-serif text-[clamp(1.65rem,3.4vw,2.25rem)] font-semibold tracking-tight text-brand-black leading-[1.15]">
                  {page.comingSoon.heading}
                </h2>
                <div className="space-y-3 text-[15px] sm:text-base leading-relaxed text-brand-charcoal max-w-2xl mx-auto">
                  {page.comingSoon.paragraphs.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
                <p className="font-serif text-lg italic text-brand-black sm:text-xl pt-1">
                  {page.comingSoon.closingLine}
                </p>
                <div className="pt-3">
                  <Link
                    to={page.comingSoon.button.href}
                    className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center border border-brand-black bg-brand-black px-7 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-brand-white hover:bg-brand-charcoal transition-colors"
                  >
                    {page.comingSoon.button.label}
                  </Link>
                </div>
              </div>
            )}
          </Reveal>
        </div>
      </section>

      {/* Stay Connected (Black Section) */}
      <section className="w-full bg-brand-black text-brand-white">
        <div className="w-full px-4 py-14 sm:px-8 sm:py-20 lg:px-12 xl:px-16">
          <Reveal>
            <div className="mx-auto max-w-4xl text-center">
              <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-brand-border">
                {page.stayConnected.heading}
              </h2>
              <p className="mt-4 font-serif text-[clamp(1.45rem,3.4vw,2.25rem)] font-medium text-brand-white leading-snug">
                {page.stayConnected.paragraph}
              </p>
              <div className="mt-8">
                <Link
                  to={page.stayConnected.button.href}
                  className="inline-flex min-h-[46px] w-full sm:w-auto items-center justify-center border border-brand-white bg-brand-white px-8 py-3.5 text-xs sm:text-[13px] font-semibold uppercase tracking-[0.1em] text-brand-black hover:bg-brand-light transition-colors"
                >
                  {page.stayConnected.button.label}
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
