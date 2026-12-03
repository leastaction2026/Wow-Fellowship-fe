import { useCallback, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Eye, Search, Trash2 } from 'lucide-react';
import { AlertBanner } from '../../components/ui/AlertBanner';
import { Badge } from '../../components/ui/Badge';
import { ConfirmModal } from '../../components/ui/ConfirmModal';
import { Drawer } from '../../components/ui/Drawer';
import { EmptyState } from '../../components/ui/EmptyState';
import { LoadingState } from '../../components/ui/LoadingState';
import { Pagination } from '../../components/ui/Pagination';
import { useAuth } from '../../hooks/useAuth';
import { useDebounce } from '../../hooks/useDebounce';
import { enquiryService } from '../../services/enquiry.service';
import { ENQUIRY_PRIORITIES, ENQUIRY_STATUSES } from '../../utils/constants';
import { extractApiError, formatDate, formatDateTime } from '../../utils/formatters';

export function EnquiriesPage() {
  const { admin, isSuperAdmin } = useAuth();
  const [searchParams] = useSearchParams();

  const [enquiries, setEnquiries] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');

  // Filters
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 350);
  const [statusFilter, setStatusFilter] = useState(searchParams.get('status') || '');
  const [priorityFilter, setPriorityFilter] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [page, setPage] = useState(1);

  // Assignable admin (current signed-in admin; existing external assignees remain preserved on detail)
  const [assignableAdmins, setAssignableAdmins] = useState([]);

  // Drawer & detail state
  const [selectedId, setSelectedId] = useState(null);
  const [detail, setDetail] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [editStatus, setEditStatus] = useState('');
  const [editPriority, setEditPriority] = useState('');
  const [editAssignedTo, setEditAssignedTo] = useState('');
  const [newNote, setNewNote] = useState('');
  const [saving, setSaving] = useState(false);

  // Delete confirmation
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (admin) {
      setAssignableAdmins([{ id: admin.id, name: admin.name, email: admin.email, role: admin.role }]);
    } else {
      setAssignableAdmins([]);
    }
  }, [admin]);

  const fetchEnquiries = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await enquiryService.list({
        page,
        limit: 10,
        search: debouncedSearch,
        status: statusFilter,
        priority: priorityFilter,
        dateFrom,
        dateTo,
      });
      setEnquiries(res.items);
      setPagination(res.pagination);
    } catch (err) {
      setError(extractApiError(err, 'Failed to load enquiries.'));
    } finally {
      setLoading(false);
    }
  }, [page, debouncedSearch, statusFilter, priorityFilter, dateFrom, dateTo]);

  useEffect(() => {
    fetchEnquiries();
  }, [fetchEnquiries]);

  async function openDetail(id) {
    setSelectedId(id);
    setDetailLoading(true);
    setNewNote('');
    try {
      const data = await enquiryService.getById(id);
      setDetail(data);
      setEditStatus(data.status);
      setEditPriority(data.priority);
      setEditAssignedTo(data.assignedTo?._id || '');
    } catch (err) {
      setError(extractApiError(err, 'Failed to load enquiry details.'));
      setSelectedId(null);
    } finally {
      setDetailLoading(false);
    }
  }

  async function handleUpdateEnquiry(e) {
    e.preventDefault();
    if (!detail) return;

    const payload = {};
    if (editStatus !== detail.status) payload.status = editStatus;
    if (editPriority !== detail.priority) payload.priority = editPriority;
    const currentAssignedId = detail.assignedTo?._id || '';
    if (editAssignedTo !== currentAssignedId) {
      payload.assignedTo = editAssignedTo || null;
    }
    if (newNote.trim()) {
      payload.note = newNote.trim();
    }

    if (Object.keys(payload).length === 0) {
      setFeedback('No changes to save.');
      return;
    }

    setSaving(true);
    setError('');
    try {
      const updated = await enquiryService.update(detail._id, payload);
      setDetail(updated);
      setNewNote('');
      setFeedback('Enquiry updated successfully.');
      fetchEnquiries();
    } catch (err) {
      setError(extractApiError(err, 'Failed to update enquiry.'));
    } finally {
      setSaving(false);
    }
  }

  async function handleConfirmDelete() {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await enquiryService.remove(deleteTarget._id);
      setFeedback(`Deleted enquiry from ${deleteTarget.fullName}.`);
      if (selectedId === deleteTarget._id) {
        setSelectedId(null);
        setDetail(null);
      }
      setDeleteTarget(null);
      fetchEnquiries();
    } catch (err) {
      setError(extractApiError(err, 'Failed to delete enquiry.'));
    } finally {
      setDeleting(false);
    }
  }

  function resetFilters() {
    setSearch('');
    setStatusFilter('');
    setPriorityFilter('');
    setDateFrom('');
    setDateTo('');
    setPage(1);
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-brand-black">Enquiry Management</h1>
        <p className="mt-1 text-sm text-brand-charcoal">
          Review, assign, annotate, and resolve enquiries submitted from the public contact form.
        </p>
      </div>

      {feedback && <AlertBanner variant="success" message={feedback} onDismiss={() => setFeedback('')} />}
      {error && <AlertBanner variant="error" message={error} onDismiss={() => setError('')} />}

      {/* Search & Filters */}
      <div className="border border-brand-border bg-brand-white p-4">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-6">
          <div className="relative xl:col-span-2">
            <Search className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-brand-charcoal" />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search name, email, or mobile..."
              className="w-full border border-brand-border bg-brand-white py-2 pl-9 pr-3 text-sm text-brand-black focus:border-brand-black focus:outline-none"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setPage(1);
            }}
            aria-label="Filter by status"
            className="border border-brand-border bg-brand-white px-3 py-2 text-sm text-brand-black focus:border-brand-black focus:outline-none"
          >
            <option value="">All Statuses</option>
            {ENQUIRY_STATUSES.map((s) => (
              <option key={s} value={s}>
                {s.replace(/_/g, ' ')}
              </option>
            ))}
          </select>

          <select
            value={priorityFilter}
            onChange={(e) => {
              setPriorityFilter(e.target.value);
              setPage(1);
            }}
            aria-label="Filter by priority"
            className="border border-brand-border bg-brand-white px-3 py-2 text-sm text-brand-black focus:border-brand-black focus:outline-none"
          >
            <option value="">All Priorities</option>
            {ENQUIRY_PRIORITIES.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>

          <input
            type="date"
            value={dateFrom}
            onChange={(e) => {
              setDateFrom(e.target.value);
              setPage(1);
            }}
            aria-label="From date"
            className="border border-brand-border bg-brand-white px-3 py-2 text-sm text-brand-black focus:border-brand-black focus:outline-none"
          />

          <div className="flex min-w-0 gap-2">
            <input
              type="date"
              value={dateTo}
              onChange={(e) => {
                setDateTo(e.target.value);
                setPage(1);
              }}
              aria-label="To date"
              className="min-w-0 flex-1 border border-brand-border bg-brand-white px-3 py-2 text-sm text-brand-black focus:border-brand-black focus:outline-none"
            />
            <button
              type="button"
              onClick={resetFilters}
              className="shrink-0 border border-brand-border px-3 py-2 text-xs font-semibold uppercase tracking-wider text-brand-charcoal hover:border-brand-black hover:text-brand-black"
            >
              Clear
            </button>
          </div>
        </div>
      </div>

      {/* Responsive Enquiries List (Mobile Cards + Tablet/Desktop Table) */}
      <div className="border border-brand-border bg-brand-white overflow-hidden">
        {loading ? (
          <LoadingState label="Loading enquiries..." />
        ) : enquiries.length === 0 ? (
          <EmptyState
            title="No enquiries match your filters"
            description="Adjust search or filter criteria, or wait for new contact submissions."
          />
        ) : (
          <>
            {/* Mobile Stacked Cards (< md) */}
            <ul className="divide-y divide-brand-border md:hidden">
              {enquiries.map((item) => (
                <li key={item._id} className="p-4 space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="font-semibold text-sm text-brand-black break-words">
                        {item.fullName}
                      </p>
                      <p className="text-xs text-brand-charcoal break-all">{item.email}</p>
                      <p className="text-xs text-brand-charcoal">{item.mobileNumber}</p>
                    </div>
                    <div className="flex shrink-0 flex-col items-end gap-1">
                      <Badge value={item.status} />
                      <Badge value={item.priority} />
                    </div>
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-brand-black break-words">{item.subject}</p>
                    <p className="mt-0.5 line-clamp-2 text-xs text-brand-charcoal">{item.message}</p>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-brand-charcoal">
                    <span>
                      {item.assignedTo ? item.assignedTo.name : 'Unassigned'} •{' '}
                      {formatDate(item.createdAt)}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => openDetail(item._id)}
                        className="inline-flex min-h-[36px] items-center gap-1 border border-brand-border bg-brand-white px-3 py-1.5 text-xs font-medium text-brand-black hover:border-brand-black"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        Manage
                      </button>
                      {isSuperAdmin && (
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(item)}
                          aria-label={`Delete enquiry from ${item.fullName}`}
                          className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center border border-brand-border bg-brand-white p-1.5 text-brand-charcoal hover:border-brand-black hover:text-brand-black"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            {/* Tablet & Desktop Data Table (md+) */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-brand-border bg-brand-light text-xs font-semibold uppercase tracking-wider text-brand-charcoal">
                  <tr>
                    <th className="px-4 py-3">Sender</th>
                    <th className="px-4 py-3">Subject</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Priority</th>
                    <th className="px-4 py-3">Assigned To</th>
                    <th className="px-4 py-3">Submitted</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-border">
                  {enquiries.map((item) => (
                    <tr key={item._id} className="hover:bg-brand-light/60 transition-colors">
                      <td className="px-4 py-3.5">
                        <p className="font-semibold text-brand-black">{item.fullName}</p>
                        <p className="text-xs text-brand-charcoal">{item.email}</p>
                        <p className="text-xs text-brand-charcoal">{item.mobileNumber}</p>
                      </td>
                      <td className="px-4 py-3.5 max-w-xs">
                        <p className="truncate font-medium text-brand-black">{item.subject}</p>
                        <p className="truncate text-xs text-brand-charcoal">{item.message}</p>
                      </td>
                      <td className="px-4 py-3.5">
                        <Badge value={item.status} />
                      </td>
                      <td className="px-4 py-3.5">
                        <Badge value={item.priority} />
                      </td>
                      <td className="px-4 py-3.5 text-xs text-brand-charcoal">
                        {item.assignedTo ? item.assignedTo.name : 'Unassigned'}
                      </td>
                      <td className="px-4 py-3.5 text-xs text-brand-charcoal whitespace-nowrap">
                        {formatDate(item.createdAt)}
                      </td>
                      <td className="px-4 py-3.5 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => openDetail(item._id)}
                            className="inline-flex items-center gap-1 border border-brand-border bg-brand-white px-2.5 py-1.5 text-xs font-medium text-brand-black hover:border-brand-black"
                          >
                            <Eye className="h-3.5 w-3.5" />
                            Manage
                          </button>
                          {isSuperAdmin && (
                            <button
                              type="button"
                              onClick={() => setDeleteTarget(item)}
                              aria-label={`Delete enquiry from ${item.fullName}`}
                              className="inline-flex items-center border border-brand-border bg-brand-white p-1.5 text-brand-charcoal hover:border-brand-black hover:text-brand-black"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
        <Pagination pagination={pagination} onPageChange={setPage} />
      </div>

      {/* Enquiry Detail & Management Drawer */}
      <Drawer
        isOpen={Boolean(selectedId)}
        title={detail?.fullName || 'Enquiry Details'}
        subtitle={detail ? `Submitted ${formatDateTime(detail.createdAt)}` : ''}
        onClose={() => {
          setSelectedId(null);
          setDetail(null);
        }}
      >
        {detailLoading || !detail ? (
          <LoadingState label="Loading enquiry details..." />
        ) : (
          <div className="space-y-6">
            <div className="border border-brand-border bg-brand-light p-4 space-y-2 text-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-semibold text-brand-black">{detail.subject}</span>
                <div className="flex gap-2">
                  <Badge value={detail.status} />
                  <Badge value={detail.priority} />
                </div>
              </div>
              <p className="text-xs text-brand-charcoal break-all">
                {detail.email} • {detail.mobileNumber} • Source: {detail.source}
              </p>
              <p className="pt-2 text-sm text-brand-black whitespace-pre-wrap leading-relaxed">
                {detail.message}
              </p>
            </div>

            <form onSubmit={handleUpdateEnquiry} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-brand-black">
                    Status
                  </label>
                  <select
                    value={editStatus}
                    onChange={(e) => setEditStatus(e.target.value)}
                    className="mt-1.5 w-full border border-brand-border bg-brand-white px-3 py-2 text-sm text-brand-black focus:border-brand-black focus:outline-none"
                  >
                    {ENQUIRY_STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s.replace(/_/g, ' ')}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-brand-black">
                    Priority
                  </label>
                  <select
                    value={editPriority}
                    onChange={(e) => setEditPriority(e.target.value)}
                    className="mt-1.5 w-full border border-brand-border bg-brand-white px-3 py-2 text-sm text-brand-black focus:border-brand-black focus:outline-none"
                  >
                    {ENQUIRY_PRIORITIES.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-brand-black">
                  Assigned Administrator
                </label>
                <select
                  value={editAssignedTo}
                  onChange={(e) => setEditAssignedTo(e.target.value)}
                  className="mt-1.5 w-full border border-brand-border bg-brand-white px-3 py-2 text-sm text-brand-black focus:border-brand-black focus:outline-none"
                >
                  <option value="">Unassigned</option>
                  {detail.assignedTo &&
                    !assignableAdmins.some((a) => (a.id || a._id) === detail.assignedTo._id) && (
                      <option value={detail.assignedTo._id}>
                        {detail.assignedTo.name} ({detail.assignedTo.email})
                      </option>
                    )}
                  {assignableAdmins.map((a) => (
                    <option key={a.id || a._id} value={a.id || a._id}>
                      {a.name} ({a.role})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-brand-black">
                  Add Internal Admin Note
                </label>
                <textarea
                  rows={3}
                  value={newNote}
                  onChange={(e) => setNewNote(e.target.value)}
                  placeholder="Optional internal note for follow-up history..."
                  className="mt-1.5 w-full border border-brand-border bg-brand-white px-3 py-2 text-sm text-brand-black focus:border-brand-black focus:outline-none"
                />
              </div>

              <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                {isSuperAdmin ? (
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(detail)}
                    className="min-h-[42px] w-full sm:w-auto border border-brand-border px-3 py-2 text-xs font-semibold uppercase tracking-wider text-brand-charcoal hover:border-brand-black hover:text-brand-black"
                  >
                    Delete Enquiry
                  </button>
                ) : (
                  <span className="hidden sm:inline" />
                )}
                <button
                  type="submit"
                  disabled={saving}
                  className="min-h-[42px] w-full sm:w-auto border border-brand-black bg-brand-black px-5 py-2 text-xs font-semibold uppercase tracking-wider text-brand-white hover:bg-brand-charcoal disabled:opacity-50"
                >
                  {saving ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </form>

            {/* Internal Note & Activity History */}
            <div className="border-t border-brand-border pt-5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-brand-black">
                Internal Notes History ({detail.adminNotes?.length || 0})
              </h3>
              {detail.adminNotes?.length ? (
                <ul className="mt-3 space-y-3">
                  {[...detail.adminNotes].reverse().map((entry) => (
                    <li key={entry._id} className="border border-brand-border bg-brand-light p-3">
                      <p className="text-sm text-brand-black whitespace-pre-wrap">{entry.note}</p>
                      <p className="mt-1.5 text-[11px] text-brand-charcoal">
                        By {entry.addedBy?.name || entry.addedBy?.email || 'Admin'} •{' '}
                        {formatDateTime(entry.createdAt)}
                      </p>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2 text-xs text-brand-charcoal">No internal notes recorded yet.</p>
              )}
            </div>
          </div>
        )}
      </Drawer>

      <ConfirmModal
        isOpen={Boolean(deleteTarget)}
        title="Delete Enquiry"
        message={`Are you sure you want to permanently delete the enquiry from ${deleteTarget?.fullName}? This action cannot be undone.`}
        confirmLabel="Delete Permanently"
        isProcessing={deleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
