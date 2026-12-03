import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';
import { usePortal } from '../context/PortalContext';

export function ToastContainer() {
  const { toasts, dismissToast } = usePortal();

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed bottom-4 right-4 z-50 flex w-full max-w-sm flex-col gap-2.5 px-4 sm:px-0"
    >
      {toasts.map((toast) => {
        const Icon =
          toast.type === 'error' ? AlertCircle : toast.type === 'info' ? Info : CheckCircle2;
        const iconColor =
          toast.type === 'error'
            ? 'text-red-600'
            : toast.type === 'info'
              ? 'text-emerald-700'
              : 'text-emerald-600';

        return (
          <div
            key={toast.id}
            role="status"
            className="flex items-start gap-3 rounded-xl border border-stone-200 bg-white p-4 shadow-lg"
          >
            <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${iconColor}`} />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-zinc-900">{toast.title}</p>
              {toast.message && <p className="mt-0.5 text-xs text-zinc-600">{toast.message}</p>}
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              className="rounded-md p-1 text-zinc-400 transition-colors hover:bg-stone-100 hover:text-zinc-700"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
