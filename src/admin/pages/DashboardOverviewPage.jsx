import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, CircleDot, Clock, Inbox, RefreshCw } from 'lucide-react';
import { AlertBanner } from '../../components/ui/AlertBanner';
import { Badge } from '../../components/ui/Badge';
import { EmptyState } from '../../components/ui/EmptyState';
import { LoadingState } from '../../components/ui/LoadingState';
import { useAuth } from '../../hooks/useAuth';
import { dashboardService } from '../../services/dashboard.service';
import { formatEnquiryStatus } from '../../utils/constants';
import { extractApiError, formatDateTime } from '../../utils/formatters';
import { EnquiryDetailModal } from '../components/EnquiryDetailModal';

export function DashboardOverviewPage() {
  const { isSuperAdmin } = useAuth();
  const [overview, setOverview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');
  const [selectedEnquiryId, setSelectedEnquiryId] = useState(null);

  const loadOverview = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await dashboardService.getOverview();
      setOverview(data);
    } catch (err) {
      setError(extractApiError(err, 'Failed to load dashboard overview.'));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadOverview();
  }, [loadOverview]);

  const stats = overview?.stats;
  const kpiCards = [
    {
      label: 'Total Enquiries',
      hint: 'All submissions',
      value: stats?.totalEnquiries ?? 0,
      to: '/admin/enquiries',
      icon: Inbox,
    },
    {
      label: 'New Enquiries',
      hint: 'Awaiting review',
      value: stats?.newEnquiries ?? 0,
      to: '/admin/enquiries?status=NEW',
      icon: CircleDot,
    },
    {
      label: 'In Progress',
      hint: 'Active follow-up',
      value: stats?.inProgressEnquiries ?? 0,
      to: '/admin/enquiries?status=IN_PROGRESS',
      icon: Clock,
    },
    {
      label: 'Resolved',
      hint: 'Completed',
      value: stats?.resolvedEnquiries ?? 0,
      to: '/admin/enquiries?status=RESOLVED',
      icon: CheckCircle2,
    },
  ];

  const statusRows = [
    { label: 'New', value: stats?.newEnquiries ?? 0, to: '/admin/enquiries?status=NEW' },
    {
      label: 'In Progress',
      value: stats?.inProgressEnquiries ?? 0,
      to: '/admin/enquiries?status=IN_PROGRESS',
    },
    {
      label: 'Resolved',
      value: stats?.resolvedEnquiries ?? 0,
      to: '/admin/enquiries?status=RESOLVED',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-brand-black sm:text-2xl">
            Overview
          </h1>
          <p className="mt-0.5 text-sm text-brand-charcoal">
            Live enquiry metrics and recent submissions from your website contact form.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={loadOverview}
            disabled={loading}
            className="inline-flex items-center gap-1.5 rounded-lg border border-brand-border bg-brand-white px-3.5 py-2 text-xs font-semibold uppercase tracking-wider text-brand-black shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:border-brand-black transition-colors disabled:opacity-50"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
          <Link
            to="/admin/enquiries"
            className="inline-flex items-center gap-2 rounded-lg border border-brand-black bg-brand-black px-4 py-2 text-xs font-semibold uppercase tracking-wider text-brand-white hover:bg-brand-charcoal transition-colors"
          >
            View All Enquiries
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {feedback && (
        <AlertBanner variant="success" message={feedback} onDismiss={() => setFeedback('')} />
      )}
      {error && <AlertBanner variant="error" message={error} onDismiss={() => setError('')} />}

      {loading && !overview ? (
        <LoadingState label="Loading live enquiry data..." />
      ) : (
        <>
          {/* Summary Cards */}
          <div className="grid grid-cols-2 gap-3.5 lg:grid-cols-4">
            {kpiCards.map((card) => {
              const Icon = card.icon;
              return (
                <Link
                  key={card.label}
                  to={card.to}
                  className="group rounded-xl border border-brand-border bg-brand-white p-4 shadow-[0_1px_3px_rgba(0,0,0,0.04)] transition-all hover:border-brand-charcoal/50 hover:shadow-[0_6px_18px_-6px_rgba(0,0,0,0.09)]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-charcoal">
                      {card.label}
                    </p>
                    <span className="rounded-lg bg-brand-light p-2 text-brand-black transition-colors group-hover:bg-brand-black group-hover:text-brand-white">
                      <Icon className="h-4 w-4" />
                    </span>
                  </div>
                  <p className="mt-2.5 text-2xl font-bold tracking-tight text-brand-black sm:text-3xl">
                    {card.value}
                  </p>
                  <p className="mt-1 text-[11px] text-brand-charcoal/80">{card.hint}</p>
                </Link>
              );
            })}
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            {/* Recently Received Enquiries (Latest 5) */}
            <section className="overflow-hidden rounded-xl border border-brand-border bg-brand-white shadow-[0_1px_3px_rgba(0,0,0,0.04)] lg:col-span-2">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-brand-border px-5 py-4">
                <h2 className="text-xs font-bold uppercase tracking-wider text-brand-black">
                  Recent Enquiries
                </h2>
                <Link
                  to="/admin/enquiries"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-brand-black hover:underline"
                >
                  View All
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              {overview?.recentEnquiries?.length ? (
                <ul className="divide-y divide-brand-border">
                  {overview.recentEnquiries.map((item) => (
                    <li key={item._id}>
                      <button
                        type="button"
                        onClick={() => setSelectedEnquiryId(item._id)}
                        className="flex w-full flex-col gap-2 px-5 py-3.5 text-left transition-colors hover:bg-brand-light/70 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div className="min-w-0 space-y-0.5">
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                            <span className="truncate text-sm font-semibold text-brand-black">
                              {item.fullName}
                            </span>
                            <span className="text-xs text-brand-charcoal break-all">
                              {item.email}
                            </span>
                          </div>
                          <p className="truncate text-xs text-brand-charcoal">{item.subject}</p>
                        </div>
                        <div className="flex shrink-0 items-center justify-between gap-3 sm:justify-end">
                          <span className="text-xs text-brand-charcoal whitespace-nowrap">
                            {formatDateTime(item.createdAt)}
                          </span>
                          <Badge value={item.status} label={formatEnquiryStatus(item.status)} />
                        </div>
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <EmptyState
                  title="No enquiries yet"
                  description="Messages submitted through the website contact form will appear here."
                />
              )}
            </section>

            {/* Enquiry Status & Quick Links */}
            <section className="self-start overflow-hidden rounded-xl border border-brand-border bg-brand-white shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
              <div className="border-b border-brand-border px-5 py-4">
                <h2 className="text-xs font-bold uppercase tracking-wider text-brand-black">
                  Enquiry Status &amp; Quick Links
                </h2>
              </div>
              <div className="divide-y divide-brand-border">
                <div className="space-y-2.5 px-5 py-4 text-sm">
                  {statusRows.map((row) => (
                    <Link
                      key={row.label}
                      to={row.to}
                      className="flex items-center justify-between rounded-lg px-2 py-1 text-brand-charcoal transition-colors hover:bg-brand-light hover:text-brand-black"
                    >
                      <span>{row.label}</span>
                      <span className="font-semibold text-brand-black">{row.value}</span>
                    </Link>
                  ))}
                </div>

                <div className="space-y-2 px-5 py-4">
                  <Link
                    to="/admin/enquiries"
                    className="flex items-center justify-between rounded-lg border border-brand-border px-3.5 py-2.5 text-xs font-semibold uppercase tracking-wider text-brand-black transition-colors hover:border-brand-black hover:bg-brand-light"
                  >
                    <span>Manage Enquiries</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  {isSuperAdmin && (
                    <Link
                      to="/admin/contact-info"
                      className="flex items-center justify-between rounded-lg border border-brand-border px-3.5 py-2.5 text-xs font-semibold uppercase tracking-wider text-brand-black transition-colors hover:border-brand-black hover:bg-brand-light"
                    >
                      <span>Contact Information</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  )}
                  <Link
                    to="/admin/settings"
                    className="flex items-center justify-between rounded-lg border border-brand-border px-3.5 py-2.5 text-xs font-semibold uppercase tracking-wider text-brand-black transition-colors hover:border-brand-black hover:bg-brand-light"
                  >
                    <span>Admin Settings</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </section>
          </div>
        </>
      )}

      <EnquiryDetailModal
        enquiryId={selectedEnquiryId}
        onClose={() => setSelectedEnquiryId(null)}
        onUpdated={(updated) => {
          setFeedback(`Updated enquiry from ${updated.fullName}.`);
          loadOverview();
        }}
        onDeleted={(deleted) => {
          setFeedback(`Deleted enquiry from ${deleted.fullName}.`);
          setSelectedEnquiryId(null);
          loadOverview();
        }}
      />
    </div>
  );
}
