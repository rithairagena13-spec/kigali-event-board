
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
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <Header />

      <EventStats
        totalEvents={totalEvents}
        availableEvents={availableCount}
        savedEvents={savedIds.length}
      />

      <section className="mx-auto max-w-6xl px-6 pb-16">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 text-xs font-bold tracking-[0.2em] text-teal-700">
              EXPLORE KIGALI
            </p>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
              Upcoming Events
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Find experiences worth being part of.
            </p>
          </div>

          <span className="w-fit rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600">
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

        <div className="mb-8 flex flex-wrap items-center gap-3 border-b border-slate-200 pb-6">
          <span className="mr-2 text-xs font-bold uppercase tracking-wider text-slate-500">
            Test UI states:
          </span>

          <button
            type="button"
            onClick={() => setStatus("loading")}
            className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 transition hover:border-teal-300 hover:text-teal-800"
          >
            Demo Loading
          </button>

          <button
            type="button"
            onClick={() => setStatus("error")}
            className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 transition hover:border-rose-300 hover:text-rose-700"
          >
            Demo Error
          </button>

          <button
            type="button"
            onClick={() => setStatus("ready")}
            className="rounded-lg bg-teal-800 px-4 py-2 text-sm font-semibold text-white transition hover:bg-teal-900"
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

      <footer className="border-t border-slate-800 bg-slate-950 px-6 py-8 text-center">
        <p className="text-sm font-medium text-slate-300">
          © 2026 Kigali Events Board
        </p>
        <p className="mt-2 text-xs text-slate-500">
          Discover what's happening in Kigali.
        </p>
      </footer>
    </main>
  );
}
