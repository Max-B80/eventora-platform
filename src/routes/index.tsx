import { createFileRoute } from '@tanstack/react-router'
// update
import { mockEvents } from "../features/events/mockEvents";
import { EventCard } from "../features/events/EventCard";
// update
import { useState } from "react";
import type { EventCategory } from "../types/type";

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
  // update: live events state so booking can reduce availableSpots
  const [events, setEvents] = useState(mockEvents);

  // update: Event selection and booking
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);
  const [bookedEventIds, setBookedEventIds] = useState<string[]>([]);

  // update: filtered by category
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<"All" | EventCategory>("All");

  // update: find currently selected event and check if already booked
  const selectedEvent =
    events.find((event) => event.id === selectedEventId) ?? null;

  const isAlreadyBooked = selectedEvent
    ? bookedEventIds.includes(selectedEvent.id)
    : false;

  // update: sold-out and duplicate-booking checks
  function handleBookEvent(eventId: string) {
    const targetEvent = events.find((item) => item.id === eventId);
    if (!targetEvent) return;
    if (targetEvent.availableSpots <= 0) return;
    if (bookedEventIds.includes(eventId)) return;

    setEvents((prevEvents) =>
      prevEvents.map((item) =>
        item.id === eventId
          ? { ...item, availableSpots: item.availableSpots - 1 }
          : item
      )
    );

    setBookedEventIds((prevIds) => [...prevIds, eventId]);
  }

  // update: filter events by selected category and search query
  const filteredEvents = events.filter((event) => {
    const matchesCategory =
      selectedCategory === "All" || event.category === selectedCategory;

    const query = searchQuery.trim().toLowerCase();
    const matchesSearch =
      query === "" ||
      event.title.toLowerCase().includes(query) ||
      event.description.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });

  return (
    <section className="max-w-6xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Upcoming Events</h1>
        <p className="text-sm opacity-75">
          Explore conferences, workshops, seminars, and networking events on Eventora.
        </p>
      </div>

      {/* update: event details panel and booking button */}
      {selectedEvent && (
        <div className="card bg-base-200 border border-base-300 p-5 space-y-3">
          <div className="flex items-start justify-between gap-4">
            <div>
              <span className="badge badge-primary badge-sm mb-1">
                {selectedEvent.category}
              </span>
              <h2 className="text-2xl font-bold">{selectedEvent.title}</h2>
              <p className="text-xs opacity-75">
                {selectedEvent.location} •{" "}
                {new Date(selectedEvent.dateTime).toLocaleString()}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSelectedEventId(null)}
              className="btn btn-ghost btn-sm"
            >
              Close
            </button>
          </div>

          <p className="text-sm">{selectedEvent.description}</p>

          <div className="flex items-center justify-between pt-2">
            <span className="text-sm font-medium">
              {selectedEvent.availableSpots} spots left •{" "}
              {selectedEvent.price === 0 ? "Free" : `€${selectedEvent.price}`}
            </span>

            <button
              type="button"
              disabled={selectedEvent.availableSpots <= 0 || isAlreadyBooked}
              onClick={() => handleBookEvent(selectedEvent.id)}
              className="btn btn-primary btn-sm"
            >
              {isAlreadyBooked
                ? "Booked"
                : selectedEvent.availableSpots <= 0
                  ? "Sold Out"
                  : "Book Spot"}
            </button>
          </div>
        </div>
      )}

      {/* update: filtered by category */}
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search events by title or topic..."
          className="input input-bordered w-full sm:max-w-xs"
        />
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`btn btn-sm ${
                selectedCategory === category ? "btn-primary" : "btn-outline"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {filteredEvents.length === 0 ? (
        <p className="text-sm opacity-75 py-8 text-center">
          No events match your current search or category filter.
        </p>
      ) : (
        // update: pass onSelect to EventCard to open event details
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEvents.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              onSelect={(id) => setSelectedEventId(id)}
            />
          ))}
        </div>
      )}
    </section>
  );
}