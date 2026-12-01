export default function EventCard({ event, saved, onToggleSaved }) {
  return (
    <article className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="mb-3 flex items-center justify-between">
        <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-800">
          {event.category}
        </span>

        {event.featured && (
          <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">
            Featured
          </span>
        )}
      </div>

      <h2 className="mb-2 text-xl font-bold text-gray-900">
        {event.title}
      </h2>

      <p className="mb-3 text-sm text-gray-600">
        {event.description}
      </p>

      <div className="space-y-2 text-sm text-gray-700">
        <p>📍 {event.location}</p>
        <p>
          📅{" "}
          {new Date(`${event.date}T00:00:00`).toLocaleDateString("en-GB", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </p>
        <p>Price: {event.price === 0 ? "Free" : `${event.price.toLocaleString()} RWF`}</p>
        <p className={event.seats > 0 ? "text-green-700" : "font-semibold text-red-600"}>
          {event.seats > 0
            ? `${event.seats} seats available`
            : "Fully booked"}
        </p>
      </div>

      <button
        onClick={() => onToggleSaved(event.id)}
        className={`mt-5 w-full rounded-lg px-4 py-2 font-semibold transition ${
          saved
            ? "bg-gray-200 text-gray-800 hover:bg-gray-300"
            : "bg-green-800 text-white hover:bg-green-900"
        }`}
      >
        {saved ? "Saved" : "Save Event"}
      </button>
    </article>
  );
}