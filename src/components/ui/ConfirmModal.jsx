import { Modal } from './Modal';

export function ConfirmModal({
  isOpen,
  title = 'Confirm Action',
  message,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  isProcessing = false,
  onConfirm,
  onCancel,
}) {
  return (
    <Modal isOpen={isOpen} title={title} onClose={onCancel} maxWidth="max-w-md">
      <p className="text-sm text-brand-charcoal leading-relaxed break-words">{message}</p>
      <div className="mt-6 flex flex-col-reverse gap-2.5 sm:flex-row sm:items-center sm:justify-end sm:gap-3">
        <button
          type="button"
          onClick={onCancel}
          disabled={isProcessing}
          className="min-h-[42px] w-full sm:w-auto rounded-lg border border-brand-border bg-brand-white px-4 py-2 text-sm font-medium text-brand-charcoal hover:border-brand-black hover:text-brand-black transition-colors disabled:opacity-50"
        >
          {cancelLabel}
        </button>
        <button
          type="button"
          onClick={onConfirm}
          disabled={isProcessing}
          className="min-h-[42px] w-full sm:w-auto rounded-lg border border-brand-black bg-brand-black px-4 py-2 text-sm font-medium text-brand-white hover:bg-brand-charcoal transition-colors disabled:opacity-50"
        >
          {isProcessing ? 'Processing...' : confirmLabel}
        </button>
      </div>
    </Modal>
  );
}
