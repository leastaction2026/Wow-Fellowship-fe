import { X } from 'lucide-react';

export function Modal({ isOpen, title, subtitle, onClose, maxWidth = 'max-w-lg', children }) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-brand-black/60 p-3 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div className={`w-full ${maxWidth} max-h-[90vh] flex flex-col overflow-hidden rounded-2xl border border-brand-border bg-brand-white shadow-[0_20px_50px_-12px_rgba(0,0,0,0.2)]`}>
        <div className="flex items-start justify-between border-b border-brand-border px-4 py-3.5 sm:px-6 sm:py-4">
          <div className="min-w-0 pr-3">
            <h2 id="modal-title" className="text-base sm:text-lg font-bold text-brand-black">
              {title}
            </h2>
            {subtitle && <p className="mt-1 text-xs text-brand-charcoal">{subtitle}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="shrink-0 rounded-lg border border-transparent p-1.5 text-brand-charcoal hover:border-brand-border hover:bg-brand-light hover:text-brand-black transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="overflow-y-auto px-4 py-4 sm:px-6">{children}</div>
      </div>
    </div>
  );
}
