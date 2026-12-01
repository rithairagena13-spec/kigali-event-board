
export default function EventStates({ status, onRetry, onReset }) {
  if (status === "loading") {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center shadow-sm">
        <div className="mx-auto mb-5 h-12 w-12 animate-spin rounded-full border-4 border-slate-200 border-t-teal-700" />
        <h3 className="text-xl font-bold text-slate-900">
          Finding events...
        </h3>
        <p className="mt-2 text-sm text-slate-500">
          Please wait while we prepare your events.
        </p>
      </div>
    );
  }

  if (status === "error") {
    return (
      <div className="rounded-2xl border border-rose-100 bg-white px-6 py-16 text-center shadow-sm">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-rose-50 text-2xl text-rose-600">
          !
        </div>
        <h3 className="text-xl font-bold text-slate-900">
          Something went wrong
        </h3>
        <p className="mt-2 text-sm text-slate-500">
          We couldn't load the events. Please try again.
        </p>
        <button
          type="button"
          onClick={onRetry}
          className="mt-6 rounded-xl bg-teal-800 px-6 py-3 text-sm font-semibold text-white transition hover:bg-teal-900"
        >
          Try again
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center shadow-sm">
      <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-teal-50 text-2xl">
        🔍
      </div>
      <h3 className="text-xl font-bold text-slate-900">
        No events found
      </h3>
      <p className="mt-2 text-sm text-slate-500">
        Try changing your search or filters to discover more events.
      </p>
      <button
        type="button"
        onClick={onReset}
        className="mt-6 rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-teal-800"
      >
        Clear filters
      </button>
    </div>
  );
}
