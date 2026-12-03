import { useEffect } from 'react';
import { X } from 'lucide-react';

export function Drawer({ isOpen, title, subtitle, onClose, children }) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-end bg-brand-black/50 sm:items-stretch"
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex h-[92vh] w-full flex-col border-t border-brand-black bg-brand-white sm:h-full sm:max-w-lg sm:border-t-0 sm:border-l">
        <div className="flex items-start justify-between gap-3 border-b border-brand-border px-4 py-3.5 sm:px-5">
          <div className="min-w-0">
            <h2 className="text-base font-bold leading-snug text-brand-black break-words">{title}</h2>
            {subtitle && (
              <p className="mt-0.5 text-xs text-brand-charcoal break-words">{subtitle}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close drawer"
            className="shrink-0 border border-brand-border p-1.5 text-brand-charcoal hover:border-brand-black hover:text-brand-black transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-4 py-4 sm:px-5">{children}</div>
      </div>
    </div>
  );
}
