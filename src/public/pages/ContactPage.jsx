import { useState } from 'react';
import { useForm } from 'react-hook-form';
import {
  CalendarDays,
  Globe,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  MessageCircleQuestion,
  PenLine,
  Phone,
  Send,
  Tag,
  User,
  Users,
} from 'lucide-react';
import contactChurchSkylineImg from '../../assets/contact-church-skyline.png';
import contactHeroBibleImg from '../../assets/contact-hero-bible.jpg';
import { AlertBanner } from '../../components/ui/AlertBanner';
import { useContactInfo } from '../../context/ContactInfoContext';
import { APPROVED_WEBSITE_CONTENT } from '../data/approvedContent';
import { publicService } from '../../services/public.service';
import {
  formatInstagramHref,
  formatInstagramLabel,
  formatWebsiteHref,
  formatWebsiteLabel,
  formatWhatsAppHref,
} from '../../utils/contactHelpers';
import { extractApiError } from '../../utils/formatters';

const FULL_NAME_REGEX = /^[A-Za-z\u00C0-\u024F]+(?:[ '-][A-Za-z\u00C0-\u024F]+)*$/;
const STRICT_EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/;
const INDIAN_MOBILE_REGEX = /^(?:\+91)?([6-9]\d{9})$/;
const INVALID_MOBILE_SEQUENCES = new Set(['1234567890', '0123456789']);

const QUICK_ACTIONS = [
  {
    id: 'ask-question',
    icon: MessageCircleQuestion,
    title: 'Ask a Question',
    description: 'Have a query about our fellowship or gatherings?',
    subjectValue: 'Ask a Question',
  },
  {
    id: 'join-community',
    icon: Users,
    title: 'Join Our Community',
    description: 'Be part of a Christ-centred fellowship.',
    subjectValue: 'Join Our Community',
  },
  {
    id: 'know-gatherings',
    icon: CalendarDays,
    title: 'Know About Gatherings',
    description: 'Get updates on our upcoming fellowship gatherings.',
    subjectValue: 'Upcoming Gatherings',
  },
];

const SUBJECT_OPTIONS = [
  'Ask a Question',
  'Join Our Community',
  'Upcoming Gatherings',
  'General Enquiry',
  'Prayer Request',
  'Outreach & Volunteering',
];

function sanitizeFullNameInput(rawValue) {
  return String(rawValue || '')
    .replace(/[^A-Za-z\u00C0-\u024F '-]/g, '')
    .slice(0, 80);
}

function sanitizeEmailInput(rawValue) {
  return String(rawValue || '')
    .replace(/\s+/g, '')
    .slice(0, 254);
}

function sanitizeMobileInput(rawValue) {
  const str = String(rawValue || '');
  const hasLeadingPlus = str.trimStart().startsWith('+');
  const digitsOnly = str.replace(/\D/g, '');
  if (hasLeadingPlus) {
    return `+${digitsOnly.slice(0, 12)}`;
  }
  return digitsOnly.slice(0, 10);
}

function normalizeIndianMobile(value) {
  const compact = String(value || '').trim().replace(/[\s-]+/g, '');
  const match = compact.match(INDIAN_MOBILE_REGEX);
  if (!match) return null;
  const digits10 = match[1];
  if (/^(\d)\1{9}$/.test(digits10) || INVALID_MOBILE_SEQUENCES.has(digits10)) {
    return null;
  }
  return `+91${digits10}`;
}

function getFieldBorderClass(hasError) {
  return hasError
    ? 'border-brand-black ring-1 ring-brand-black bg-brand-white'
    : 'border-[#CCCCCC] bg-[#FAFAFA] hover:border-[#9A9A9A] focus:border-brand-black focus:bg-brand-white focus:ring-2 focus:ring-brand-black/10';
}

export function ContactPage() {
  const page = APPROVED_WEBSITE_CONTENT.contact;
  const { contactInfo } = useContactInfo();

  const [submitError, setSubmitError] = useState('');
  const [submitSuccess, setSubmitSuccess] = useState('');

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    setFocus,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    mode: 'onBlur',
    reValidateMode: 'onChange',
    defaultValues: {
      fullName: '',
      email: '',
      mobileNumber: '',
      subject: '',
      message: '',
    },
  });

  const messageValue = watch('message') || '';
  const selectedSubject = watch('subject') || '';
  const [heroSubheading, heroParagraph] = page.letsConnect.paragraphs;

  function handleQuickActionSelect(subjectValue) {
    setValue('subject', subjectValue, { shouldValidate: true, shouldDirty: true });
    const formCard = document.getElementById('send-message-card');
    if (formCard) {
      formCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setTimeout(() => {
      setFocus('fullName');
    }, 350);
  }

  async function onSubmit(values) {
    if (isSubmitting) return;
    setSubmitError('');
    setSubmitSuccess('');

    const normalizedMobile = normalizeIndianMobile(values.mobileNumber);

    try {
      await publicService.submitEnquiry({
        fullName: values.fullName.trim(),
        email: values.email.trim().toLowerCase(),
        mobileNumber: normalizedMobile || values.mobileNumber.trim(),
        subject: values.subject.trim(),
        message: values.message.trim(),
      });
      setSubmitSuccess(
        'Thank you for contacting us. Your message has been submitted successfully. We will get back to you soon.'
      );
      reset();
    } catch (error) {
      setSubmitError(
        extractApiError(error, 'Unable to send your message right now. Please try again shortly.')
      );
    }
  }

  const contactRows = [
    {
      key: 'email',
      label: 'EMAIL',
      icon: Mail,
      content: contactInfo?.email ? (
        <a
          href={`mailto:${contactInfo.email}`}
          className="text-[15px] sm:text-[15.5px] font-normal text-[#222222] hover:text-brand-black hover:underline break-all"
        >
          {contactInfo.email}
        </a>
      ) : (
        <span className="text-[15px] text-[#222222]">—</span>
      ),
    },
    {
      key: 'website',
      label: 'WEBSITE',
      icon: Globe,
      content: contactInfo?.website ? (
        <a
          href={formatWebsiteHref(contactInfo.website)}
          target="_blank"
          rel="noreferrer"
          className="text-[15px] sm:text-[15.5px] font-normal text-[#222222] hover:text-brand-black hover:underline break-all"
        >
          {formatWebsiteLabel(contactInfo.website)}
        </a>
      ) : (
        <span className="text-[15px] text-[#222222]">—</span>
      ),
    },
    {
      key: 'instagram',
      label: 'INSTAGRAM',
      icon: Instagram,
      content: contactInfo?.instagram ? (
        <a
          href={formatInstagramHref(contactInfo.instagram)}
          target="_blank"
          rel="noreferrer"
          className="text-[15px] sm:text-[15.5px] font-normal text-[#222222] hover:text-brand-black hover:underline break-all"
        >
          {formatInstagramLabel(contactInfo.instagram)}
        </a>
      ) : (
        <span className="text-[15px] text-[#222222]">—</span>
      ),
    },
    {
      key: 'location',
      label: 'LOCATION',
      icon: MapPin,
      content: (
        <span className="text-[15px] sm:text-[15.5px] font-normal text-[#222222] break-words">
          {contactInfo?.location || '—'}
        </span>
      ),
    },
  ];

  if (contactInfo?.whatsapp) {
    contactRows.push({
      key: 'whatsapp',
      label: 'WHATSAPP',
      icon: MessageCircle,
      content: (
        <a
          href={formatWhatsAppHref(contactInfo.whatsapp)}
          target="_blank"
          rel="noreferrer"
          className="text-[15px] sm:text-[15.5px] font-normal text-[#222222] hover:text-brand-black hover:underline break-all"
        >
          {contactInfo.whatsapp}
        </a>
      ),
    });
  }

  return (
    <div className="w-full overflow-x-hidden bg-brand-white text-brand-black">
      {/* 1. Monochrome Hero Section */}
      <section className="relative flex w-full min-h-[400px] sm:min-h-[460px] lg:min-h-[520px] items-center overflow-hidden border-b border-brand-border bg-brand-white text-brand-black">
        <img
          src={contactHeroBibleImg}
          alt="Monochrome desk with a Holy Bible, pen, mug, and flowers in natural window light"
          className="absolute inset-0 h-full w-full object-cover object-[76%_18%] sm:object-[80%_20%]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(255,255,255,0.97) 0%, rgba(255,255,255,0.90) 46%, rgba(255,255,255,0.44) 76%, rgba(255,255,255,0.28) 100%)',
          }}
        />

        <div className="relative z-10 mx-auto w-full max-w-[1380px] px-4 pt-12 pb-20 sm:px-8 sm:pt-14 sm:pb-24 lg:px-12 lg:pt-16 lg:pb-28 xl:px-16">
          <div className="max-w-2xl min-w-0">
            <div className="flex items-center gap-3.5">
              <span className="text-[13px] sm:text-sm font-semibold uppercase tracking-[0.24em] text-[#555555]">
                CONTACT US
              </span>
              <span className="h-px w-12 sm:w-14 bg-brand-black/35" aria-hidden="true" />
            </div>

            <h1 className="mt-4 font-serif text-[clamp(2.65rem,5.4vw,4.45rem)] font-medium tracking-[-0.015em] leading-[1.04] text-brand-black">
              Let’s Connect.
            </h1>

            {heroSubheading && (
              <p className="mt-3 font-serif text-[20px] sm:text-[24px] lg:text-[26px] italic text-[#222222] leading-snug">
                {heroSubheading}
              </p>
            )}

            {heroParagraph && (
              <p className="mt-4 max-w-[46ch] text-[16px] sm:text-[17.5px] lg:text-[18.5px] leading-[1.7] text-[#333333]">
                {heroParagraph}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* 2. Compact Floating Quick-Action Card overlapping Hero bottom */}
      <div className="relative z-20 mx-auto -mt-10 sm:-mt-12 lg:-mt-14 max-w-[1040px] px-4 sm:px-8 lg:px-12">
        <div className="overflow-hidden rounded-2xl border border-[#EBEBEB] bg-brand-white shadow-[0_12px_34px_rgba(0,0,0,0.08)]">
          <div className="grid grid-cols-1 divide-y divide-[#EAEAEA] md:grid-cols-3 md:divide-y-0 md:divide-x md:divide-[#E6E6E6]">
            {QUICK_ACTIONS.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleQuickActionSelect(item.subjectValue)}
                  className="group flex h-full w-full flex-col items-center justify-start px-5 py-4 text-center transition-colors duration-200 hover:bg-[#FAFAFA] sm:px-6 sm:py-5 lg:px-7 lg:py-5 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-black"
                >
                  <Icon
                    className="h-7 w-7 shrink-0 text-brand-black transition-transform duration-300 group-hover:scale-105"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                  <h2 className="mt-2.5 font-serif text-[1.1rem] sm:text-[1.2rem] font-semibold text-brand-black">
                    {item.title}
                  </h2>
                  <p className="mt-1 max-w-[26ch] text-[13px] sm:text-[13.5px] leading-[1.5] text-[#4A4A4A]">
                    {item.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 3. Main Two-Column Contact Section (40% Left / 60% Right) */}
      <section className="w-full bg-gradient-to-b from-[#F5F5F5] via-[#F7F7F7] to-brand-white">
        <div className="mx-auto max-w-[1380px] px-4 pt-12 pb-6 sm:px-8 sm:pt-14 sm:pb-8 lg:px-12 lg:pt-16 lg:pb-10 xl:px-16">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[2fr_3fr] lg:gap-14">
            {/* Left Column (~40%): BE PART OF THE JOURNEY + Aligned Contact Rows */}
            <div className="min-w-0">
              <span className="block h-[2.5px] w-7 bg-brand-black" aria-hidden="true" />
              <h2 className="mt-3.5 font-serif text-[1.55rem] sm:text-[1.8rem] lg:text-[1.95rem] font-semibold uppercase tracking-[0.02em] leading-[1.2] text-brand-black">
                {page.bePartOfJourney.heading}
              </h2>

              <div className="mt-4 space-y-3.5 text-[15.5px] sm:text-[16.5px] leading-[1.74] text-[#333333]">
                {page.bePartOfJourney.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <ul className="mt-6 divide-y divide-[#E2E2E2]">
                {contactRows.map((row) => {
                  const Icon = row.icon;
                  return (
                    <li key={row.key} className="group flex items-center gap-4 py-3.5 first:pt-2 last:pb-0">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#DFDFDF] bg-brand-white text-brand-black shadow-[0_2px_8px_rgba(0,0,0,0.04)] transition-colors duration-200 group-hover:border-brand-black">
                        <Icon className="h-5 w-5" strokeWidth={1.7} aria-hidden="true" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <span className="block text-xs font-bold uppercase tracking-[0.14em] text-brand-black">
                          {row.label}
                        </span>
                        <div className="mt-0.5 text-[15.5px] sm:text-base">{row.content}</div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Right Column (~60%): Elevated White Contact Form Card */}
            <div className="min-w-0">
              <div
                id="send-message-card"
                className="rounded-2xl border border-[#D4D4D4] border-t-[3px] border-t-brand-black bg-brand-white p-6 sm:p-8 lg:p-10 shadow-[0_20px_54px_rgba(0,0,0,0.1)] transition-shadow duration-300 hover:shadow-[0_24px_60px_rgba(0,0,0,0.13)]"
              >
                <div className="border-b border-[#EFEFEF] pb-5">
                  <h2 className="font-serif text-[1.6rem] sm:text-[1.95rem] font-semibold uppercase tracking-[0.02em] text-brand-black leading-[1.15]">
                    {page.form.heading}
                  </h2>
                  <span className="mt-3 block h-[2px] w-8 bg-brand-black" aria-hidden="true" />
                </div>

                {(submitSuccess || submitError) && (
                  <div className="mt-5 space-y-3">
                    {submitSuccess && (
                      <AlertBanner
                        variant="success"
                        message={submitSuccess}
                        onDismiss={() => setSubmitSuccess('')}
                      />
                    )}
                    {submitError && (
                      <AlertBanner
                        variant="error"
                        message={submitError}
                        onDismiss={() => setSubmitError('')}
                      />
                    )}
                  </div>
                )}

                <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4 sm:space-y-5" noValidate>
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="contact-fullName"
                      className="block text-left text-[13px] font-semibold text-brand-black"
                    >
                      Full Name <span aria-hidden="true">*</span>
                    </label>
                    <div className="relative mt-1.5">
                      <User
                        className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#555555]"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <input
                        id="contact-fullName"
                        type="text"
                        maxLength={80}
                        placeholder="Enter your full name"
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? 'contact-fullName-error' : undefined}
                        {...register('fullName', {
                          onChange: (e) => {
                            const sanitized = sanitizeFullNameInput(e.target.value);
                            if (sanitized !== e.target.value) {
                              e.target.value = sanitized;
                              setValue('fullName', sanitized, {
                                shouldValidate: Boolean(errors.fullName),
                                shouldDirty: true,
                              });
                            }
                          },
                          validate: (val) => {
                            const trimmed = val.trim();
                            if (!trimmed) return 'Full name is required.';
                            if (trimmed.length < 2 || trimmed.length > 80) {
                              return 'Name must be between 2 and 80 characters.';
                            }
                            if (!FULL_NAME_REGEX.test(trimmed)) {
                              return 'Please enter a valid name.';
                            }
                            return true;
                          },
                        })}
                        className={`h-11 w-full rounded-lg border pl-10 pr-3.5 text-sm text-brand-black placeholder:text-[#777777] focus:outline-none transition-all ${getFieldBorderClass(
                          Boolean(errors.fullName)
                        )}`}
                      />
                    </div>
                    {errors.fullName && (
                      <p
                        id="contact-fullName-error"
                        className="mt-1 text-xs font-medium text-brand-black"
                      >
                        {errors.fullName.message}
                      </p>
                    )}
                  </div>

                  {/* Email & Mobile Number Side-by-Side Equal Widths */}
                  <div className="grid grid-cols-1 items-start gap-4 sm:grid-cols-2">
                    <div className="min-w-0">
                      <label
                        htmlFor="contact-email"
                        className="block text-left text-[13px] font-semibold text-brand-black"
                      >
                        Email Address <span aria-hidden="true">*</span>
                      </label>
                      <div className="relative mt-1.5">
                        <Mail
                          className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#555555]"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                        <input
                          id="contact-email"
                          type="email"
                          maxLength={254}
                          placeholder="Enter your email"
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? 'contact-email-error' : undefined}
                          {...register('email', {
                            onChange: (e) => {
                              const sanitized = sanitizeEmailInput(e.target.value);
                              if (sanitized !== e.target.value) {
                                e.target.value = sanitized;
                                setValue('email', sanitized, {
                                  shouldValidate: Boolean(errors.email),
                                  shouldDirty: true,
                                });
                              }
                            },
                            validate: (val) => {
                              const trimmed = val.trim();
                              if (!trimmed) return 'Email address is required.';
                              if (
                                trimmed.length > 254 ||
                                /\s/.test(trimmed) ||
                                !STRICT_EMAIL_REGEX.test(trimmed)
                              ) {
                                return 'Please enter a valid email address.';
                              }
                              return true;
                            },
                          })}
                          className={`h-11 w-full rounded-lg border pl-10 pr-3.5 text-sm text-brand-black placeholder:text-[#777777] focus:outline-none transition-all ${getFieldBorderClass(
                            Boolean(errors.email)
                          )}`}
                        />
                      </div>
                      {errors.email && (
                        <p
                          id="contact-email-error"
                          className="mt-1 text-xs font-medium text-brand-black"
                        >
                          {errors.email.message}
                        </p>
                      )}
                    </div>

                    <div className="min-w-0">
                      <label
                        htmlFor="contact-mobile"
                        className="block text-left text-[13px] font-semibold text-brand-black"
                      >
                        Mobile Number <span aria-hidden="true">*</span>
                      </label>
                      <div className="relative mt-1.5">
                        <Phone
                          className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#555555]"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                        <input
                          id="contact-mobile"
                          type="tel"
                          inputMode="tel"
                          placeholder="Enter 10-digit mobile number"
                          aria-invalid={Boolean(errors.mobileNumber)}
                          aria-describedby={
                            errors.mobileNumber ? 'contact-mobile-error' : 'contact-mobile-hint'
                          }
                          {...register('mobileNumber', {
                            onChange: (e) => {
                              const sanitized = sanitizeMobileInput(e.target.value);
                              if (sanitized !== e.target.value) {
                                e.target.value = sanitized;
                                setValue('mobileNumber', sanitized, {
                                  shouldValidate: Boolean(errors.mobileNumber),
                                  shouldDirty: true,
                                });
                              }
                            },
                            validate: (val) => {
                              const trimmed = val.trim();
                              if (!trimmed) return 'Mobile number is required.';
                              if (!/^[+\d]+$/.test(trimmed) || !normalizeIndianMobile(trimmed)) {
                                return 'Please enter a valid 10-digit Indian mobile number.';
                              }
                              return true;
                            },
                          })}
                          className={`h-11 w-full rounded-lg border pl-10 pr-3.5 text-sm text-brand-black placeholder:text-[#777777] focus:outline-none transition-all ${getFieldBorderClass(
                            Boolean(errors.mobileNumber)
                          )}`}
                        />
                      </div>
                      <span id="contact-mobile-hint" className="sr-only">
                        Enter your 10-digit Indian mobile number.
                      </span>
                      {errors.mobileNumber && (
                        <p
                          id="contact-mobile-error"
                          className="mt-1 text-xs font-medium text-brand-black"
                        >
                          {errors.mobileNumber.message}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Subject Dropdown */}
                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-left text-[13px] font-semibold text-brand-black"
                    >
                      Subject <span aria-hidden="true">*</span>
                    </label>
                    <div className="relative mt-1.5">
                      <Tag
                        className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#555555]"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <select
                        id="contact-subject"
                        aria-invalid={Boolean(errors.subject)}
                        aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                        {...register('subject', {
                          validate: (val) => {
                            const trimmed = val.trim();
                            if (!trimmed) return 'Subject is required.';
                            if (trimmed.length < 3 || trimmed.length > 120) {
                              return 'Subject must be between 3 and 120 characters.';
                            }
                            return true;
                          },
                        })}
                        className={`h-11 w-full rounded-lg border py-2 pl-10 pr-4 text-sm leading-normal focus:outline-none transition-all ${
                          selectedSubject ? 'text-brand-black' : 'text-[#777777]'
                        } ${getFieldBorderClass(Boolean(errors.subject))}`}
                      >
                        <option value="">Select a subject</option>
                        {SUBJECT_OPTIONS.map((option) => (
                          <option key={option} value={option} className="text-brand-black">
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                    {errors.subject && (
                      <p
                        id="contact-subject-error"
                        className="mt-1 text-xs font-medium text-brand-black"
                      >
                        {errors.subject.message}
                      </p>
                    )}
                  </div>

                  {/* Message Textarea + Bottom-Right Character Counter */}
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-left text-[13px] font-semibold text-brand-black"
                    >
                      Message <span aria-hidden="true">*</span>
                    </label>
                    <div className="relative mt-1.5">
                      <PenLine
                        className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-[#555555]"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <textarea
                        id="contact-message"
                        rows={5}
                        maxLength={2000}
                        placeholder="Type your message here..."
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={errors.message ? 'contact-message-error' : undefined}
                        {...register('message', {
                          validate: (val) => {
                            const trimmed = val.trim();
                            if (!trimmed) return 'Message is required.';
                            if (trimmed.length < 10) {
                              return 'Please enter at least 10 characters.';
                            }
                            if (trimmed.length > 2000) {
                              return 'Message cannot exceed 2000 characters.';
                            }
                            return true;
                          },
                        })}
                        className={`block w-full rounded-lg border py-3 pl-10 pr-3.5 text-sm text-brand-black placeholder:text-[#777777] focus:outline-none transition-all ${getFieldBorderClass(
                          Boolean(errors.message)
                        )}`}
                      />
                    </div>
                    <div className="mt-1.5 flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        {errors.message && (
                          <p
                            id="contact-message-error"
                            className="text-xs font-medium text-brand-black"
                          >
                            {errors.message.message}
                          </p>
                        )}
                      </div>
                      <span className="shrink-0 text-[11px] font-medium text-[#555555]">
                        {messageValue.length}/2000
                      </span>
                    </div>
                  </div>

                  <div className="pt-1">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="group/btn inline-flex h-12 w-full sm:w-auto items-center justify-center gap-2.5 rounded-lg bg-brand-black px-8 text-xs font-semibold uppercase tracking-[0.16em] text-brand-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-charcoal hover:shadow-[0_10px_24px_rgba(0,0,0,0.18)] disabled:opacity-50"
                    >
                      <Send
                        className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                      <span>{isSubmitting ? 'Sending...' : page.form.submitButtonLabel}</span>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Full-Width Monochrome Church Landscape Bottom Banner */}
      <section className="relative w-full overflow-hidden bg-brand-white">
        {/* Mobile (< md): Stacked heading & subtitle above full-width church landscape */}
        <div className="mx-auto max-w-[1380px] px-4 pt-4 pb-4 sm:px-8 md:hidden">
          <div className="border-l-2 border-[#CCCCCC] pl-4">
            <h2 className="font-serif text-[1.55rem] font-semibold italic leading-[1.2] text-brand-black">
              Let’s Grow in Faith Together.
            </h2>
            <p className="mt-1.5 font-sans text-[15px] leading-relaxed text-[#333333]">
              We look forward to connecting with you!
            </p>
          </div>
        </div>

        {/* Full-Width Unclipped Monochrome Church Landscape (No White Opacity Overlay) */}
        <div className="relative w-full">
          <img
            src={contactChurchSkylineImg}
            alt="Monochrome Gothic church architecture surrounded by trees along the water"
            className="block w-full h-auto select-none"
          />

          {/* Tablet & Desktop (md+): Subtle Vertical Divider & Text in Right Open Sky */}
          <div className="pointer-events-none hidden md:flex absolute inset-0 items-center pb-10 lg:pb-16">
            <div className="mx-auto flex w-full max-w-[1380px] justify-end px-8 lg:px-12 xl:px-16">
              <div className="pointer-events-auto w-[44%] lg:w-[42%] border-l border-[#CCCCCC] py-2 pl-6 lg:pl-10">
                <h2 className="font-serif text-[clamp(1.45rem,2.45vw,2.35rem)] font-semibold italic leading-[1.18] tracking-[-0.01em] text-brand-black">
                  Let’s Grow in Faith Together.
                </h2>
                <p className="mt-2 font-sans text-[14.5px] lg:text-[16.5px] leading-relaxed text-[#333333]">
                  We look forward to connecting with you!
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
