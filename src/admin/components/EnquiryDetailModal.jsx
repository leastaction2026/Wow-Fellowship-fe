import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { AlertBanner } from '../../components/ui/AlertBanner';
import { Badge } from '../../components/ui/Badge';
import { ConfirmModal } from '../../components/ui/ConfirmModal';
import { LoadingState } from '../../components/ui/LoadingState';
import { useAuth } from '../../hooks/useAuth';
import { enquiryService } from '../../services/enquiry.service';
import { ENQUIRY_STATUSES, formatEnquiryStatus } from '../../utils/constants';
import { extractApiError, formatDateTime } from '../../utils/formatters';

export function EnquiryDetailModal({ enquiryId, onClose, onUpdated, onDeleted }) {
  const { isSuperAdmin } = useAuth();

  const [detail, setDetail] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');

  const [editStatus, setEditStatus] = useState('NEW');
  const [newNote, setNewNote] = useState('');
  const [saving, setSaving] = useState(false);

  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const isOpen = Boolean(enquiryId);
  const hasUnsavedChanges = Boolean(
    detail && (editStatus !== (detail.status || 'NEW') || newNote.trim().length > 0)
  );

  // Lock background page scroll while modal is open
  useEffect(() => {
    if (!isOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  // Fetch enquiry details when enquiryId changes
  useEffect(() => {
    if (!enquiryId) {
      setDetail(null);
      setError('');
      setFeedback('');
      setNewNote('');
      return undefined;
    }

    let active = true;
    setLoading(true);
    setError('');
    setFeedback('');
    setNewNote('');

    enquiryService
      .getById(enquiryId)
      .then((data) => {
        if (!active) return;
        setDetail(data);
        setEditStatus(data.status || 'NEW');
      })
      .catch((err) => {
        if (!active) return;
        setError(extractApiError(err, 'Failed to load enquiry details.'));
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [enquiryId]);

  // Close on Escape only when safe (no unsaved changes or active mutations)
  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        if (confirmDeleteOpen || saving || deleting) return;
        if (hasUnsavedChanges) {
          setError('You have unsaved changes. Save changes or click × to close.');
          return;
        }
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, confirmDeleteOpen, saving, deleting, hasUnsavedChanges, onClose]);

  if (!isOpen) return null;

  function handleBackdropClick(e) {
    if (e.target !== e.currentTarget) return;
    if (saving || deleting || confirmDeleteOpen) return;
    if (hasUnsavedChanges) {
      setError('You have unsaved changes. Save changes or click × to close.');
      return;
    }
    onClose();
  }

  async function handleSaveChanges(e) {
    e.preventDefault();
    if (!detail || saving) return;

    const trimmedNote = newNote.trim();
    if (trimmedNote.length > 2000) {
      setError('Internal note cannot exceed 2000 characters.');
      return;
    }

    const payload = {};
    if (editStatus && editStatus !== detail.status) {
      payload.status = editStatus;
    }
    if (trimmedNote) {
      payload.note = trimmedNote;
    }

    if (Object.keys(payload).length === 0) {
      setFeedback('No changes to save.');
      return;
    }

    setSaving(true);
    setError('');
    setFeedback('');
    try {
      const updated = await enquiryService.update(detail._id, payload);
      setDetail(updated);
      setEditStatus(updated.status || 'NEW');
      setNewNote('');
      setFeedback('Enquiry changes saved successfully.');
      onUpdated?.(updated);
    } catch (err) {
      setError(extractApiError(err, 'Failed to save enquiry changes.'));
    } finally {
      setSaving(false);
    }
  }

  async function handleConfirmDelete() {
    if (!detail || deleting) return;
    setDeleting(true);
    setError('');
    try {
      await enquiryService.remove(detail._id);
      setConfirmDeleteOpen(false);
      onDeleted?.(detail);
    } catch (err) {
      setError(extractApiError(err, 'Failed to delete enquiry.'));
      setConfirmDeleteOpen(false);
    } finally {
      setDeleting(false);
    }
  }

  const isLegacyStatus = detail?.status && !ENQUIRY_STATUSES.includes(detail.status);

  return (
    <>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-brand-black/50 p-0 sm:p-4"
        role="dialog"
        aria-modal="true"
        aria-labelledby="enquiry-modal-title"
        onClick={handleBackdropClick}
      >
        <div className="flex h-full w-full flex-col overflow-hidden bg-brand-white sm:h-auto sm:max-h-[90vh] sm:max-w-xl sm:rounded-2xl sm:border sm:border-brand-border sm:shadow-[0_20px_50px_-12px_rgba(0,0,0,0.2)]">
          {/* A. Header */}
          <div className="flex items-start justify-between gap-3 border-b border-brand-border px-4 py-3.5 sm:px-5">
            <div className="min-w-0">
              <h2
                id="enquiry-modal-title"
                className="text-base font-bold leading-snug text-brand-black break-words"
              >
                {detail?.subject || 'Enquiry Details'}
              </h2>
              {detail?.createdAt && (
                <p className="mt-0.5 text-xs text-brand-charcoal">
                  Submitted {formatDateTime(detail.createdAt)}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={onClose}
              disabled={saving || deleting}
              aria-label="Close enquiry details"
              className="shrink-0 rounded-lg border border-brand-border p-1.5 text-brand-charcoal hover:border-brand-black hover:text-brand-black transition-colors disabled:opacity-50"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Scrollable Body */}
          <div className="flex-1 overflow-y-auto px-4 py-4 sm:px-5">
            {loading ? (
              <LoadingState label="Loading enquiry details..." />
            ) : !detail ? (
              <div className="space-y-3">
                <AlertBanner
                  variant="error"
                  message={error || 'Unable to load enquiry details.'}
                />
              </div>
            ) : (
              <form id="enquiry-manage-form" onSubmit={handleSaveChanges} className="space-y-4">
                {feedback && (
                  <AlertBanner
                    variant="success"
                    message={feedback}
                    onDismiss={() => setFeedback('')}
                  />
                )}
                {error && (
                  <AlertBanner
                    variant="error"
                    message={error}
                    onDismiss={() => setError('')}
                  />
                )}

                {/* B. Sender Information */}
                <section className="space-y-2">
                  <h3 className="text-[11px] font-bold uppercase tracking-wider text-brand-charcoal">
                    Sender Information
                  </h3>
                  <dl className="grid grid-cols-1 gap-3 rounded-xl border border-brand-border bg-brand-light/60 p-3.5 text-sm sm:grid-cols-2">
                    <div className="min-w-0">
                      <dt className="text-[11px] font-semibold uppercase tracking-wider text-brand-charcoal">
                        Full Name
                      </dt>
                      <dd className="mt-0.5 font-medium text-brand-black break-words">
                        {detail.fullName}
                      </dd>
                    </div>
                    <div className="min-w-0">
                      <dt className="text-[11px] font-semibold uppercase tracking-wider text-brand-charcoal">
                        Mobile Number
                      </dt>
                      <dd className="mt-0.5">
                        <a
                          href={`tel:${detail.mobileNumber}`}
                          className="text-brand-black hover:underline"
                        >
                          {detail.mobileNumber}
                        </a>
                      </dd>
                    </div>
                    <div className="min-w-0 sm:col-span-2">
                      <dt className="text-[11px] font-semibold uppercase tracking-wider text-brand-charcoal">
                        Email Address
                      </dt>
                      <dd className="mt-0.5 break-all">
                        <a
                          href={`mailto:${detail.email}`}
                          className="text-brand-black hover:underline"
                        >
                          {detail.email}
                        </a>
                      </dd>
                    </div>
                  </dl>
                </section>

                {/* C. Message */}
                <section className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-[11px] font-bold uppercase tracking-wider text-brand-charcoal">
                      Message
                    </h3>
                    <Badge value={detail.status} label={formatEnquiryStatus(detail.status)} />
                  </div>
                  <div className="max-h-56 overflow-y-auto rounded-xl border border-brand-border bg-brand-light/40 p-3.5 text-sm leading-relaxed text-brand-black whitespace-pre-wrap break-words">
                    {detail.message}
                  </div>
                </section>

                {/* D. Manage Enquiry & E. Internal Admin Note */}
                <section className="space-y-3 border-t border-brand-border pt-4">
                  <h3 className="text-[11px] font-bold uppercase tracking-wider text-brand-charcoal">
                    Manage Enquiry
                  </h3>

                  <div>
                    <label
                      htmlFor="modal-enquiry-status"
                      className="block text-xs font-semibold uppercase tracking-wider text-brand-black"
                    >
                      Status
                    </label>
                    <select
                      id="modal-enquiry-status"
                      value={editStatus}
                      onChange={(e) => setEditStatus(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-brand-border bg-brand-white px-3 py-2 text-sm text-brand-black focus:border-brand-black focus:outline-none transition-colors"
                    >
                      {isLegacyStatus && (
                        <option value={detail.status}>
                          {formatEnquiryStatus(detail.status)}
                        </option>
                      )}
                      {ENQUIRY_STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {formatEnquiryStatus(s)}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="modal-enquiry-note"
                      className="block text-xs font-semibold uppercase tracking-wider text-brand-black"
                    >
                      Internal Admin Note (Optional)
                    </label>
                    <textarea
                      id="modal-enquiry-note"
                      rows={3}
                      maxLength={2000}
                      value={newNote}
                      onChange={(e) => setNewNote(e.target.value)}
                      placeholder="Add an optional internal note about this enquiry..."
                      className="mt-1.5 w-full rounded-lg border border-brand-border bg-brand-white px-3 py-2 text-sm text-brand-black focus:border-brand-black focus:outline-none transition-colors"
                    />
                  </div>
                </section>
              </form>
            )}
          </div>

          {/* F. Modal Footer Actions */}
          {detail && !loading && (
            <div className="flex flex-col-reverse gap-2.5 border-t border-brand-border bg-brand-white px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-5">
              {isSuperAdmin ? (
                <button
                  type="button"
                  onClick={() => setConfirmDeleteOpen(true)}
                  disabled={saving || deleting}
                  className="min-h-[40px] w-full sm:w-auto rounded-lg border border-brand-border bg-brand-white px-4 py-2 text-xs font-semibold uppercase tracking-wider text-brand-charcoal hover:border-brand-black hover:text-brand-black transition-colors disabled:opacity-50"
                >
                  Delete Enquiry
                </button>
              ) : (
                <span className="hidden sm:inline" />
              )}

              <button
                type="submit"
                form="enquiry-manage-form"
                disabled={saving || deleting}
                className="min-h-[40px] w-full sm:w-auto rounded-lg border border-brand-black bg-brand-black px-5 py-2 text-xs font-semibold uppercase tracking-wider text-brand-white hover:bg-brand-charcoal transition-colors disabled:opacity-50"
              >
                {saving ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          )}
        </div>
      </div>

      <ConfirmModal
        isOpen={confirmDeleteOpen}
        title="Delete Enquiry"
        message={`Are you sure you want to permanently delete the enquiry from ${detail?.fullName}? This action cannot be undone.`}
        confirmLabel="Delete Enquiry"
        isProcessing={deleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => setConfirmDeleteOpen(false)}
      />
    </>
  );
}
