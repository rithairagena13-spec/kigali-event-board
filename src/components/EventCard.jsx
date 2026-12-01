export default function EventCard({ event, saved, onToggleSaved }) {
  return (
    <article className="event-card">
      <div className="event-card-top">
        <span className="event-category">{event.category}</span>

        {event.featured && (
          <span className="featured-badge">Featured</span>
        )}
      </div>

      <h2>{event.title}</h2>

      <p className="event-description">{event.description}</p>

      <div className="event-details">
        <p>
          <span>Location:</span> {event.location}
        </p>

        <p>
          <span>Date:</span>{" "}
          {new Date(`${event.date}T00:00:00`).toLocaleDateString("en-GB", {
            day: "numeric",
            month: "long",
            year: "numeric"
          })}
        </p>

        <p>
          <span>Price:</span>{" "}
          {event.price === 0 ? "Free" : `${event.price.toLocaleString()} RWF`}
        </p>

        <p>
          <span>Availability:</span>{" "}
          {event.seats > 0
            ? `${event.seats} seats available`
            : "Fully booked"}
        </p>
      </div>

      <button
        className={`save-button ${saved ? "saved" : ""}`}
        onClick={() => onToggleSaved(event.id)}
      >
        {saved ? "Saved" : "Save Event"}
      </button>
    </article>
  );
}