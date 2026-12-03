import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';

export function AlertBanner({ variant = 'info', message, onDismiss, className = '' }) {
  if (!message) return null;

  const isStrong = variant === 'error';
  const Icon = variant === 'success' ? CheckCircle2 : variant === 'error' ? AlertCircle : Info;

  return (
    <div
      role={variant === 'error' ? 'alert' : 'status'}
      className={`flex items-start justify-between gap-3 rounded-xl border px-4 py-3 text-sm ${
        isStrong
          ? 'border-brand-black bg-brand-black text-brand-white'
          : 'border-brand-border bg-brand-white text-brand-black shadow-[0_1px_2px_rgba(0,0,0,0.03)]'
      } ${className}`}
    >
      <div className="flex items-start gap-2.5">
        <Icon className="mt-0.5 h-4 w-4 shrink-0" />
        <span>{message}</span>
      </div>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss message"
          className="shrink-0 opacity-80 hover:opacity-100"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
