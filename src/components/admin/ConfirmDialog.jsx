import { AlertTriangle, X } from 'lucide-react';

export default function ConfirmDialog({
  isOpen,
  title = 'Confirm Delete',
  message = 'Are you sure you want to remove this item? This action cannot be undone.',
  confirmLabel = 'Delete',
  onConfirm,
  onCancel,
  busy = false,
}) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#1B060D]/75 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-dialog-title"
      onClick={onCancel}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-2xl bg-[#FBF6EF] border border-[#D6A64B]/55 shadow-2xl overflow-hidden"
      >
        <div className="bg-[#4A0018] px-5 py-4 flex items-center justify-between text-[#F5E6C8]">
          <div className="flex items-center gap-2.5">
            <AlertTriangle className="w-5 h-5 text-[#D6A64B]" />
            <h2 id="confirm-dialog-title" className="font-editorial text-xl font-semibold">
              {title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onCancel}
            aria-label="Close confirmation dialog"
            className="w-8 h-8 rounded-full hover:bg-[#680021] flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-5">
          <p className="text-sm text-[#24151B]/85 leading-relaxed">{message}</p>
          <div className="flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onCancel}
              disabled={busy}
              className="rounded-full border border-[#D6A64B]/50 bg-white px-5 py-2 text-xs font-semibold uppercase tracking-wider text-[#4A0018] hover:bg-[#F5E6C8]/40 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={onConfirm}
              disabled={busy}
              className="rounded-full bg-red-700 px-5 py-2 text-xs font-semibold uppercase tracking-wider text-white hover:bg-red-800 disabled:opacity-60 cursor-pointer"
            >
              {busy ? 'Deleting...' : confirmLabel}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
