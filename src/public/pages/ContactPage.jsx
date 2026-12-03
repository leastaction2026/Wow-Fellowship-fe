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

export function ContactPage() {
  const page = APPROVED_WEBSITE_CONTENT.contact;
  const { contactInfo } = useContactInfo();

  const [submitError, setSubmitError] = useState('');
  const [submitSuccess, setSubmitSuccess] = useState('');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      fullName: '',
      email: '',
      mobileNumber: '',
      subject: '',
      message: '',
    },
  });

  async function onSubmit(values) {
    setSubmitError('');
    setSubmitSuccess('');
    try {
      await publicService.submitEnquiry({
        fullName: values.fullName.trim(),
        email: values.email.trim(),
        mobileNumber: values.mobileNumber.trim(),
        subject: values.subject.trim(),
        message: values.message.trim(),
      });
      setSubmitSuccess(page.form.confirmationMessage);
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
                      {...register('fullName', {
                        required: 'Full Name is required',
                        minLength: { value: 2, message: 'Full Name must be at least 2 characters' },
                        maxLength: { value: 120, message: 'Full Name cannot exceed 120 characters' },
                      })}
                      className="mt-1.5 w-full border border-brand-border bg-brand-white px-3.5 py-2.5 text-sm text-brand-black focus:border-brand-black focus:outline-none"
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs font-medium text-brand-black">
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
                        {...register('email', {
                          required: 'Email Address is required',
                          pattern: {
                            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                            message: 'Please enter a valid email address',
                          },
                        })}
                        className="mt-1.5 w-full border border-brand-border bg-brand-white px-3.5 py-2.5 text-sm text-brand-black focus:border-brand-black focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs font-medium text-brand-black">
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
                        {...register('mobileNumber', {
                          required: 'Mobile Number is required',
                          minLength: {
                            value: 7,
                            message: 'Mobile Number must be at least 7 characters',
                          },
                          maxLength: {
                            value: 20,
                            message: 'Mobile Number cannot exceed 20 characters',
                          },
                          pattern: {
                            value: /^[+\d\s()-]+$/,
                            message: 'Please enter a valid mobile number',
                          },
                        })}
                        className="mt-1.5 w-full border border-brand-border bg-brand-white px-3.5 py-2.5 text-sm text-brand-black focus:border-brand-black focus:outline-none"
                      />
                      {errors.mobileNumber && (
                        <p className="mt-1 text-xs font-medium text-brand-black">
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
                      {...register('subject', {
                        required: 'Subject is required',
                        minLength: { value: 2, message: 'Subject must be at least 2 characters' },
                        maxLength: { value: 200, message: 'Subject cannot exceed 200 characters' },
                      })}
                      className="mt-1.5 w-full border border-brand-border bg-brand-white px-3.5 py-2.5 text-sm text-brand-black focus:border-brand-black focus:outline-none"
                    />
                    {errors.subject && (
                      <p className="mt-1 text-xs font-medium text-brand-black">
                        {errors.subject.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold uppercase tracking-wider text-brand-black"
                    >
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      {...register('message', {
                        required: 'Message is required',
                        minLength: { value: 5, message: 'Message must be at least 5 characters' },
                        maxLength: { value: 5000, message: 'Message cannot exceed 5000 characters' },
                      })}
                      className="mt-1.5 w-full border border-brand-border bg-brand-white px-3.5 py-2.5 text-sm text-brand-black focus:border-brand-black focus:outline-none"
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs font-medium text-brand-black">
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
