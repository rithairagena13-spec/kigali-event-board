
import { useState } from "react";
import events from "../data/events";

export default function useEvents() {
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

  const availableCount = events.filter(
    (event) => event.seats > 0
  ).length;

  return {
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
    totalEvents: events.length,
  };
}
