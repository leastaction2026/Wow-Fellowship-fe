import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Image as ImageIcon, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { galleryService, getOptimizedCloudinaryUrl } from '../../services/gallery.service';
import { formatDate } from '../../utils/formatters';

const EDITORIAL_ASPECTS = [
  'aspect-[4/5]',
  'aspect-[4/3]',
  'aspect-[1/1]',
  'aspect-[3/4]',
  'aspect-[16/11]',
  'aspect-[4/5]',
];

export function GalleryPage() {
  const [images, setImages] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState('');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const fetchGallery = useCallback(async (targetPage = 1, append = false) => {
    if (append) {
      setLoadingMore(true);
    } else {
      setLoading(true);
    }
    setError('');

    try {
      const res = await galleryService.getPublicGallery({ page: targetPage, limit: 18 });
      setImages((prev) => (append ? [...prev, ...res.images] : res.images));
      setPagination(res.pagination);
      setPage(targetPage);
    } catch {
      setError('Unable to load gallery images right now. Please try again shortly.');
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }, []);

  useEffect(() => {
    fetchGallery(1, false);
  }, [fetchGallery]);

  const activeImage = lightboxIndex !== null ? images[lightboxIndex] : null;

  const handlePrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || images.length === 0) return null;
      return prev === 0 ? images.length - 1 : prev - 1;
    });
  }, [images.length]);

  const handleNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || images.length === 0) return null;
      return prev === images.length - 1 ? 0 : prev + 1;
    });
  }, [images.length]);

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  useEffect(() => {
    if (lightboxIndex === null) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeLightbox();
      } else if (event.key === 'ArrowLeft') {
        handlePrev();
      } else if (event.key === 'ArrowRight') {
        handleNext();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, closeLightbox, handlePrev, handleNext]);

  return (
    <div className="w-full overflow-x-hidden bg-brand-white text-brand-black">
      {/* Editorial Hero Section */}
      <section className="w-full border-b border-brand-border bg-brand-light">
        <div className="mx-auto w-full max-w-[1380px] px-4 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20 xl:px-16">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#555555]">
              THE WoW FELLOWSHIP — GALLERY
            </p>
            <h1 className="mt-3 font-serif text-[clamp(2.25rem,5vw,3.75rem)] font-semibold tracking-tight text-brand-black leading-[1.08]">
              Moments of Worship, Fellowship &amp; Service.
            </h1>
            <p className="mt-4 max-w-[62ch] text-[15px] sm:text-base leading-[1.7] text-brand-charcoal">
              A visual chronicle of our gatherings, prayer meetings, outreach initiatives, and
              community service—capturing faith lived out together in love and purpose.
            </p>
          </div>
        </div>
      </section>

      {/* Editorial Masonry Gallery Grid */}
      <section className="w-full bg-brand-white">
        <div className="mx-auto w-full max-w-[1380px] px-4 py-10 sm:px-8 sm:py-14 lg:px-12 lg:py-16 xl:px-16">
          {loading ? (
            <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 sm:gap-6 space-y-5 sm:space-y-6">
              {[0, 1, 2, 3, 4, 5].map((idx) => (
                <div
                  key={idx}
                  className={`break-inside-avoid w-full animate-pulse border border-brand-border bg-brand-light ${
                    EDITORIAL_ASPECTS[idx % EDITORIAL_ASPECTS.length]
                  }`}
                />
              ))}
            </div>
          ) : error ? (
            <div className="mx-auto max-w-lg border border-brand-border bg-brand-light px-6 py-10 text-center">
              <p className="text-sm text-brand-charcoal">{error}</p>
              <button
                type="button"
                onClick={() => fetchGallery(1, false)}
                className="mt-5 inline-flex items-center justify-center border border-brand-black bg-brand-black px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-brand-white transition-colors hover:bg-brand-charcoal"
              >
                Try Again
              </button>
            </div>
          ) : images.length === 0 ? (
            <div className="mx-auto max-w-xl border border-brand-border bg-brand-light/60 px-6 py-14 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center border border-brand-border bg-brand-white text-brand-charcoal">
                <ImageIcon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-5 font-serif text-2xl font-semibold text-brand-black">
                Our Gallery Is Growing
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-brand-charcoal">
                Photographs from our upcoming fellowship gatherings, worship nights, and outreach
                activities will be shared here soon.
              </p>
              <div className="mt-6">
                <Link
                  to="/gatherings"
                  className="inline-flex items-center justify-center border border-brand-black bg-brand-white px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-brand-black transition-colors hover:bg-brand-black hover:text-brand-white"
                >
                  Explore Our Gatherings
                </Link>
              </div>
            </div>
          ) : (
            <>
              <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 sm:gap-6 space-y-5 sm:space-y-6">
                {images.map((image, index) => {
                  const aspectClass = EDITORIAL_ASPECTS[index % EDITORIAL_ASPECTS.length];
                  const alt =
                    image.altText ||
                    image.originalName ||
                    `WoW Fellowship gallery moment ${index + 1}`;

                  return (
                    <button
                      key={image._id}
                      type="button"
                      onClick={() => setLightboxIndex(index)}
                      className="group relative block w-full break-inside-avoid overflow-hidden border border-brand-border bg-brand-light text-left transition-all duration-300 hover:border-brand-black focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-black"
                      aria-label={`View image: ${alt}`}
                    >
                      <div className={`w-full overflow-hidden bg-brand-light ${aspectClass}`}>
                        <img
                          src={getOptimizedCloudinaryUrl(image.imageUrl, { width: 900 })}
                          alt={alt}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                        />
                      </div>
                      <div className="pointer-events-none absolute inset-0 bg-brand-black/0 transition-colors duration-300 group-hover:bg-brand-black/10" />
                    </button>
                  );
                })}
              </div>

              {pagination?.hasNextPage && (
                <div className="mt-12 flex justify-center">
                  <button
                    type="button"
                    disabled={loadingMore}
                    onClick={() => fetchGallery(page + 1, true)}
                    className="inline-flex min-h-[46px] items-center justify-center border border-brand-black bg-brand-white px-8 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-brand-black transition-all duration-300 hover:bg-brand-black hover:text-brand-white disabled:opacity-50"
                  >
                    {loadingMore ? 'Loading More...' : 'Load More Moments'}
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* Lightbox Modal */}
      {activeImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-brand-black/95 p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Gallery image lightbox"
          onClick={closeLightbox}
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={closeLightbox}
            aria-label="Close lightbox"
            className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center border border-brand-white/25 bg-brand-black/70 text-brand-white transition-colors hover:border-brand-white hover:bg-brand-black sm:right-6 sm:top-6"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Counter */}
          <div className="absolute left-4 top-5 z-20 text-xs font-semibold uppercase tracking-[0.16em] text-brand-white/80 sm:left-6 sm:top-7">
            {lightboxIndex + 1} / {images.length}
          </div>

          {/* Previous Button */}
          {images.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 z-20 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center border border-brand-white/25 bg-brand-black/70 text-brand-white transition-colors hover:border-brand-white hover:bg-brand-black sm:left-6"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
          )}

          {/* Image Container */}
          <div
            className="relative flex max-h-[85vh] max-w-[90vw] flex-col items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={getOptimizedCloudinaryUrl(activeImage.imageUrl, { width: 1600 })}
              alt={activeImage.altText || activeImage.originalName || 'WoW Fellowship gallery'}
              className="max-h-[78vh] max-w-full border border-brand-white/15 object-contain"
            />
            <div className="mt-3 flex w-full items-center justify-between gap-4 text-xs text-brand-white/75">
              <span className="truncate">
                {activeImage.altText || activeImage.originalName || 'Moments of Fellowship'}
              </span>
              {activeImage.uploadedAt && (
                <span className="shrink-0">{formatDate(activeImage.uploadedAt)}</span>
              )}
            </div>
          </div>

          {/* Next Button */}
          {images.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              aria-label="Next image"
              className="absolute right-3 top-1/2 z-20 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center border border-brand-white/25 bg-brand-black/70 text-brand-white transition-colors hover:border-brand-white hover:bg-brand-black sm:right-6"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          )}
        </div>
      )}
    </div>
  );
}
