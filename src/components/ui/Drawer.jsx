import { X } from 'lucide-react';

export function Drawer({ isOpen, title, subtitle, onClose, children }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-brand-black/50" role="dialog" aria-modal="true">
      <div className="flex h-full w-full max-w-xl flex-col border-l border-brand-black bg-brand-white">
        <div className="flex items-start justify-between border-b border-brand-border px-4 py-4 sm:px-6">
          <div className="min-w-0 pr-4">
            <h2 className="truncate text-base sm:text-lg font-bold text-brand-black">{title}</h2>
            {subtitle && <p className="mt-0.5 text-xs text-brand-charcoal break-words">{subtitle}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close drawer"
            className="shrink-0 p-1.5 text-brand-charcoal hover:text-brand-black"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-4 py-4 sm:px-6 sm:py-5">{children}</div>
      </div>
    </div>
  );
}
