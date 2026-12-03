import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { RefreshCw } from 'lucide-react';
import { AlertBanner } from '../../components/ui/AlertBanner';
import { Badge } from '../../components/ui/Badge';
import { EmptyState } from '../../components/ui/EmptyState';
import { LoadingState } from '../../components/ui/LoadingState';
import { useAuth } from '../../hooks/useAuth';
import { dashboardService } from '../../services/dashboard.service';
import { extractApiError, formatDateTime } from '../../utils/formatters';

export function DashboardOverviewPage() {
  const { isSuperAdmin } = useAuth();
  const [overview, setOverview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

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
  const breakdown = stats?.enquiryStatusBreakdown;
  const kpiCards = [
    { label: 'Total Enquiries', value: stats?.totalEnquiries ?? 0, to: '/admin/enquiries' },
    { label: 'New Enquiries', value: stats?.newEnquiries ?? 0, to: '/admin/enquiries?status=NEW' },
    { label: 'In Progress', value: stats?.inProgressEnquiries ?? 0, to: '/admin/enquiries?status=IN_PROGRESS' },
    { label: 'Resolved', value: stats?.resolvedEnquiries ?? 0, to: '/admin/enquiries?status=RESOLVED' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-brand-black">Dashboard Overview</h1>
          <p className="mt-1 text-sm text-brand-charcoal">
            Live enquiry metrics and recent submissions directly from MongoDB.
          </p>
        </div>
        <button
          type="button"
          onClick={loadOverview}
          disabled={loading}
          className="inline-flex items-center gap-2 self-start border border-brand-border bg-brand-white px-4 py-2 text-xs font-semibold uppercase tracking-wider text-brand-black hover:border-brand-black disabled:opacity-50"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
          Refresh
        </button>
      </div>

      {error && <AlertBanner variant="error" message={error} onDismiss={() => setError('')} />}

      {loading && !overview ? (
        <LoadingState label="Loading live dashboard data..." />
      ) : (
        <>
          {/* Enquiry KPI Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {kpiCards.map((card) => (
              <Link
                key={card.label}
                to={card.to}
                className="border border-brand-border bg-brand-white p-5 transition-colors hover:border-brand-black"
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-brand-charcoal">
                  {card.label}
                </p>
                <p className="mt-3 text-3xl font-bold tracking-tight text-brand-black">
                  {card.value}
                </p>
              </Link>
            ))}
          </div>

          {/* Live Enquiries & Quick Management */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* Recent Enquiries */}
            <section className="border border-brand-border bg-brand-white lg:col-span-2">
              <div className="flex items-center justify-between border-b border-brand-border px-5 py-4">
                <h2 className="text-sm font-bold uppercase tracking-wider text-brand-black">
                  Recent Enquiries
                </h2>
                <Link to="/admin/enquiries" className="text-xs font-medium text-brand-charcoal hover:text-brand-black">
                  View All →
                </Link>
              </div>
              {overview?.recentEnquiries?.length ? (
                <ul className="divide-y divide-brand-border">
                  {overview.recentEnquiries.map((item) => (
                    <li key={item._id} className="px-5 py-3.5 hover:bg-brand-light transition-colors">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-brand-black">{item.fullName}</p>
                          <p className="truncate text-xs text-brand-charcoal">{item.subject}</p>
                        </div>
                        <Badge value={item.status} />
                      </div>
                      <p className="mt-1 text-[11px] text-brand-charcoal">
                        {item.email} • {formatDateTime(item.createdAt)}
                      </p>
                    </li>
                  ))}
                </ul>
              ) : (
                <EmptyState title="No enquiries yet" description="Submitted contact enquiries will appear here." />
              )}
            </section>

            {/* Enquiry Status Breakdown & Quick Links */}
            <section className="border border-brand-border bg-brand-white">
              <div className="border-b border-brand-border px-5 py-4">
                <h2 className="text-sm font-bold uppercase tracking-wider text-brand-black">
                  Enquiry Status &amp; Quick Links
                </h2>
              </div>
              <div className="divide-y divide-brand-border">
                <div className="space-y-3 p-5 text-sm">
                  {[
                    { label: 'New', value: breakdown?.NEW ?? 0 },
                    { label: 'Contacted', value: breakdown?.CONTACTED ?? 0 },
                    { label: 'In Progress', value: breakdown?.IN_PROGRESS ?? 0 },
                    { label: 'Resolved', value: breakdown?.RESOLVED ?? 0 },
                    { label: 'Closed', value: breakdown?.CLOSED ?? 0 },
                  ].map((row) => (
                    <div key={row.label} className="flex items-center justify-between">
                      <span className="text-brand-charcoal">{row.label}</span>
                      <span className="font-semibold text-brand-black">{row.value}</span>
                    </div>
                  ))}
                </div>
                <div className="space-y-2.5 p-5">
                  <Link
                    to="/admin/enquiries"
                    className="block border border-brand-border px-3.5 py-2.5 text-xs font-semibold uppercase tracking-wider text-brand-black transition-colors hover:border-brand-black hover:bg-brand-light"
                  >
                    Manage Enquiries →
                  </Link>
                  {isSuperAdmin && (
                    <Link
                      to="/admin/contact-info"
                      className="block border border-brand-border px-3.5 py-2.5 text-xs font-semibold uppercase tracking-wider text-brand-black transition-colors hover:border-brand-black hover:bg-brand-light"
                    >
                      Manage Contact Info →
                    </Link>
                  )}
                  <Link
                    to="/admin/settings"
                    className="block border border-brand-border px-3.5 py-2.5 text-xs font-semibold uppercase tracking-wider text-brand-black transition-colors hover:border-brand-black hover:bg-brand-light"
                  >
                    Admin Settings →
                  </Link>
                </div>
              </div>
            </section>
          </div>
        </>
      )}
    </div>
  );
}
