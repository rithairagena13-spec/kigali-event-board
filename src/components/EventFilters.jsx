
export default function EventFilters({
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
  resetFilters,
}) {
  return (
    <div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <input
          type="text"
          placeholder="Search events or locations..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          className="rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-green-700"
        />

        <select
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          className="rounded-lg border border-gray-300 bg-white px-4 py-3"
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
          className="rounded-lg border border-gray-300 bg-white px-4 py-3"
        >
          <option value="date">Sort by Date</option>
          <option value="price">Sort by Price</option>
        </select>
      </div>

      <div className="my-5 flex flex-wrap items-center gap-5">
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={availableOnly}
            onChange={(event) => setAvailableOnly(event.target.checked)}
            className="accent-green-800"
          />
          Available events only
        </label>

        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={savedOnly}
            onChange={(event) => setSavedOnly(event.target.checked)}
            className="accent-green-800"
          />
          Saved events only
        </label>

        <button
          onClick={resetFilters}
          className="text-sm font-semibold text-green-800 underline"
        >
          Reset Filters
        </button>
      </div>
    </div>
  );
}
