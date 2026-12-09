import { createFileRoute } from '@tanstack/react-router'
// update
import { EventCard } from "../features/events/EventCard";
// update
import { useEffect, useState } from "react";
// 👉 ADDED: Shared event and booking state from EventsContext
import { useEvents } from "../features/events/EventsContext";
import type { EventCategory, SortOption } from "../types/type"; // 👉 ADDED: SortOption type for sorting by date or price
import { CrowdBackdrop } from "../components/CrowdBackdrop";
// 👉 ADDED: WalkingPerson component for the seated character on the dark bar
import { WalkingPerson } from "../components/WalkingPerson";

export const Route = createFileRoute('/')({
  component: HomePage,
})

// update: filtered by category
const categories: Array<"All" | EventCategory> = [
  "All",
  "Konferenz",
  "Workshop",
  "Seminar",
  "Networking",
];

function HomePage() {
  // 👉 EDITED: Consume shared events, query states, bookings, saved state, and feedback from EventsContext
  const {
    events,
    bookedEventIds,
    savedEventIds,
    isLoading,
    isError,
    errorMessage,
    refetchEvents,
    feedback,
    clearFeedback,
    handleBookEvent,
    handleCancelBooking,
    handleToggleSavedEvent,
  } = useEvents();

  // update: Event selection and booking
  // 👉 EDITED: expandedEventId opens details right inside that event card's colored box
  const [expandedEventId, setExpandedEventId] = useState<string | null>(null);

  // update: filtered by category
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<"All" | EventCategory>("All");
  // 👉 ADDED: sort state ("date" or "price")
  const [sortBy, setSortBy] = useState<SortOption>("date");

  // 👉 ADDED: Scroll to #find-your-next-event or #events when navigating with a section hash
  useEffect(() => {
    const hash = window.location.hash;
    if (hash === "#find-your-next-event" || hash === "#events") {
      const targetId = hash.slice(1);
      window.requestAnimationFrame(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth" });
      });
    }
  }, []);

  // 👉 ADDED: toggle opening/closing details inside the clicked card's colored box
  function handleToggleExpand(eventId: string) {
    setExpandedEventId((prevId) => (prevId === eventId ? null : eventId));
  }

  // 👉 ADDED: submit handler for search block to smoothly scroll down to #events
  function handleSearchSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    document.getElementById("events")?.scrollIntoView({ behavior: "smooth" });
  }

  // update: filter events by selected category and search query
  // 👉 ADDED: sort filtered events by date or price
  const filteredEvents = events
    .filter((event) => {
      const matchesCategory =
        selectedCategory === "All" || event.category === selectedCategory;

      const query = searchQuery.trim().toLowerCase();
      const matchesSearch =
        query === "" ||
        event.title.toLowerCase().includes(query) ||
        event.description.toLowerCase().includes(query) ||
        event.location.toLowerCase().includes(query); // 👉 ADDED: also match event location

      return matchesCategory && matchesSearch;
    })
    .sort((a, b) => {
      if (sortBy === "price") {
        return a.price - b.price;
      }
      return new Date(a.dateTime).getTime() - new Date(b.dateTime).getTime();
    });

  return (
    <div className="min-h-screen w-full" style={{ backgroundColor: "#e4e2dd" }}>
      <header className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-4 py-20">
        <CrowdBackdrop count={24} />

        <div className="relative z-10 flex flex-col items-center text-center">
          {/* 👉 ADDED: Top intro line above EVENTORA */}
          <div className="flex flex-col items-center -translate-y-4 sm:-translate-y-6">
            {/* 👉 EDITED: Applied Qwitcher Grypen cursive font to Welcome to your */}
            <p
              className="mb-1 select-none text-black/85"
              style={{
                // 👉 EDITED: Switched to 'Qwitcher Grypen' at weight 400
                fontFamily: "'Qwitcher Grypen', cursive",
                fontWeight: 400,
                fontSize: "clamp(8.75rem, 5.8vw, 5rem)",
                lineHeight: 0.60,
              }}
            >
              Welcome to your
            </p>

            <h1
              className="select-none uppercase leading-none text-black"
              style={{
                fontFamily: "'Anton', sans-serif",
                fontSize: "clamp(4.5rem, 16vw, 14rem)",
                letterSpacing: "0.02em",
              }}
            >
              EVENTORA
            </h1>
          </div>

          {/* 👉 ADDED: Two-line closing statement beneath EVENTORA */}
          <p className="mt-14 max-w-xl select-none text-xs font-medium uppercase leading-relaxed tracking-[0.2em] text-black/85 sm:mt-60 sm:text-sm">
            STEP INTO THE CROWD AND MEET THE MOMENT
            <br />
            WHERE GOOD EXPERIENCES HAPPEN TOGETHER
          </p>
        </div>
      </header>

      {/* 👉 ADDED: Full-width edge-to-edge search & category dropdown block positioned above Upcoming Events */}
      {/* 👉 EDITED: Added -mx-6 and solid #141414 background so it fills from far left to far right across parent padding */}
      {/* 👉 ADDED: id="find-your-next-event" and scroll-mt-16 so navbar/dashboard links land cleanly here */}
      <section
        id="find-your-next-event"
        className="relative z-10 -mx-6 scroll-mt-16 bg-[#141414] py-12 text-white shadow-lg"
      >
        {/* 👉 ADDED: Seated character sitting on the top-right edge of the dark bar */}
        <WalkingPerson
          pose="seated"
          className="hidden md:block absolute -top-7 right-6 z-20"
        />

        {/* 👉 EDITED: Widened search container on large and wide screens while keeping mobile padding */}
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:max-w-6xl xl:max-w-7xl lg:px-8">
          <div className="mb-6 text-center">
            <h2 className="text-xl font-semibold uppercase tracking-[0.18em] sm:text-2xl lg:text-3xl">
              Find Your Next Event
            </h2>
            <p className="mt-2 text-sm text-white/75">
              Choose options from below and find what fits you
            </p>
          </div>

          <form onSubmit={handleSearchSubmit} className="space-y-3">
            {/* 👉 ADDED: Dropdown ("downfalling option") for choosing category */}
            <select
              aria-label="Event category"
              value={selectedCategory}
              onChange={(e) =>
                setSelectedCategory(e.target.value as "All" | EventCategory)
              }
              className="select select-bordered w-full border-white/20 bg-white/10 text-white"
            >
              {categories.map((category) => (
                <option
                  key={category}
                  value={category}
                  className="bg-neutral-900 text-white"
                >
                  {category === "All" ? "All Categories" : category}
                </option>
              ))}
            </select>

            {/* update: search input for filtering events */}
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search events by title, topic, or location..."
              className="input input-bordered w-full border-white/20 bg-white/10 text-white placeholder:text-white/50"
            />

            {/* 👉 ADDED: Sort selector (Date or Price) + SEARCH submit button */}
            <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
              <label className="flex items-center gap-2 text-xs uppercase tracking-wider text-white/80">
                <span>Sort by:</span>
                <select
                  aria-label="Sort events by"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="select select-bordered select-sm border-white/20 bg-white/10 text-white"
                >
                  <option value="date" className="bg-neutral-900 text-white">
                    Date
                  </option>
                  <option value="price" className="bg-neutral-900 text-white">
                    Price
                  </option>
                </select>
              </label>

              <button
                type="submit"
                className="btn w-full border-none bg-[#8fa8b8] font-semibold uppercase tracking-[0.16em] text-black hover:bg-[#7f9aa9] sm:w-auto sm:min-w-44"
              >
                Search
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* 👉 EDITED: Scaled events container width and horizontal padding across phone, tablet, desktop, and 2xl screens */}
      <section id="events" className="relative z-10 mx-auto max-w-6xl space-y-6 bg-transparent px-4 py-12 sm:px-6 lg:max-w-7xl lg:px-8 2xl:max-w-[1440px]">
        <div>
          <h2 className="text-3xl font-bold lg:text-4xl">Upcoming Events</h2>
          <p className="text-sm opacity-75">
            Explore conferences, workshops, seminars, and networking events on Eventora.
          </p>
        </div>

        {/* 👉 ADDED: Dismissible success/error banner for booking, duplicate, sold-out, and cancellation actions */}
        {feedback && (
          <div
            role="alert"
            className={`alert flex items-center justify-between gap-4 shadow-sm ${
              feedback.type === "success" ? "alert-success" : "alert-error"
            }`}
          >
            <span className="text-sm font-medium">{feedback.message}</span>
            <button
              type="button"
              onClick={clearFeedback}
              className="btn btn-ghost btn-xs"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* 👉 ADDED: Loading state while TanStack Query fetches events */}
        {isLoading ? (
          <div className="rounded-2xl border border-black/15 bg-white/75 p-10 text-center">
            <span className="loading loading-spinner loading-md text-black" />
            <p className="mt-3 text-sm font-medium text-black/80">
              Loading events from API...
            </p>
          </div>
        ) : isError ? (
          /* 👉 ADDED: Error state with retry button if the API request fails */
          <div
            role="alert"
            className="rounded-2xl border border-red-900/20 bg-red-950 p-8 text-center text-white"
          >
            <p className="text-base font-semibold">Could not load events</p>
            <p className="mt-1 text-sm text-white/80">
              {errorMessage ?? "An unexpected error occurred while fetching events."}
            </p>
            <button
              type="button"
              onClick={refetchEvents}
              className="btn btn-sm mt-4 border-none bg-[#8fa8b8] font-semibold text-black hover:bg-[#7f9aa9]"
            >
              Retry
            </button>
          </div>
        ) : filteredEvents.length === 0 ? (
          <p className="text-sm opacity-75 py-8 text-center">
            No events match your current search or category filter.
          </p>
        ) : (
          // 👉 EDITED: Single-column horizontal stack (one event per row instead of multi-column grid)
          // update: pass inline expansion, booking, and saved props to EventCard
          <div className="flex flex-col gap-6 lg:gap-8">
            {filteredEvents.map((event) => (
              <EventCard
                key={event.id}
                event={event}
                isExpanded={expandedEventId === event.id}
                isBooked={bookedEventIds.includes(event.id)}
                isSaved={savedEventIds.includes(event.id)}
                onToggleExpand={handleToggleExpand}
                onBook={handleBookEvent}
                onCancelBooking={handleCancelBooking}
                onToggleSave={handleToggleSavedEvent}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}