import { CheckCircle2, Info, X } from 'lucide-react';

export default function Toast({ toast, onDismiss }) {
  if (!toast) return null;

  const isError = toast.variant === 'error';

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 max-w-sm w-[calc(100vw-2.5rem)] rounded-lg border border-hairline bg-white px-4 py-3 text-ink shadow-md"
    >
      <div className="flex items-start gap-3">
        {isError ? (
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#B91C1C]" aria-hidden="true" />
        ) : (
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest-700" aria-hidden="true" />
        )}
        <p className="flex-1 text-sm font-medium leading-snug text-ink">{toast.message}</p>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Close notification"
          className="-m-1 inline-flex h-8 w-8 items-center justify-center rounded-md text-muted hover:text-ink"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
