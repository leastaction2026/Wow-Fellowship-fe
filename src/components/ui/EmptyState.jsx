export function EmptyState({ title = 'No records found', description, action }) {
  return (
    <div className="border border-brand-border bg-brand-white px-6 py-12 text-center">
      <p className="text-sm font-semibold text-brand-black">{title}</p>
      {description && <p className="mt-1.5 text-xs text-brand-charcoal">{description}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
