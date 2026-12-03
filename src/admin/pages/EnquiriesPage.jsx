import { useCallback, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  CheckCircle2,
  CircleDot,
  Clock,
  Eye,
  Inbox,
  RefreshCw,
  Search,
  Trash2,
} from 'lucide-react';
import { AlertBanner } from '../../components/ui/AlertBanner';
import { Badge } from '../../components/ui/Badge';
import { ConfirmModal } from '../../components/ui/ConfirmModal';
import { EmptyState } from '../../components/ui/EmptyState';
import { LoadingState } from '../../components/ui/LoadingState';
import { Pagination } from '../../components/ui/Pagination';
import { useAuth } from '../../hooks/useAuth';
import { useDebounce } from '../../hooks/useDebounce';
import { enquiryService } from '../../services/enquiry.service';
import { ENQUIRY_STATUSES, formatEnquiryStatus } from '../../utils/constants';
import { extractApiError, formatDate } from '../../utils/formatters';
import { EnquiryDetailModal } from '../components/EnquiryDetailModal';

export function EnquiriesPage() {
  const { isSuperAdmin } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();

  const [enquiries, setEnquiries] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');

  // Filters
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 350);
  const [statusFilter, setStatusFilter] = useState(() => searchParams.get('status') || '');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [page, setPage] = useState(1);

  // Centered details modal state
  const [selectedId, setSelectedId] = useState(null);

  // Row-level delete confirmation
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const hasActiveFilters = Boolean(search.trim() || statusFilter || dateFrom || dateTo);

  const fetchEnquiries = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await enquiryService.list({
        page,
        limit: 10,
        search: debouncedSearch.trim(),
        status: statusFilter,
        dateFrom,
        dateTo,
      });
      setEnquiries(res.items);
      setPagination(res.pagination);
      if (res.summary) {
        setSummary(res.summary);
      }
    } catch (err) {
      setError(extractApiError(err, 'Failed to load enquiries.'));
    } finally {
      setLoading(false);
    }
  }, [page, debouncedSearch, statusFilter, dateFrom, dateTo]);

  useEffect(() => {
    fetchEnquiries();
  }, [fetchEnquiries]);

  // Support deep-linking via ?id=...
  useEffect(() => {
    const queryId = searchParams.get('id');
    if (queryId) {
      setSelectedId(queryId);
      const next = new URLSearchParams(searchParams);
      next.delete('id');
      setSearchParams(next, { replace: true });
    }
  }, [searchParams, setSearchParams]);

  async function handleConfirmDelete() {
    if (!deleteTarget) return;
    setDeleting(true);
    setError('');
    try {
      await enquiryService.remove(deleteTarget._id);
      setFeedback(`Deleted enquiry from ${deleteTarget.fullName}.`);
      if (selectedId === deleteTarget._id) {
        setSelectedId(null);
      }
      setDeleteTarget(null);
      fetchEnquiries();
    } catch (err) {
      setError(extractApiError(err, 'Failed to delete enquiry.'));
      setDeleteTarget(null);
    } finally {
      setDeleting(false);
    }
  }

  function resetFilters() {
    setSearch('');
    setStatusFilter('');
    setDateFrom('');
    setDateTo('');
    setPage(1);
    if (searchParams.has('status')) {
      const next = new URLSearchParams(searchParams);
      next.delete('status');
      setSearchParams(next, { replace: true });
    }
  }

  function applyStatusCardFilter(nextStatus) {
    setStatusFilter((prev) => (prev === nextStatus ? '' : nextStatus));
    setPage(1);
  }

  const summaryCards = [
    {
      label: 'Total Enquiries',
      value: summary ? summary.totalEnquiries : '—',
      statusValue: '',
      icon: Inbox,
    },
    {
      label: 'New Enquiries',
      value: summary ? summary.newEnquiries : '—',
      statusValue: 'NEW',
      icon: CircleDot,
    },
    {
      label: 'In Progress',
      value: summary ? summary.inProgressEnquiries : '—',
      statusValue: 'IN_PROGRESS',
      icon: Clock,
    },
    {
      label: 'Resolved',
      value: summary ? summary.resolvedEnquiries : '—',
      statusValue: 'RESOLVED',
      icon: CheckCircle2,
    },
  ];

  return (
    <div className="space-y-5">
      {/* Compact Page Header */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-brand-black sm:text-2xl">
            Enquiry Management
          </h1>
          <p className="mt-0.5 text-sm text-brand-charcoal">
            View and manage messages submitted through your website.
          </p>
        </div>
        <button
          type="button"
          onClick={fetchEnquiries}
          disabled={loading}
          className="inline-flex items-center gap-1.5 self-start rounded-lg border border-brand-border bg-brand-white px-3.5 py-2 text-xs font-semibold uppercase tracking-wider text-brand-black shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:border-brand-black transition-colors disabled:opacity-50"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
          Refresh
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 gap-3.5 lg:grid-cols-4">
        {summaryCards.map((card) => {
          const Icon = card.icon;
          const isSelected =
            card.statusValue === ''
              ? statusFilter === ''
              : statusFilter === card.statusValue;
          return (
            <button
              key={card.label}
              type="button"
              onClick={() => applyStatusCardFilter(card.statusValue)}
              className={`group rounded-xl border p-4 text-left shadow-[0_1px_3px_rgba(0,0,0,0.04)] transition-all ${
                isSelected
                  ? 'border-brand-black bg-brand-white ring-1 ring-brand-black'
                  : 'border-brand-border bg-brand-white hover:border-brand-charcoal/50 hover:shadow-[0_6px_18px_-6px_rgba(0,0,0,0.09)]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-charcoal">
                  {card.label}
                </p>
                <span
                  className={`rounded-lg p-1.5 transition-colors ${
                    isSelected
                      ? 'bg-brand-black text-brand-white'
                      : 'bg-brand-light text-brand-black group-hover:bg-brand-black group-hover:text-brand-white'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                </span>
              </div>
              <p className="mt-2 text-2xl font-bold tracking-tight text-brand-black">
                {card.value}
              </p>
            </button>
          );
        })}
      </div>

      {feedback && (
        <AlertBanner variant="success" message={feedback} onDismiss={() => setFeedback('')} />
      )}
      {error && <AlertBanner variant="error" message={error} onDismiss={() => setError('')} />}

      {/* Compact Search & Filter Toolbar */}
      <div className="rounded-xl border border-brand-border bg-brand-white p-3 shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
        <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center">
          <div className="relative flex-1 min-w-0">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-charcoal" />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search name, email, or mobile..."
              aria-label="Search enquiries by sender name, email, or mobile number"
              className="w-full rounded-lg border border-brand-border bg-brand-white py-2 pl-9 pr-3 text-sm text-brand-black placeholder:text-brand-charcoal/70 focus:border-brand-black focus:outline-none transition-colors"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setPage(1);
            }}
            aria-label="Filter by enquiry status"
            className="w-full rounded-lg border border-brand-border bg-brand-white px-3 py-2 text-sm text-brand-black focus:border-brand-black focus:outline-none transition-colors lg:w-40"
          >
            <option value="">All Statuses</option>
            {ENQUIRY_STATUSES.map((s) => (
              <option key={s} value={s}>
                {formatEnquiryStatus(s)}
              </option>
            ))}
          </select>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:flex lg:items-center">
            <div className="flex min-w-0 items-center overflow-hidden rounded-lg border border-brand-border bg-brand-white focus-within:border-brand-black transition-colors">
              <span className="shrink-0 border-r border-brand-border bg-brand-light px-2.5 py-2 text-[11px] font-semibold uppercase tracking-wider text-brand-charcoal">
                From
              </span>
              <input
                type="date"
                value={dateFrom}
                onChange={(e) => {
                  setDateFrom(e.target.value);
                  setPage(1);
                }}
                aria-label="Start date"
                className="min-w-0 flex-1 bg-transparent px-2.5 py-1.5 text-sm text-brand-black focus:outline-none"
              />
            </div>

            <div className="flex min-w-0 items-center overflow-hidden rounded-lg border border-brand-border bg-brand-white focus-within:border-brand-black transition-colors">
              <span className="shrink-0 border-r border-brand-border bg-brand-light px-2.5 py-2 text-[11px] font-semibold uppercase tracking-wider text-brand-charcoal">
                To
              </span>
              <input
                type="date"
                value={dateTo}
                onChange={(e) => {
                  setDateTo(e.target.value);
                  setPage(1);
                }}
                aria-label="End date"
                className="min-w-0 flex-1 bg-transparent px-2.5 py-1.5 text-sm text-brand-black focus:outline-none"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={resetFilters}
            disabled={!hasActiveFilters}
            className="shrink-0 rounded-lg border border-brand-border bg-brand-white px-3.5 py-2 text-xs font-semibold uppercase tracking-wider text-brand-black hover:border-brand-black transition-colors disabled:opacity-40 disabled:hover:border-brand-border"
          >
            Clear Filters
          </button>
        </div>
      </div>

      {/* Enquiries Table (Desktop/Tablet) & Individual App Cards (Mobile) */}
      <div className="md:overflow-hidden md:rounded-xl md:border md:border-brand-border md:bg-brand-white md:shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
        {loading ? (
          <div className="overflow-hidden rounded-xl border border-brand-border bg-brand-white shadow-[0_1px_3px_rgba(0,0,0,0.04)] md:rounded-none md:border-0 md:shadow-none">
            <LoadingState label="Loading enquiries..." />
          </div>
        ) : error && enquiries.length === 0 ? (
          <div className="overflow-hidden rounded-xl border border-brand-border bg-brand-white shadow-[0_1px_3px_rgba(0,0,0,0.04)] md:rounded-none md:border-0 md:shadow-none">
            <EmptyState
              title="Unable to load enquiries"
              description="Please verify your connection and try again."
              action={
                <button
                  type="button"
                  onClick={fetchEnquiries}
                  className="rounded-lg border border-brand-black bg-brand-black px-4 py-2 text-xs font-semibold uppercase tracking-wider text-brand-white hover:bg-brand-charcoal transition-colors"
                >
                  Retry
                </button>
              }
            />
          </div>
        ) : enquiries.length === 0 ? (
          <div className="overflow-hidden rounded-xl border border-brand-border bg-brand-white shadow-[0_1px_3px_rgba(0,0,0,0.04)] md:rounded-none md:border-0 md:shadow-none">
            <EmptyState
              title={hasActiveFilters ? 'No matching enquiries' : 'No enquiries yet'}
              description={
                hasActiveFilters
                  ? 'No enquiries match your current search or filter criteria.'
                  : 'Messages submitted through the public website contact form will appear here.'
              }
              action={
                hasActiveFilters ? (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="rounded-lg border border-brand-border bg-brand-white px-4 py-2 text-xs font-semibold uppercase tracking-wider text-brand-black hover:border-brand-black transition-colors"
                  >
                    Clear Filters
                  </button>
                ) : null
              }
            />
          </div>
        ) : (
          <>
            {/* Mobile Application Cards (< md) */}
            <ul className="space-y-3 md:hidden">
              {enquiries.map((item) => (
                <li
                  key={item._id}
                  className="rounded-xl border border-brand-border bg-brand-white p-4 shadow-[0_1px_3px_rgba(0,0,0,0.04)] transition-colors hover:border-brand-charcoal/50"
                >
                  <div className="flex items-start justify-between gap-2.5">
                    <div className="min-w-0 flex-1 space-y-0.5">
                      <p className="truncate font-semibold text-sm text-brand-black">
                        {item.fullName}
                      </p>
                      <p className="truncate text-xs text-brand-charcoal">{item.email}</p>
                      <p className="truncate text-xs text-brand-charcoal">{item.mobileNumber}</p>
                    </div>
                    <div className="shrink-0">
                      <Badge value={item.status} label={formatEnquiryStatus(item.status)} />
                    </div>
                  </div>

                  <div className="mt-3 rounded-lg border border-brand-border/60 bg-brand-light/45 px-3 py-2.5 min-w-0">
                    <p className="text-[13px] font-semibold text-brand-black break-words">
                      {item.subject}
                    </p>
                    <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-brand-charcoal">
                      {item.message}
                    </p>
                  </div>

                  <div className="mt-3 flex items-center justify-between gap-2 border-t border-brand-border/70 pt-3 text-xs text-brand-charcoal">
                    <span className="font-medium whitespace-nowrap">
                      {formatDate(item.createdAt)}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setSelectedId(item._id)}
                        className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-brand-border bg-brand-white px-3 py-1.5 text-xs font-medium text-brand-black hover:border-brand-black transition-colors"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        Manage
                      </button>
                      {isSuperAdmin && (
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(item)}
                          aria-label={`Delete enquiry from ${item.fullName}`}
                          className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-lg border border-brand-border bg-brand-white p-1.5 text-brand-charcoal hover:border-brand-black hover:text-brand-black transition-colors"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            {/* Tablet & Desktop Table (md+) */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full table-fixed text-left text-sm">
                <thead className="border-b border-brand-border bg-brand-light/80 text-[11px] font-semibold uppercase tracking-wider text-brand-charcoal">
                  <tr>
                    <th className="w-[27%] px-5 py-3">Sender</th>
                    <th className="w-[33%] px-5 py-3">Subject</th>
                    <th className="w-[14%] px-4 py-3">Status</th>
                    <th className="w-[12%] px-4 py-3">Submitted</th>
                    <th className="w-[14%] px-5 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-border">
                  {enquiries.map((item) => (
                    <tr
                      key={item._id}
                      className="hover:bg-brand-light/60 transition-colors"
                    >
                      <td className="px-5 py-3.5 align-top">
                        <p className="truncate font-semibold text-brand-black">{item.fullName}</p>
                        <p className="truncate text-xs text-brand-charcoal">{item.email}</p>
                        <p className="truncate text-xs text-brand-charcoal">{item.mobileNumber}</p>
                      </td>
                      <td className="px-5 py-3.5 align-top">
                        <p className="truncate font-medium text-brand-black">{item.subject}</p>
                        <p className="mt-0.5 truncate text-xs text-brand-charcoal">{item.message}</p>
                      </td>
                      <td className="px-4 py-3.5 align-top">
                        <Badge value={item.status} label={formatEnquiryStatus(item.status)} />
                      </td>
                      <td className="px-4 py-3.5 align-top text-xs text-brand-charcoal whitespace-nowrap">
                        {formatDate(item.createdAt)}
                      </td>
                      <td className="px-5 py-3.5 align-top text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => setSelectedId(item._id)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-brand-border bg-brand-white px-2.5 py-1.5 text-xs font-medium text-brand-black hover:border-brand-black transition-colors"
                          >
                            <Eye className="h-3.5 w-3.5" />
                            Manage
                          </button>
                          {isSuperAdmin && (
                            <button
                              type="button"
                              onClick={() => setDeleteTarget(item)}
                              aria-label={`Delete enquiry from ${item.fullName}`}
                              className="inline-flex items-center rounded-lg border border-brand-border bg-brand-white p-1.5 text-brand-charcoal hover:border-brand-black hover:text-brand-black transition-colors"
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
        {pagination && pagination.total > 0 && (
          <div className="mt-3 overflow-hidden rounded-xl border border-brand-border shadow-[0_1px_3px_rgba(0,0,0,0.04)] md:mt-0 md:rounded-none md:border-0 md:shadow-none [&>div]:border-t-0 md:[&>div]:border-t">
            <Pagination pagination={pagination} onPageChange={setPage} />
          </div>
        )}
      </div>

      {/* Centered Enquiry Details Modal */}
      <EnquiryDetailModal
        enquiryId={selectedId}
        onClose={() => setSelectedId(null)}
        onUpdated={(updated) => {
          setFeedback(`Updated enquiry from ${updated.fullName}.`);
          fetchEnquiries();
        }}
        onDeleted={(deleted) => {
          setFeedback(`Deleted enquiry from ${deleted.fullName}.`);
          setSelectedId(null);
          fetchEnquiries();
        }}
      />

      <ConfirmModal
        isOpen={Boolean(deleteTarget)}
        title="Delete Enquiry"
        message={`Are you sure you want to permanently delete the enquiry from ${deleteTarget?.fullName}? This action cannot be undone.`}
        confirmLabel="Delete Enquiry"
        isProcessing={deleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
