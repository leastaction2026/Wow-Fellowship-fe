import { useCallback, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Globe, Instagram, Mail, MapPin, MessageCircle, RefreshCw } from 'lucide-react';
import { AlertBanner } from '../../components/ui/AlertBanner';
import { ConfirmModal } from '../../components/ui/ConfirmModal';
import { LoadingState } from '../../components/ui/LoadingState';
import { useContactInfo } from '../../context/ContactInfoContext';
import { contactInfoService } from '../../services/contactInfo.service';
import {
  EMAIL_REGEX,
  INSTAGRAM_HANDLE_REGEX,
  INSTAGRAM_URL_REGEX,
  WEBSITE_REGEX,
  WHATSAPP_REGEX,
  formatInstagramHref,
  formatInstagramLabel,
  formatWebsiteHref,
  formatWebsiteLabel,
  formatWhatsAppHref,
} from '../../utils/contactHelpers';
import { extractApiError, formatDateTime } from '../../utils/formatters';

export function ContactInfoPage() {
  const { updateContactInfoCache } = useContactInfo();

  const [savedInfo, setSavedInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');
  const [pendingPayload, setPendingPayload] = useState(null);
  const [saving, setSaving] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      website: '',
      email: '',
      instagram: '',
      location: '',
      whatsapp: '',
    },
  });

  const loadContactInfo = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await contactInfoService.getAdmin();
      setSavedInfo(data);
      reset({
        website: data.website || '',
        email: data.email || '',
        instagram: data.instagram || '',
        location: data.location || '',
        whatsapp: data.whatsapp || '',
      });
    } catch (err) {
      setError(extractApiError(err, 'Failed to load contact information.'));
    } finally {
      setLoading(false);
    }
  }, [reset]);

  useEffect(() => {
    loadContactInfo();
  }, [loadContactInfo]);

  function onPrepareSave(values) {
    setError('');
    setFeedback('');

    const payload = {
      website: values.website.trim() || savedInfo?.website || '',
      email: values.email.trim().toLowerCase() || savedInfo?.email || '',
      instagram: values.instagram.trim() || savedInfo?.instagram || '',
      location: values.location.trim() || savedInfo?.location || '',
      whatsapp: values.whatsapp.trim(),
    };

    const hasChanges =
      !savedInfo ||
      payload.website !== savedInfo.website ||
      payload.email !== savedInfo.email ||
      payload.instagram !== savedInfo.instagram ||
      payload.location !== savedInfo.location ||
      payload.whatsapp !== (savedInfo.whatsapp || '');

    if (!hasChanges) {
      setFeedback('No changes detected.');
      return;
    }

    setPendingPayload(payload);
  }

  async function handleConfirmSave() {
    if (!pendingPayload) return;
    setSaving(true);
    setError('');
    setFeedback('');
    try {
      const updated = await contactInfoService.updateAdmin(pendingPayload);
      setSavedInfo(updated);
      reset({
        website: updated.website || '',
        email: updated.email || '',
        instagram: updated.instagram || '',
        location: updated.location || '',
        whatsapp: updated.whatsapp || '',
      });
      updateContactInfoCache(updated);
      setFeedback('Contact information updated and published to the website.');
      setPendingPayload(null);
    } catch (err) {
      setError(extractApiError(err, 'Failed to update contact information.'));
      setPendingPayload(null);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-brand-black">
            Contact Information
          </h1>
          <p className="mt-1 text-sm text-brand-charcoal">
            Manage the public contact details displayed on the Contact Us page and website footer.
          </p>
        </div>
        <button
          type="button"
          onClick={loadContactInfo}
          disabled={loading}
          className="inline-flex items-center gap-2 self-start rounded-lg border border-brand-border bg-brand-white px-4 py-2 text-xs font-semibold uppercase tracking-wider text-brand-black shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:border-brand-black transition-colors disabled:opacity-50"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
          Refresh
        </button>
      </div>

      {feedback && (
        <AlertBanner variant="success" message={feedback} onDismiss={() => setFeedback('')} />
      )}
      {error && <AlertBanner variant="error" message={error} onDismiss={() => setError('')} />}

      {loading && !savedInfo ? (
        <LoadingState label="Loading saved contact information..." />
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Current Saved Contact Details */}
          <section className="lg:col-span-5 rounded-xl border border-brand-black bg-brand-black p-6 text-brand-white shadow-[0_6px_18px_-6px_rgba(0,0,0,0.18)] space-y-5 self-start">
            <div className="border-b border-brand-charcoal pb-4">
              <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-brand-white">
                Current Published Details
              </h2>
              <p className="mt-1 text-xs text-brand-border">
                Live values currently displayed across the public website.
              </p>
            </div>

            <ul className="space-y-4 text-sm text-brand-border">
              <li className="flex items-start gap-3">
                <Globe className="mt-0.5 h-4 w-4 shrink-0 text-brand-white" />
                <div className="min-w-0">
                  <span className="block text-[11px] uppercase tracking-wider text-brand-border">
                    Website
                  </span>
                  <a
                    href={formatWebsiteHref(savedInfo?.website)}
                    target="_blank"
                    rel="noreferrer"
                    className="font-medium text-brand-white hover:underline break-all"
                  >
                    {formatWebsiteLabel(savedInfo?.website) || '—'}
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-white" />
                <div className="min-w-0">
                  <span className="block text-[11px] uppercase tracking-wider text-brand-border">
                    Email
                  </span>
                  <a
                    href={savedInfo?.email ? `mailto:${savedInfo.email}` : '#'}
                    className="font-medium text-brand-white hover:underline break-all"
                  >
                    {savedInfo?.email || '—'}
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <Instagram className="mt-0.5 h-4 w-4 shrink-0 text-brand-white" />
                <div className="min-w-0">
                  <span className="block text-[11px] uppercase tracking-wider text-brand-border">
                    Instagram
                  </span>
                  <a
                    href={formatInstagramHref(savedInfo?.instagram)}
                    target="_blank"
                    rel="noreferrer"
                    className="font-medium text-brand-white hover:underline break-all"
                  >
                    {formatInstagramLabel(savedInfo?.instagram) || '—'}
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-white" />
                <div className="min-w-0">
                  <span className="block text-[11px] uppercase tracking-wider text-brand-border">
                    Location
                  </span>
                  <span className="font-medium text-brand-white">{savedInfo?.location || '—'}</span>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-brand-white" />
                <div className="min-w-0">
                  <span className="block text-[11px] uppercase tracking-wider text-brand-border">
                    WhatsApp (Optional)
                  </span>
                  {savedInfo?.whatsapp ? (
                    <a
                      href={formatWhatsAppHref(savedInfo.whatsapp)}
                      target="_blank"
                      rel="noreferrer"
                      className="font-medium text-brand-white hover:underline"
                    >
                      {savedInfo.whatsapp}
                    </a>
                  ) : (
                    <span className="text-xs italic text-brand-border">
                      Not configured (hidden publicly)
                    </span>
                  )}
                </div>
              </li>
            </ul>

            {savedInfo?.updatedAt && (
              <div className="border-t border-brand-charcoal pt-4 text-xs text-brand-border space-y-1">
                <p>Last updated: {formatDateTime(savedInfo.updatedAt)}</p>
                {savedInfo.updatedBy?.email && <p>Updated by: {savedInfo.updatedBy.email}</p>}
              </div>
            )}
          </section>

          {/* Right: Edit Contact Information Form */}
          <section className="lg:col-span-7 rounded-xl border border-brand-border bg-brand-white p-5 sm:p-8 shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
            <div className="border-b border-brand-border pb-4">
              <h2 className="text-sm font-bold uppercase tracking-wider text-brand-black">
                Edit Contact Information
              </h2>
              <p className="mt-1 text-xs text-brand-charcoal">
                Leaving a required field blank preserves the currently saved value. Leave WhatsApp
                empty if the organization does not use a public WhatsApp number.
              </p>
            </div>

            <form onSubmit={handleSubmit(onPrepareSave)} className="mt-6 space-y-5" noValidate>
              <div>
                <label
                  htmlFor="ci-website"
                  className="block text-xs font-semibold uppercase tracking-wider text-brand-black"
                >
                  Website URL
                </label>
                <input
                  id="ci-website"
                  type="text"
                  {...register('website', {
                    validate: (val) => {
                      const v = val.trim();
                      if (!v) return true;
                      return (
                        WEBSITE_REGEX.test(v) ||
                        'Enter a valid website URL (e.g. www.wowfellowship.org)'
                      );
                    },
                  })}
                  placeholder="www.wowfellowship.org"
                  className="mt-1.5 w-full rounded-lg border border-brand-border bg-brand-white px-3.5 py-2.5 text-sm text-brand-black focus:border-brand-black focus:outline-none transition-colors"
                />
                {errors.website && (
                  <p className="mt-1 text-xs font-medium text-brand-black">
                    {errors.website.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="ci-email"
                  className="block text-xs font-semibold uppercase tracking-wider text-brand-black"
                >
                  Email Address
                </label>
                <input
                  id="ci-email"
                  type="email"
                  {...register('email', {
                    validate: (val) => {
                      const v = val.trim();
                      if (!v) return true;
                      return EMAIL_REGEX.test(v) || 'Enter a valid email address';
                    },
                  })}
                  placeholder="connect@wowfellowship.org"
                  className="mt-1.5 w-full rounded-lg border border-brand-border bg-brand-white px-3.5 py-2.5 text-sm text-brand-black focus:border-brand-black focus:outline-none transition-colors"
                />
                {errors.email && (
                  <p className="mt-1 text-xs font-medium text-brand-black">
                    {errors.email.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="ci-instagram"
                  className="block text-xs font-semibold uppercase tracking-wider text-brand-black"
                >
                  Instagram Handle / Profile URL
                </label>
                <input
                  id="ci-instagram"
                  type="text"
                  {...register('instagram', {
                    validate: (val) => {
                      const v = val.trim();
                      if (!v) return true;
                      return (
                        INSTAGRAM_HANDLE_REGEX.test(v) ||
                        INSTAGRAM_URL_REGEX.test(v) ||
                        'Enter a valid Instagram handle (@wowfellowshiporg) or profile URL'
                      );
                    },
                  })}
                  placeholder="@wowfellowshiporg"
                  className="mt-1.5 w-full rounded-lg border border-brand-border bg-brand-white px-3.5 py-2.5 text-sm text-brand-black focus:border-brand-black focus:outline-none transition-colors"
                />
                {errors.instagram && (
                  <p className="mt-1 text-xs font-medium text-brand-black">
                    {errors.instagram.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="ci-location"
                  className="block text-xs font-semibold uppercase tracking-wider text-brand-black"
                >
                  Location
                </label>
                <input
                  id="ci-location"
                  type="text"
                  {...register('location', {
                    validate: (val) => {
                      const v = val.trim();
                      if (!v) return true;
                      if (v.length < 2) return 'Location must be at least 2 characters';
                      if (v.length > 160) return 'Location cannot exceed 160 characters';
                      return true;
                    },
                  })}
                  placeholder="Chennai, Tamil Nadu, India"
                  className="mt-1.5 w-full rounded-lg border border-brand-border bg-brand-white px-3.5 py-2.5 text-sm text-brand-black focus:border-brand-black focus:outline-none transition-colors"
                />
                {errors.location && (
                  <p className="mt-1 text-xs font-medium text-brand-black">
                    {errors.location.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="ci-whatsapp"
                  className="block text-xs font-semibold uppercase tracking-wider text-brand-black"
                >
                  WhatsApp Number (Optional)
                </label>
                <input
                  id="ci-whatsapp"
                  type="tel"
                  {...register('whatsapp', {
                    validate: (val) => {
                      const v = val.trim();
                      if (!v) return true;
                      if (!WHATSAPP_REGEX.test(v)) {
                        return 'Enter a valid WhatsApp number (digits, +, spaces, hyphens)';
                      }
                      const digits = v.replace(/\D/g, '');
                      if (digits.length < 7 || digits.length > 15) {
                        return 'WhatsApp number must contain between 7 and 15 digits';
                      }
                      return true;
                    },
                  })}
                  placeholder="Leave empty if not provided"
                  className="mt-1.5 w-full rounded-lg border border-brand-border bg-brand-white px-3.5 py-2.5 text-sm text-brand-black focus:border-brand-black focus:outline-none transition-colors"
                />
                {errors.whatsapp && (
                  <p className="mt-1 text-xs font-medium text-brand-black">
                    {errors.whatsapp.message}
                  </p>
                )}
              </div>

              <div className="flex flex-col-reverse gap-3 border-t border-brand-border pt-5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-end">
                <button
                  type="button"
                  onClick={() => {
                    if (!savedInfo) return;
                    reset({
                      website: savedInfo.website || '',
                      email: savedInfo.email || '',
                      instagram: savedInfo.instagram || '',
                      location: savedInfo.location || '',
                      whatsapp: savedInfo.whatsapp || '',
                    });
                    setError('');
                    setFeedback('');
                  }}
                  className="min-h-[42px] w-full sm:w-auto rounded-lg border border-brand-border bg-brand-white px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-brand-charcoal hover:border-brand-black hover:text-brand-black transition-colors"
                >
                  Reset
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="min-h-[42px] w-full sm:w-auto rounded-lg border border-brand-black bg-brand-black px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-brand-white hover:bg-brand-charcoal transition-colors disabled:opacity-50"
                >
                  {saving ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}

      <ConfirmModal
        isOpen={Boolean(pendingPayload)}
        title="Save Contact Information"
        message="Confirm updating the organization's public contact information? Saved changes will appear immediately on the Contact Us page and website footer."
        confirmLabel="Confirm & Save"
        isProcessing={saving}
        onConfirm={handleConfirmSave}
        onCancel={() => setPendingPayload(null)}
      />
    </div>
  );
}
