const SOLID_BLACK_VALUES = new Set([
  'SUPER_ADMIN',
  'UPCOMING',
  'PUBLISHED',
  'ACTIVE',
  'RESOLVED',
  'HIGH',
]);

const CHARCOAL_VALUES = new Set([
  'IN_PROGRESS',
  'UNPUBLISHED_CHANGES',
  'CONTACTED',
  'MEDIUM',
  'PENDING',
]);

export function Badge({ value, label, className = '' }) {
  const key = String(value || '').toUpperCase();
  const display = label || String(value || '—').replace(/_/g, ' ');

  let style = 'border border-brand-border bg-brand-light text-brand-charcoal';
  if (SOLID_BLACK_VALUES.has(key)) {
    style = 'border border-brand-black bg-brand-black text-brand-white';
  } else if (CHARCOAL_VALUES.has(key)) {
    style = 'border border-brand-charcoal bg-brand-white text-brand-black';
  }

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider ${style} ${className}`}
    >
      {display}
    </span>
  );
}
