import { ChevronLeft, ChevronRight } from 'lucide-react';

export function Pagination({ pagination, onPageChange }) {
  if (!pagination || pagination.total === 0) return null;

  const { page, limit, total, totalPages, hasPrevPage, hasNextPage } = pagination;
  const start = (page - 1) * limit + 1;
  const end = Math.min(page * limit, total);

  return (
    <div className="flex flex-col gap-3 border-t border-brand-border bg-brand-white px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-xs text-brand-charcoal">
        Showing <span className="font-semibold text-brand-black">{start}</span>–
        <span className="font-semibold text-brand-black">{end}</span> of{' '}
        <span className="font-semibold text-brand-black">{total}</span>
      </p>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => onPageChange(page - 1)}
          disabled={!hasPrevPage}
          className="inline-flex items-center gap-1 rounded-lg border border-brand-border bg-brand-white px-3 py-1.5 text-xs font-medium text-brand-black hover:border-brand-black transition-colors disabled:opacity-40 disabled:hover:border-brand-border"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
          Prev
        </button>
        <span className="px-2 text-xs text-brand-charcoal">
          Page <span className="font-semibold text-brand-black">{page}</span> of {totalPages}
        </span>
        <button
          type="button"
          onClick={() => onPageChange(page + 1)}
          disabled={!hasNextPage}
          className="inline-flex items-center gap-1 rounded-lg border border-brand-border bg-brand-white px-3 py-1.5 text-xs font-medium text-brand-black hover:border-brand-black transition-colors disabled:opacity-40 disabled:hover:border-brand-border"
        >
          Next
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
