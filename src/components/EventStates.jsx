
export default function EventStates({ status, onRetry, onReset }) {
  if (status === "loading") {
    return (
      <p className="rounded-xl bg-white py-16 text-center text-gray-600 shadow-sm">
        Loading events...
      </p>
    );
  }

  if (status === "error") {
    return (
      <div className="rounded-xl bg-white py-12 text-center shadow-sm">
        <p className="mb-4 text-gray-700">
          Could not load events.
        </p>

        <button
          onClick={onRetry}
          className="rounded-lg bg-green-800 px-5 py-2 text-white hover:bg-green-900"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-xl bg-white py-12 text-center shadow-sm">
      <p className="mb-4 text-gray-700">
        No events match your filters.
      </p>

      <button
        onClick={onReset}
        className="rounded-lg bg-green-800 px-5 py-2 text-white hover:bg-green-900"
      >
        Clear Filters
      </button>
    </div>
  );
}
