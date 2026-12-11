import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getScrollAnimProps, useSectionInView } from '../hooks/useSectionInView';
import { galleryService, getOptimizedCloudinaryUrl } from '../services/gallery.service';

export function HomeGallerySection() {
  const [images, setImages] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [sectionRef, sectionVisible] = useSectionInView(0.1);

  useEffect(() => {
    let active = true;
    galleryService
      .getLatestGallery()
      .then((list) => {
        if (active) {
          setImages(Array.isArray(list) ? list.slice(0, 3) : []);
        }
      })
      .catch(() => {
        if (active) {
          setImages([]);
        }
      })
      .finally(() => {
        if (active) {
          setLoaded(true);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  if (!loaded || images.length === 0) {
    return null;
  }

  const eyebrowAnim = getScrollAnimProps(sectionVisible, {
    direction: 'left',
    distance: 24,
    delayMs: 0,
  });
  const headingAnim = getScrollAnimProps(sectionVisible, {
    direction: 'left',
    distance: 28,
    delayMs: 80,
  });
  const gridAnim = getScrollAnimProps(sectionVisible, {
    direction: 'up',
    distance: 24,
    delayMs: 140,
  });
  const buttonAnim = getScrollAnimProps(sectionVisible, {
    direction: 'up',
    distance: 18,
    delayMs: 240,
  });

  return (
    <section
      id="moments-of-fellowship"
      ref={sectionRef}
      className="w-full overflow-hidden border-b border-brand-border bg-brand-white text-brand-black"
    >
      <div className="mx-auto w-full max-w-[1380px] px-4 py-10 sm:px-8 sm:py-16 lg:px-12 lg:py-20 xl:px-16">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p
              className={`text-xs font-semibold uppercase tracking-[0.18em] text-[#555555] ${eyebrowAnim.className}`}
              style={eyebrowAnim.style}
            >
              GALLERY
            </p>
            <h2
              className={`mt-2.5 font-serif text-[clamp(1.75rem,3.6vw,2.75rem)] font-semibold tracking-tight text-brand-black leading-[1.12] ${headingAnim.className}`}
              style={headingAnim.style}
            >
              Moments of Fellowship
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-brand-charcoal">
            Glimpses of worship, prayer, outreach, and community life across The WoW Fellowship.
          </p>
        </div>

        {/* Asymmetric Editorial Layout for 1, 2, or 3 images */}
        <div className={`mt-8 sm:mt-10 ${gridAnim.className}`} style={gridAnim.style}>
          {images.length === 1 && (
            <Link
              to="/gallery"
              className="group block overflow-hidden border border-brand-border bg-brand-light transition-all duration-500 hover:border-brand-black"
            >
              <div className="aspect-[16/9] max-h-[500px] w-full overflow-hidden">
                <img
                  src={getOptimizedCloudinaryUrl(images[0].imageUrl, { width: 1200 })}
                  alt={images[0].altText || images[0].originalName || 'Moments of Fellowship'}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
            </Link>
          )}

          {images.length === 2 && (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-12 sm:gap-6">
              <Link
                to="/gallery"
                className="group block overflow-hidden border border-brand-border bg-brand-light transition-all duration-500 hover:border-brand-black sm:col-span-7"
              >
                <div className="aspect-[4/3] h-full w-full overflow-hidden">
                  <img
                    src={getOptimizedCloudinaryUrl(images[0].imageUrl, { width: 1000 })}
                    alt={images[0].altText || images[0].originalName || 'Moments of Fellowship'}
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
              </Link>
              <Link
                to="/gallery"
                className="group block overflow-hidden border border-brand-border bg-brand-light transition-all duration-500 hover:border-brand-black sm:col-span-5"
              >
                <div className="aspect-[4/3] sm:aspect-[4/4] h-full w-full overflow-hidden">
                  <img
                    src={getOptimizedCloudinaryUrl(images[1].imageUrl, { width: 900 })}
                    alt={images[1].altText || images[1].originalName || 'Moments of Fellowship'}
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
              </Link>
            </div>
          )}

          {images.length >= 3 && (
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
              {/* Primary Feature Frame */}
              <Link
                to="/gallery"
                className="group block overflow-hidden border border-brand-border bg-brand-light transition-all duration-500 hover:border-brand-black lg:col-span-7"
              >
                <div className="aspect-[16/11] h-full w-full overflow-hidden lg:aspect-auto lg:min-h-[440px]">
                  <img
                    src={getOptimizedCloudinaryUrl(images[0].imageUrl, { width: 1100 })}
                    alt={images[0].altText || images[0].originalName || 'Moments of Fellowship'}
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
              </Link>

              {/* Stacked Secondary Frames */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1 lg:gap-6">
                {images.slice(1, 3).map((image, idx) => (
                  <Link
                    key={image._id}
                    to="/gallery"
                    className="group block overflow-hidden border border-brand-border bg-brand-light transition-all duration-500 hover:border-brand-black"
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden lg:h-[208px] lg:aspect-auto">
                      <img
                        src={getOptimizedCloudinaryUrl(image.imageUrl, { width: 800 })}
                        alt={
                          image.altText ||
                          image.originalName ||
                          `Moments of Fellowship ${idx + 2}`
                        }
                        loading="lazy"
                        className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className={`mt-8 sm:mt-10 flex justify-center ${buttonAnim.className}`} style={buttonAnim.style}>
          <Link
            to="/gallery"
            className="group/btn inline-flex min-h-[46px] w-full sm:w-auto items-center justify-center gap-2.5 border border-brand-black bg-brand-white px-7 py-3.5 text-xs sm:text-[13px] font-semibold uppercase tracking-[0.1em] text-brand-black transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-black hover:text-brand-white hover:shadow-[0_10px_24px_rgba(0,0,0,0.14)]"
          >
            <span>View More Images</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
