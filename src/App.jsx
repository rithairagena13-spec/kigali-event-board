
import Header from "./components/Header";
import EventStats from "./components/EventStats";
import EventFilters from "./components/EventFilters";
import EventList from "./components/EventList";
import EventStates from "./components/EventStates";
import useEvents from "./hooks/useEvents";

export default function App() {
  const {
    search,
    setSearch,
    category,
    setCategory,
    sortBy,
    setSortBy,
    availableOnly,
    setAvailableOnly,
    savedOnly,
    setSavedOnly,
    savedIds,
    status,
    setStatus,
    visibleEvents,
    availableCount,
    toggleSaved,
    resetFilters,
    totalEvents,
  } = useEvents();

  const showStates =
    status === "loading" ||
    status === "error" ||
    visibleEvents.length === 0;

  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">
      <Header />

      <EventStats
        totalEvents={totalEvents}
        availableEvents={availableCount}
        savedEvents={savedIds.length}
      />

      <section className="mx-auto max-w-6xl px-6 py-8">
        <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 text-xs font-bold tracking-widest text-amber-700">
              EXPLORE
            </p>
            <h2 className="text-3xl font-bold">Upcoming Events</h2>
          </div>

          <span className="text-sm text-gray-500">
            {visibleEvents.length} events found
          </span>
        </div>

        <EventFilters
          search={search}
          setSearch={setSearch}
          category={category}
          setCategory={setCategory}
          sortBy={sortBy}
          setSortBy={setSortBy}
          availableOnly={availableOnly}
          setAvailableOnly={setAvailableOnly}
          savedOnly={savedOnly}
          setSavedOnly={setSavedOnly}
          resetFilters={resetFilters}
        />

        <div className="mb-8 flex flex-wrap gap-3 border-b border-gray-200 pb-6">
          <button
            onClick={() => setStatus("loading")}
            className="rounded-lg bg-gray-200 px-4 py-2 text-sm hover:bg-gray-300"
          >
            Demo Loading
          </button>

          <button
            onClick={() => setStatus("error")}
            className="rounded-lg bg-red-100 px-4 py-2 text-sm text-red-800 hover:bg-red-200"
          >
            Demo Error
          </button>

          <button
            onClick={() => setStatus("ready")}
            className="rounded-lg bg-green-800 px-4 py-2 text-sm text-white hover:bg-green-900"
          >
            Show Events
          </button>
        </div>

        {showStates ? (
          <EventStates
            status={status}
            onRetry={() => setStatus("ready")}
            onReset={resetFilters}
          />
        ) : (
          <EventList
            events={visibleEvents}
            savedIds={savedIds}
            onToggleSaved={toggleSaved}
          />
        )}
      </section>

      <footer className="mt-12 bg-green-950 px-6 py-6 text-center text-sm text-green-100">
        © 2026 Kigali Events Board. Discover what's happening in Kigali.
      </footer>
    </main>
  );
}
