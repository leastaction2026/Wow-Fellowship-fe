import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Globe, Instagram, Mail, MapPin, MessageCircle } from 'lucide-react';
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

  return (
    <div>
      {/* Header / Let's Connect */}
      <section className="w-full border-b border-brand-border bg-brand-white">
        <div className="w-full px-4 py-12 sm:px-8 sm:py-18 lg:px-12 lg:py-20 xl:px-16">
          <div className="max-w-4xl space-y-5">
            <h1 className="font-serif text-[clamp(1.9rem,4.2vw,3rem)] font-semibold tracking-tight text-brand-black leading-[1.1]">
              {page.letsConnect.heading}
            </h1>
            <div className="max-w-[65ch] space-y-3 text-[15px] sm:text-base leading-[1.7] text-brand-charcoal">
              {page.letsConnect.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content & Contact Form */}
      <section className="w-full bg-brand-light">
        <div className="w-full px-4 py-12 sm:px-8 sm:py-18 lg:px-12 lg:py-20 xl:px-16">
          <div className="grid grid-cols-1 gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-16">
            {/* Left Column: Be Part of the Journey & Contact Information */}
            <div className="min-w-0 lg:col-span-5 space-y-6 sm:space-y-8">
              <div className="border border-brand-border bg-brand-white p-5 sm:p-7 space-y-4">
                <h2 className="text-xs font-bold uppercase tracking-[0.22em] text-brand-black">
                  {page.bePartOfJourney.heading}
                </h2>
                <div className="space-y-3 text-sm leading-relaxed text-brand-charcoal">
                  {page.bePartOfJourney.paragraphs.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <div className="border border-brand-black bg-brand-black p-5 sm:p-7 text-brand-white space-y-5">
                <h2 className="text-xs font-bold uppercase tracking-[0.22em] text-brand-white">
                  {page.contactInfoHeading}
                </h2>
                <ul className="space-y-4 text-sm text-brand-border">
                  <li className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-white" />
                    <div className="min-w-0">
                      <span className="block text-[11px] uppercase tracking-wider text-brand-border">
                        Email
                      </span>
                      {contactInfo?.email ? (
                        <a
                          href={`mailto:${contactInfo.email}`}
                          className="font-medium text-brand-white hover:underline break-all"
                        >
                          {contactInfo.email}
                        </a>
                      ) : (
                        <span className="font-medium text-brand-white">—</span>
                      )}
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Globe className="mt-0.5 h-4 w-4 shrink-0 text-brand-white" />
                    <div className="min-w-0">
                      <span className="block text-[11px] uppercase tracking-wider text-brand-border">
                        Website
                      </span>
                      {contactInfo?.website ? (
                        <a
                          href={formatWebsiteHref(contactInfo.website)}
                          target="_blank"
                          rel="noreferrer"
                          className="font-medium text-brand-white hover:underline break-all"
                        >
                          {formatWebsiteLabel(contactInfo.website)}
                        </a>
                      ) : (
                        <span className="font-medium text-brand-white">—</span>
                      )}
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Instagram className="mt-0.5 h-4 w-4 shrink-0 text-brand-white" />
                    <div className="min-w-0">
                      <span className="block text-[11px] uppercase tracking-wider text-brand-border">
                        Instagram
                      </span>
                      {contactInfo?.instagram ? (
                        <a
                          href={formatInstagramHref(contactInfo.instagram)}
                          target="_blank"
                          rel="noreferrer"
                          className="font-medium text-brand-white hover:underline break-all"
                        >
                          {formatInstagramLabel(contactInfo.instagram)}
                        </a>
                      ) : (
                        <span className="font-medium text-brand-white">—</span>
                      )}
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-white" />
                    <div className="min-w-0">
                      <span className="block text-[11px] uppercase tracking-wider text-brand-border">
                        Location
                      </span>
                      <span className="font-medium text-brand-white break-words">
                        {contactInfo?.location || '—'}
                      </span>
                    </div>
                  </li>
                  {contactInfo?.whatsapp && (
                    <li className="flex items-start gap-3">
                      <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-brand-white" />
                      <div className="min-w-0">
                        <span className="block text-[11px] uppercase tracking-wider text-brand-border">
                          WhatsApp
                        </span>
                        <a
                          href={formatWhatsAppHref(contactInfo.whatsapp)}
                          target="_blank"
                          rel="noreferrer"
                          className="font-medium text-brand-white hover:underline break-all"
                        >
                          {contactInfo.whatsapp}
                        </a>
                      </div>
                    </li>
                  )}
                </ul>
              </div>
            </div>

            {/* Right Column: Send Us a Message Form */}
            <div className="min-w-0 lg:col-span-7">
              <div className="border border-brand-border bg-brand-white p-5 sm:p-10">
                <h2 className="font-serif text-[clamp(1.6rem,3vw,1.875rem)] font-semibold text-brand-black">
                  {page.form.heading}
                </h2>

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

                <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-5" noValidate>
                  <div>
                    <label
                      htmlFor="contact-fullName"
                      className="block text-xs font-semibold uppercase tracking-wider text-brand-black"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-fullName"
                      type="text"
                      maxLength={80}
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
                      className={`mt-1.5 w-full border bg-brand-white px-3.5 py-2.5 text-sm text-brand-black focus:outline-none ${
                        errors.fullName
                          ? 'border-brand-black ring-1 ring-brand-black'
                          : 'border-brand-border focus:border-brand-black'
                      }`}
                    />
                    {errors.fullName && (
                      <p
                        id="contact-fullName-error"
                        className="mt-1 text-xs font-medium text-brand-black"
                      >
                        {errors.fullName.message}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold uppercase tracking-wider text-brand-black"
                      >
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        maxLength={254}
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
                        className={`mt-1.5 w-full border bg-brand-white px-3.5 py-2.5 text-sm text-brand-black focus:outline-none ${
                          errors.email
                            ? 'border-brand-black ring-1 ring-brand-black'
                            : 'border-brand-border focus:border-brand-black'
                        }`}
                      />
                      {errors.email && (
                        <p
                          id="contact-email-error"
                          className="mt-1 text-xs font-medium text-brand-black"
                        >
                          {errors.email.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-mobile"
                        className="block text-xs font-semibold uppercase tracking-wider text-brand-black"
                      >
                        Mobile Number *
                      </label>
                      <input
                        id="contact-mobile"
                        type="tel"
                        inputMode="tel"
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
                        className={`mt-1.5 w-full border bg-brand-white px-3.5 py-2.5 text-sm text-brand-black focus:outline-none ${
                          errors.mobileNumber
                            ? 'border-brand-black ring-1 ring-brand-black'
                            : 'border-brand-border focus:border-brand-black'
                        }`}
                      />
                      <p id="contact-mobile-hint" className="mt-1 text-[11px] text-brand-charcoal">
                        Enter your 10-digit mobile number.
                      </p>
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

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-semibold uppercase tracking-wider text-brand-black"
                    >
                      Subject *
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      maxLength={120}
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
                      className={`mt-1.5 w-full border bg-brand-white px-3.5 py-2.5 text-sm text-brand-black focus:outline-none ${
                        errors.subject
                          ? 'border-brand-black ring-1 ring-brand-black'
                          : 'border-brand-border focus:border-brand-black'
                      }`}
                    />
                    {errors.subject && (
                      <p
                        id="contact-subject-error"
                        className="mt-1 text-xs font-medium text-brand-black"
                      >
                        {errors.subject.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-semibold uppercase tracking-wider text-brand-black"
                      >
                        Message *
                      </label>
                      <span className="text-[11px] text-brand-charcoal">
                        {messageValue.length}/2000
                      </span>
                    </div>
                    <textarea
                      id="contact-message"
                      rows={5}
                      maxLength={2000}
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
                      className={`mt-1.5 w-full border bg-brand-white px-3.5 py-2.5 text-sm text-brand-black focus:outline-none ${
                        errors.message
                          ? 'border-brand-black ring-1 ring-brand-black'
                          : 'border-brand-border focus:border-brand-black'
                      }`}
                    />
                    {errors.message && (
                      <p
                        id="contact-message-error"
                        className="mt-1 text-xs font-medium text-brand-black"
                      >
                        {errors.message.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="min-h-[46px] w-full sm:w-auto border border-brand-black bg-brand-black px-8 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-brand-white hover:bg-brand-charcoal transition-colors disabled:opacity-50"
                  >
                    {isSubmitting ? 'Sending...' : page.form.submitButtonLabel}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
