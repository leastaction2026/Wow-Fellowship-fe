export function LoadingState({ label = 'Loading...' }) {
  return (
    <div className="flex items-center justify-center gap-3 py-12 text-sm text-brand-charcoal">
      <span
        className="h-4 w-4 animate-spin rounded-full border-2 border-brand-border border-t-brand-black"
        aria-hidden="true"
      />
      <span>{label}</span>
    </div>
  );
}
