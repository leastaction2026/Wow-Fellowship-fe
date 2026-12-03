import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { Instagram, Mail, MapPin, Menu, MessageCircle, X } from 'lucide-react';
import wordmarkImg from '../assets/wow-wordmark.webp';
import leastActionLogo from '../assets/least-action-logo.png';
import { BrandLogo } from '../components/BrandLogo';
import { useContactInfo } from '../context/ContactInfoContext';
import { APPROVED_WEBSITE_CONTENT } from '../public/data/approvedContent';
import {
  formatInstagramHref,
  formatInstagramLabel,
  formatMapsHref,
  formatWhatsAppHref,
} from '../utils/contactHelpers';

export function PublicLayout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { contactInfo } = useContactInfo();
  const [phoenixPhase, setPhoenixPhase] = useState(() =>
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
      ? 'settled'
      : 'idle'
  );
  const navbarPhoenixRef = useRef(null);
  const location = useLocation();
  const isHomePage = location.pathname === '/';
  const footer = APPROVED_WEBSITE_CONTENT.footer;

  useEffect(() => {
    if (!isHomePage) {
      setPhoenixPhase('idle');
    }
  }, [isHomePage]);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handlePhoenixPhaseChange = useCallback((nextPhase) => {
    setPhoenixPhase(nextPhase);
  }, []);

  const navLinks = footer.quickLinks || [
    { label: 'Home', href: '/' },
    { label: 'About Us', href: '/about' },
    { label: 'What We Do', href: '/what-we-do' },
    { label: 'Our Gatherings', href: '/gatherings' },
    { label: 'Contact Us', href: '/contact' },
  ];

  return (
    <div className="min-h-screen flex flex-col overflow-x-clip bg-brand-white text-brand-black">
      {/* Static Full-Width Top Header (black stage on Home, crisp white on inner pages) */}
      <header
        className={`relative z-40 w-full border-b transition-colors ${
          isHomePage
            ? 'border-brand-white/15 bg-brand-black text-brand-white'
            : 'border-brand-border bg-brand-white text-brand-black'
        }`}
      >
        <div className="flex w-full items-center justify-between gap-2 sm:gap-4 px-3.5 py-2.5 sm:px-8 sm:py-3 lg:px-12 xl:px-16">
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className={`inline-flex min-w-0 max-w-[calc(100%-52px)] items-center focus:outline-none focus-visible:ring-2 lg:shrink-0 lg:max-w-none ${
              isHomePage ? 'focus-visible:ring-brand-white' : 'focus-visible:ring-brand-black'
            }`}
            aria-label="THE WoW FELLOWSHIP Home"
          >
            <span
              ref={isHomePage ? navbarPhoenixRef : undefined}
              className={`inline-flex shrink-0 items-center transition-opacity duration-500 ${
                isHomePage && phoenixPhase === 'flying' ? 'opacity-0' : 'opacity-100'
              }`}
            >
              <BrandLogo
                inverted={isHomePage}
                sizeClass="h-[72px] sm:h-[84px] lg:h-[92px]"
                className="-my-4 -ml-3 sm:-my-4.5 sm:-ml-4 lg:-my-5 lg:-ml-4"
              />
            </span>
            <img
              src={wordmarkImg}
              alt="The WoW Fellowship"
              className={`ml-0.5 sm:ml-1 h-4 w-auto max-w-[125px] sm:max-w-none sm:h-[22px] lg:h-[25px] object-contain object-left ${
                isHomePage ? 'invert' : ''
              }`}
            />
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-5 xl:gap-10">
            {navLinks.map((item) => {
              const isContact = item.href === '/contact';
              if (isContact) {
                return (
                  <NavLink
                    key={item.href}
                    to={item.href}
                    className={({ isActive }) =>
                      isHomePage
                        ? `ml-2 whitespace-nowrap border px-5 py-2 text-sm font-semibold tracking-[0.02em] transition-colors ${
                            isActive
                              ? 'border-brand-white bg-brand-light text-brand-black'
                              : 'border-brand-white bg-brand-white text-brand-black hover:bg-brand-light'
                          }`
                        : `ml-2 whitespace-nowrap border px-5 py-2 text-sm font-semibold tracking-[0.02em] transition-colors ${
                            isActive
                              ? 'border-brand-black bg-brand-charcoal text-brand-white'
                              : 'border-brand-black bg-brand-black text-brand-white hover:bg-brand-charcoal'
                          }`
                    }
                  >
                    {item.label}
                  </NavLink>
                );
              }

              return (
                <NavLink
                  key={item.href}
                  to={item.href}
                  end={item.href === '/'}
                  className={({ isActive }) =>
                    isHomePage
                      ? `whitespace-nowrap py-2 text-[15px] font-medium tracking-[0.01em] border-b-2 transition-colors ${
                          isActive
                            ? 'border-brand-white text-brand-white font-semibold'
                            : 'border-transparent text-brand-border hover:border-brand-charcoal hover:text-brand-white'
                        }`
                      : `whitespace-nowrap py-2 text-[15px] font-medium tracking-[0.01em] border-b-2 transition-colors ${
                          isActive
                            ? 'border-brand-black text-brand-black font-semibold'
                            : 'border-transparent text-brand-charcoal hover:border-brand-border hover:text-brand-black'
                        }`
                  }
                >
                  {item.label}
                </NavLink>
              );
            })}
          </nav>

          {/* Mobile & Tablet Hamburger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className={`inline-flex items-center justify-center border p-2.5 transition-colors lg:hidden ${
              isHomePage
                ? 'border-brand-charcoal bg-brand-black text-brand-white hover:border-brand-white hover:bg-brand-charcoal'
                : 'border-brand-border bg-brand-white text-brand-black hover:border-brand-black hover:bg-brand-light'
            }`}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile & Tablet Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile Navigation"
            className={`max-h-[calc(100dvh-60px)] overflow-y-auto border-t px-4 py-4 sm:px-8 lg:hidden ${
              isHomePage
                ? 'border-brand-charcoal bg-brand-black text-brand-white'
                : 'border-brand-border bg-brand-white text-brand-black'
            }`}
          >
            <div className="flex flex-col gap-1.5">
              {navLinks.map((item) => {
                const isContact = item.href === '/contact';
                if (isContact) {
                  return (
                    <NavLink
                      key={item.href}
                      to={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={({ isActive }) =>
                        isHomePage
                          ? `mt-2 block border px-4 py-3 text-center text-sm font-semibold tracking-[0.03em] transition-colors ${
                              isActive
                                ? 'border-brand-white bg-brand-light text-brand-black'
                                : 'border-brand-white bg-brand-white text-brand-black hover:bg-brand-light'
                            }`
                          : `mt-2 block border px-4 py-3 text-center text-sm font-semibold tracking-[0.03em] transition-colors ${
                              isActive
                                ? 'border-brand-black bg-brand-charcoal text-brand-white'
                                : 'border-brand-black bg-brand-black text-brand-white hover:bg-brand-charcoal'
                            }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  );
                }

                return (
                  <NavLink
                    key={item.href}
                    to={item.href}
                    end={item.href === '/'}
                    onClick={() => setMobileMenuOpen(false)}
                    className={({ isActive }) =>
                      isHomePage
                        ? `block border-l-2 px-3.5 py-3 text-base font-medium transition-colors ${
                            isActive
                              ? 'border-brand-white bg-brand-charcoal font-semibold text-brand-white'
                              : 'border-transparent text-brand-border hover:bg-brand-charcoal hover:text-brand-white'
                          }`
                        : `block border-l-2 px-3.5 py-3 text-base font-medium transition-colors ${
                            isActive
                              ? 'border-brand-black bg-brand-light font-semibold text-brand-black'
                              : 'border-transparent text-brand-charcoal hover:bg-brand-light hover:text-brand-black'
                          }`
                    }
                  >
                    {item.label}
                  </NavLink>
                );
              })}
            </div>
          </nav>
        )}
      </header>

      {/* Page Body */}
      <main className="flex-1">
        <Outlet context={{ navbarPhoenixRef, onPhoenixPhaseChange: handlePhoenixPhaseChange }} />
      </main>

      {/* Complete Approved Footer */}
      <footer className="w-full border-t border-brand-white/15 bg-brand-black text-brand-white">
        <div className="mx-auto w-full max-w-[1380px] px-4 py-10 sm:px-8 sm:py-12 lg:px-12 xl:px-16">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-8 lg:gap-12">
            {/* Brand Column */}
            <div className="min-w-0 md:col-span-5">
              <BrandLogo
                inverted
                sizeClass="h-28 sm:h-32 lg:h-36"
                className="-mt-5 -mb-7 sm:-mt-6 sm:-mb-9 lg:-mt-7 lg:-mb-10 -ml-4 sm:-ml-6 max-w-full"
              />

              <div className="space-y-1.5 max-w-md">
                <p className="text-sm font-bold tracking-[0.14em] text-brand-white">
                  {footer.brandName}
                </p>
                <p className="text-xs font-semibold tracking-[0.18em] uppercase text-brand-white/70">
                  {footer.pillars}
                </p>
                <p className="font-serif text-[17px] italic text-brand-white leading-snug">
                  {footer.tagline}
                </p>
                <p className="text-sm leading-relaxed text-brand-border/80 pt-0.5">
                  {footer.description}
                </p>
              </div>
            </div>

            {/* Quick Links Column */}
            <div className="min-w-0 md:col-span-2 lg:col-span-3 space-y-3.5">
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-brand-white">
                {footer.quickLinksHeading}
              </h3>
              <ul className="space-y-2 text-sm text-brand-border">
                {navLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      to={item.href}
                      className="inline-block py-0.5 text-brand-border/85 transition-all duration-200 hover:translate-x-0.5 hover:text-brand-white"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Connect With Us Column */}
            <div className="min-w-0 md:col-span-5 lg:col-span-4 space-y-3.5">
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-brand-white">
                {footer.connectHeading}
              </h3>
              <ul className="space-y-3 text-sm text-brand-border">
                <li className="min-w-0">
                  {contactInfo?.email ? (
                    <a
                      href={`mailto:${contactInfo.email}`}
                      className="group inline-flex max-w-full items-start gap-2.5 text-brand-border/85 transition-colors hover:text-brand-white"
                    >
                      <Mail
                        className="mt-0.5 h-4 w-4 shrink-0 text-brand-white/65 transition-colors duration-200 group-hover:text-brand-white"
                        aria-hidden="true"
                      />
                      <span className="min-w-0 leading-snug">
                        <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-brand-white/55">
                          Email
                        </span>
                        <span className="block break-words md:whitespace-nowrap font-medium text-brand-white/90 transition-colors group-hover:text-brand-white group-hover:underline underline-offset-4">
                          {contactInfo.email}
                        </span>
                      </span>
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2.5 text-brand-border/75">
                      <Mail className="h-4 w-4 shrink-0 text-brand-white/55" aria-hidden="true" />
                      <span>—</span>
                    </span>
                  )}
                </li>

                <li className="min-w-0">
                  {contactInfo?.instagram ? (
                    <a
                      href={formatInstagramHref(contactInfo.instagram)}
                      target="_blank"
                      rel="noreferrer"
                      className="group inline-flex max-w-full items-start gap-2.5 text-brand-border/85 transition-colors hover:text-brand-white"
                    >
                      <Instagram
                        className="mt-0.5 h-4 w-4 shrink-0 text-brand-white/65 transition-colors duration-200 group-hover:text-brand-white"
                        aria-hidden="true"
                      />
                      <span className="min-w-0 leading-snug">
                        <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-brand-white/55">
                          Instagram
                        </span>
                        <span className="block break-all font-medium text-brand-white/90 transition-colors group-hover:text-brand-white group-hover:underline underline-offset-4">
                          {formatInstagramLabel(contactInfo.instagram)}
                        </span>
                      </span>
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2.5 text-brand-border/75">
                      <Instagram className="h-4 w-4 shrink-0 text-brand-white/55" aria-hidden="true" />
                      <span>—</span>
                    </span>
                  )}
                </li>

                <li className="min-w-0">
                  {contactInfo?.location ? (
                    <a
                      href={formatMapsHref(contactInfo.location)}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open ${contactInfo.location} in Google Maps`}
                      className="group inline-flex max-w-full items-start gap-2.5 text-brand-border/85 transition-colors hover:text-brand-white"
                    >
                      <MapPin
                        className="mt-0.5 h-4 w-4 shrink-0 text-brand-white/65 transition-colors duration-200 group-hover:text-brand-white"
                        aria-hidden="true"
                      />
                      <span className="min-w-0 leading-snug">
                        <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-brand-white/55">
                          Location
                        </span>
                        <span className="block break-words font-medium text-brand-white/90 transition-colors group-hover:text-brand-white group-hover:underline underline-offset-4">
                          {contactInfo.location}
                        </span>
                      </span>
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2.5 text-brand-border/75">
                      <MapPin className="h-4 w-4 shrink-0 text-brand-white/55" aria-hidden="true" />
                      <span>—</span>
                    </span>
                  )}
                </li>

                {contactInfo?.whatsapp && (
                  <li className="min-w-0">
                    <a
                      href={formatWhatsAppHref(contactInfo.whatsapp)}
                      target="_blank"
                      rel="noreferrer"
                      className="group inline-flex max-w-full items-start gap-2.5 text-brand-border/85 transition-colors hover:text-brand-white"
                    >
                      <MessageCircle
                        className="mt-0.5 h-4 w-4 shrink-0 text-brand-white/65 transition-colors duration-200 group-hover:text-brand-white"
                        aria-hidden="true"
                      />
                      <span className="min-w-0 leading-snug">
                        <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-brand-white/55">
                          WhatsApp
                        </span>
                        <span className="block break-all font-medium text-brand-white/90 transition-colors group-hover:text-brand-white group-hover:underline underline-offset-4">
                          {contactInfo.whatsapp}
                        </span>
                      </span>
                    </a>
                  </li>
                )}
              </ul>
            </div>
          </div>

          <div className="mt-8 border-t border-brand-charcoal pt-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between text-xs text-brand-border">
            <p className="min-w-0">{footer.copyright}</p>
            <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-2.5 lg:justify-end">
              <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                <p className="tracking-widest uppercase">{footer.pillars}</p>
                <span className="text-brand-charcoal" aria-hidden="true">
                  |
                </span>
                <Link
                  to="/admin/login"
                  className="text-brand-border/80 hover:text-brand-white transition-colors underline-offset-4 hover:underline"
                >
                  Admin Login
                </Link>
              </div>
              <span className="hidden sm:inline text-brand-charcoal" aria-hidden="true">
                |
              </span>
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-brand-border/75 whitespace-nowrap">Powered by</span>
                <a
                  href="https://www.leastactioncompany.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Least Action Company"
                  className="inline-flex items-center rounded-sm transition-opacity hover:opacity-85 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-white"
                >
                  <img
                    src={leastActionLogo}
                    alt="Least Action Company"
                    className="h-10 sm:h-12 w-auto object-contain rounded-sm"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
