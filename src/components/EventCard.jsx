
export default function EventCard({ event, saved, onToggleSaved }) {
  const formattedDate = new Date(event.date).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <article className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-teal-200 hover:shadow-xl">
      <div className="mb-5 flex items-center justify-between">
        <span className="rounded-full bg-teal-50 px-3 py-1.5 text-xs font-semibold text-teal-800">
          {event.category}
        </span>

        {event.featured && (
          <span className="rounded-full bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-700">
            ★ Featured
          </span>
        )}
      </div>

      <h3 className="mb-3 text-xl font-bold leading-snug text-slate-900 transition group-hover:text-teal-800">
        {event.title}
      </h3>

      <p className="mb-5 flex-grow text-sm leading-6 text-slate-500">
        {event.description}
      </p>

      <div className="space-y-3 border-t border-slate-100 pt-5 text-sm">
        <div className="flex items-start gap-3 text-slate-600">
          <span>📅</span>
          <span>{formattedDate}</span>
        </div>

        <div className="flex items-start gap-3 text-slate-600">
          <span>📍</span>
          <span>{event.location}</span>
        </div>

        <div className="flex items-center justify-between pt-2">
          <span className="font-bold text-slate-900">
            {event.price === 0
              ? "Free"
              : `${event.price.toLocaleString()} RWF`}
          </span>

          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold ${
              event.seats > 0
                ? "bg-emerald-50 text-emerald-700"
                : "bg-rose-50 text-rose-700"
            }`}
          >
            {event.seats > 0 ? `${event.seats} seats left` : "Fully booked"}
          </span>
        </div>
      </div>

      <button
        type="button"
        onClick={() => onToggleSaved(event.id)}
        className={`mt-6 w-full rounded-xl px-4 py-3 text-sm font-semibold transition ${
          saved
            ? "border border-teal-700 bg-teal-50 text-teal-800 hover:bg-teal-100"
            : "bg-slate-900 text-white hover:bg-teal-800"
        }`}
      >
        {saved ? "✓ Saved" : "＋ Save Event"}
      </button>
    </article>
  );
}
