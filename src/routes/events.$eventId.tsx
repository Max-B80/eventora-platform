import { createFileRoute, Link } from "@tanstack/react-router";
// 👉 ADDED: Shared event and booking state from EventsContext
import { useEvents } from "../features/events/EventsContext";

export const Route = createFileRoute("/events/$eventId")({
  component: EventDetailPage,
});

function EventDetailPage() {
  const { eventId } = Route.useParams();
  const {
    events,
    bookedEventIds,
    savedEventIds,
    feedback,
    clearFeedback,
    handleBookEvent,
    handleCancelBooking,
    handleToggleSavedEvent,
  } = useEvents();

  const event = events.find((item) => item.id === eventId);

  if (!event) {
    return (
      // 👉 EDITED: Locked viewport height with overflow-hidden to remove vertical scrollbar
      <div
        className="flex h-screen w-full items-center justify-center overflow-hidden px-4 py-6 sm:px-8"
        style={{ backgroundColor: "#e4e2dd" }}
      >
        <div className="mx-auto max-w-2xl rounded-2xl border border-black/15 bg-[#141414] p-8 text-center text-white shadow-md">
          <h1 className="text-2xl font-bold">Event Not Found</h1>
          <p className="mt-2 text-sm text-white/75">
            The requested event could not be found in Eventora.
          </p>
          <Link
            to="/"
            hash="find-your-next-event"
            className="btn mt-6 border-none bg-[#8fa8b8] font-semibold uppercase tracking-wider text-black hover:bg-[#7f9aa9]"
          >
            Back to Events
          </Link>
        </div>
      </div>
    );
  }

  const isBooked = bookedEventIds.includes(event.id);
  const isSaved = savedEventIds.includes(event.id);
  const isSoldOut = event.availableSpots <= 0;
  const isPastEvent = new Date(event.dateTime).getTime() < Date.now();
  // 👉 ADDED: Encoded location query for Google Maps embed and external link
  const encodedLocation = encodeURIComponent(event.location);
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodedLocation}`;
  const googleMapsEmbedUrl = `https://www.google.com/maps?q=${encodedLocation}&output=embed`;

  return (
    // 👉 EDITED: Fixed/locked height with overflow-hidden so the detail view doesn't scroll up and down
    <div
      className="flex min-h-[calc(100vh-4rem)] w-full flex-col justify-between overflow-hidden px-4 py-4 sm:px-8 lg:h-[calc(100vh-4rem)] lg:px-10"
      style={{ backgroundColor: "#e4e2dd" }}
    >
      <div className="flex h-full w-full flex-col gap-3 overflow-hidden">
        <div className="flex shrink-0 flex-wrap items-center justify-between gap-3">
          <Link
            to="/"
            hash="find-your-next-event"
            className="btn btn-sm btn-ghost text-black"
          >
            ← Back to Events
          </Link>
          <Link to="/dashboard" className="btn btn-sm btn-outline">
            Go to Dashboard
          </Link>
        </div>

        {/* 👉 ADDED: Feedback banner for booking, cancellation, and saving */}
        {feedback && (
          <div
            role="alert"
            className={`alert shrink-0 py-2 flex items-center justify-between gap-4 shadow-sm ${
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

        {/* 👉 EDITED: Full-bleed fixed-fit event article without vertical scrolling */}
        <article className="grid min-h-0 flex-1 w-full grid-cols-1 overflow-hidden rounded-2xl border border-black/15 bg-[#141414] text-white shadow-lg lg:grid-cols-12">
          {/* 👉 EDITED: Show animated hoverVideoUrl clip on the detail page with imageUrl fallback */}
          <div className="relative h-52 w-full overflow-hidden bg-black sm:h-64 lg:col-span-5 lg:h-full">
            {event.hoverVideoUrl ? (
              <video
                src={event.hoverVideoUrl}
                poster={event.imageUrl}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                className="h-full w-full object-cover"
              />
            ) : (
              <img
                src={event.imageUrl}
                alt={event.title}
                className="h-full w-full object-cover"
              />
            )}
          </div>

          {/* 👉 EDITED: Balanced spacing and taller map so right column fills space cleanly without bottom void */}
          <div className="flex min-h-0 flex-col justify-between gap-5 overflow-hidden p-6 sm:p-7 lg:col-span-7 lg:p-8">
            <div className="flex flex-1 flex-col justify-between gap-4 overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="badge badge-outline border-white/30 text-white">
                    {event.category}
                  </span>
                  <span className="badge border-none bg-white/15 text-white">
                    {isPastEvent ? "Past Event" : "Upcoming Event"}
                  </span>
                </div>
                <span className="text-lg font-bold text-[#8fa8b8]">
                  {event.price === 0 ? "Free" : `€${event.price}`}
                </span>
              </div>

              <div className="space-y-1.5">
                <h1 className="text-2xl font-bold sm:text-3xl lg:text-4xl">
                  {event.title}
                </h1>
                <p className="text-xs text-white/80 sm:text-sm">
                  {event.location} • {new Date(event.dateTime).toLocaleString()}
                </p>
              </div>

              <p className="line-clamp-2 text-sm leading-relaxed text-white/90 sm:text-base">
                {event.description}
              </p>

              {/* 👉 ADDED: Clear capacity and availability summary */}
              <div className="grid grid-cols-3 gap-3 rounded-xl border border-white/15 bg-white/5 p-3.5">
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-white/60">
                    Available Spots
                  </p>
                  <p className="mt-0.5 text-lg font-bold">{event.availableSpots}</p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-white/60">
                    Max Participants
                  </p>
                  <p className="mt-0.5 text-lg font-bold">{event.maxParticipants}</p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-white/60">
                    Booking Status
                  </p>
                  <p className="mt-0.5 text-lg font-bold">
                    {isBooked ? "Booked" : isSoldOut ? "Sold Out" : "Open"}
                  </p>
                </div>
              </div>

              {/* 👉 ADDED: Venue location map and direct Google Maps link */}
              <section className="flex flex-1 flex-col gap-2.5 rounded-xl border border-white/15 bg-white/5 p-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="text-sm font-bold text-white sm:text-base">
                      Venue &amp; Map
                    </h2>
                    <p className="text-xs text-white/75">{event.location}</p>
                  </div>

                  <a
                    href={googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-xs sm:btn-sm border-none bg-[#8fa8b8] font-semibold text-black hover:bg-[#7f9aa9]"
                  >
                    <span aria-hidden="true">📍</span>
                    <span>Open in Google Maps</span>
                  </a>
                </div>

                {/* 👉 EDITED: Taller map frame to fill vertical space cleanly */}
                <div className="min-h-48 flex-1 w-full overflow-hidden rounded-lg border border-white/15 bg-neutral-900 sm:min-h-56 lg:min-h-64">
                  <iframe
                    title={`Map showing ${event.location}`}
                    src={googleMapsEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full w-full border-0"
                  />
                </div>
              </section>
            </div>

            <div className="flex shrink-0 flex-wrap items-center justify-end gap-2 border-t border-white/15 pt-3.5">
              <button
                type="button"
                onClick={() => handleToggleSavedEvent(event.id)}
                className="btn btn-sm border-white/30 bg-white/10 text-white hover:bg-white/20"
              >
                {isSaved ? "Saved in Favorites" : "Save Event"}
              </button>

              {isBooked && (
                <button
                  type="button"
                  onClick={() => handleCancelBooking(event.id)}
                  className="btn btn-sm border-none bg-[#d4a373] font-semibold text-black hover:bg-[#c59362]"
                >
                  Cancel Booking
                </button>
              )}

              <button
                type="button"
                disabled={isSoldOut || isBooked}
                onClick={() => handleBookEvent(event.id)}
                className="btn btn-sm border-none bg-[#8fa8b8] font-semibold uppercase tracking-wider text-black hover:bg-[#7f9aa9] disabled:opacity-50"
              >
                {isBooked ? "Booked" : isSoldOut ? "Sold Out" : "Book Spot"}
              </button>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}