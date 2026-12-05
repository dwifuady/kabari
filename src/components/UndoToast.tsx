import { RotateCcw, X } from 'lucide-react';
import type { UndoToastState } from '../store/useClinicStore';

interface UndoToastProps {
  toast: UndoToastState | null;
  onUndo: () => void;
  onDismiss: () => void;
}

export function UndoToast({ toast, onUndo, onDismiss }: UndoToastProps) {
  if (!toast) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="animate-slide-up fixed right-4 bottom-24 left-4 z-50 mx-auto flex max-w-md items-center justify-between gap-3 rounded-2xl bg-[#1D1D1F] px-4 py-3 text-white shadow-xl sm:bottom-5"
    >
      <span className="text-xs font-medium sm:text-[13px]">{toast.message}</span>
      <div className="flex shrink-0 items-center gap-2">
        {toast.previousState && (
          <button
            type="button"
            onClick={onUndo}
            className="inline-flex min-h-[34px] items-center gap-1 rounded-lg bg-white/15 px-2.5 py-1 text-xs font-semibold text-white transition hover:bg-white/25"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Urungkan</span>
          </button>
        )}
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Tutup notifikasi"
          className="rounded-lg p-1.5 text-white/60 transition hover:bg-white/10 hover:text-white"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
