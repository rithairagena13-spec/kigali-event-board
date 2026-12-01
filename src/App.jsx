import { useState } from "react";
import events from "./data/events";
import EventCard from "./components/EventCard";
import "./App.css";

export default function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sortBy, setSortBy] = useState("date");
  const [availableOnly, setAvailableOnly] = useState(false);
  const [savedOnly, setSavedOnly] = useState(false);
  const [savedIds, setSavedIds] = useState([]);
  const [status, setStatus] = useState("ready");

  function toggleSaved(id) {
    setSavedIds((previousIds) =>
      previousIds.includes(id)
        ? previousIds.filter((savedId) => savedId !== id)
        : [...previousIds, id]
    );
  }

  function resetFilters() {
    setSearch("");
    setCategory("All");
    setSortBy("date");
    setAvailableOnly(false);
    setSavedOnly(false);
  }

  const normalizedSearch = search.trim().toLowerCase();

  const visibleEvents = [...events]
    .filter((event) => {
      const matchesSearch =
        event.title.toLowerCase().includes(normalizedSearch) ||
        event.category.toLowerCase().includes(normalizedSearch) ||
        event.location.toLowerCase().includes(normalizedSearch);

      const matchesCategory =
        category === "All" || event.category === category;

      const matchesAvailability =
        !availableOnly || event.seats > 0;

      const matchesSaved =
        !savedOnly || savedIds.includes(event.id);

      return (
        matchesSearch &&
        matchesCategory &&
        matchesAvailability &&
        matchesSaved
      );
    })
    .sort((a, b) => {
      if (sortBy === "price") {
        return a.price - b.price;
      }

      return new Date(a.date) - new Date(b.date);
    });

  const availableCount = events.filter((event) => event.seats > 0).length;

  return (
    <main className="app-container">
      <header className="hero">
        <p className="hero-label">DISCOVER · CONNECT · PARTICIPATE</p>
        <h1>Kigali Events Board</h1>
        <p>
          Discover events, connect with people, and find opportunities
          happening around Kigali.
        </p>
      </header>

      <section className="overview">
        <div>
          <span>Total Events</span>
          <strong>{events.length}</strong>
        </div>

        <div>
          <span>Available Events</span>
          <strong>{availableCount}</strong>
        </div>

        <div>
          <span>Saved Events</span>
          <strong>{savedIds.length}</strong>
        </div>
      </section>

      <section className="events-section">
        <div className="section-heading">
          <div>
            <p className="section-label">EXPLORE</p>
            <h2>Upcoming Events</h2>
          </div>

          <span className="result-count">
            {visibleEvents.length} events found
          </span>
        </div>

        <div className="filters">
          <input
            type="text"
            placeholder="Search events or locations..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            <option value="All">All Categories</option>
            <option value="Technology">Technology</option>
            <option value="Career">Career</option>
            <option value="Design">Design</option>
            <option value="Community">Community</option>
          </select>

          <select
            value={sortBy}
            onChange={(event) => setSortBy(event.target.value)}
          >
            <option value="date">Sort by Date</option>
            <option value="price">Sort by Price</option>
          </select>
        </div>

        <div className="filter-options">
          <label>
            <input
              type="checkbox"
              checked={availableOnly}
              onChange={(event) => setAvailableOnly(event.target.checked)}
            />
            Available events only
          </label>

          <label>
            <input
              type="checkbox"
              checked={savedOnly}
              onChange={(event) => setSavedOnly(event.target.checked)}
            />
            Saved events only
          </label>

          <button className="reset-button" onClick={resetFilters}>
            Reset Filters
          </button>
        </div>

        <div className="demo-controls">
          <button onClick={() => setStatus("loading")}>
            Demo Loading
          </button>

          <button onClick={() => setStatus("error")}>
            Demo Error
          </button>

          <button onClick={() => setStatus("ready")}>
            Show Events
          </button>
        </div>

        {status === "loading" ? (
          <p className="state-message">Loading events...</p>
        ) : status === "error" ? (
          <div className="state-message">
            <p>Could not load events.</p>
            <button onClick={() => setStatus("ready")}>Retry</button>
          </div>
        ) : visibleEvents.length === 0 ? (
          <div className="state-message">
            <p>No events match your filters.</p>
            <button onClick={resetFilters}>Clear Filters</button>
          </div>
        ) : (
          <div className="events-grid">
            {visibleEvents.map((event) => (
              <EventCard
                key={event.id}
                event={event}
                saved={savedIds.includes(event.id)}
                onToggleSaved={toggleSaved}
              />
            ))}
          </div>
        )}
      </section>

      <footer className="footer">
        <p>© 2026 Kigali Events Board. Discover what's happening in Kigali.</p>
      </footer>
    </main>
  );
}