
import EventCard from "./EventCard";

export default function EventList({ events, savedIds, onToggleSaved }) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {events.map((event) => (
        <EventCard
          key={event.id}
          event={event}
          saved={savedIds.includes(event.id)}
          onToggleSaved={onToggleSaved}
        />
      ))}
    </div>
  );
}
