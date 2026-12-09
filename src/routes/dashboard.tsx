import { createFileRoute, Link } from "@tanstack/react-router";
// 👉 ADDED: Core 3 Show and SignInButton components plus user info hook
import { Show, SignInButton, useUser } from "@clerk/react";
// 👉 ADDED: Shared event state for booked and saved events
import { useEvents } from "../features/events/EventsContext";

export const Route = createFileRoute("/dashboard")({
  component: DashboardPage,
});

function DashboardPage() {
  const { user } = useUser();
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

  // 👉 ADDED: Step back one page in history (e.g., back to the event detail page you came from)
  function handleGoBack() {
    if (window.history.length > 1) {
      window.history.back();
    }
  }

  const bookedEvents = events.filter((event) => bookedEventIds.includes(event.id));
  // 👉 ADDED: Split booked events into upcoming vs. past events by dateTime
  const now = Date.now();
  const upcomingBookedEvents = bookedEvents.filter(
    (event) => new Date(event.dateTime).getTime() >= now,
  );
  const pastBookedEvents = bookedEvents.filter(
    (event) => new Date(event.dateTime).getTime() < now,
  );

  const savedEvents = events.filter((event) => savedEventIds.includes(event.id));

  return (
    <div
      className="min-h-screen w-full rounded-2xl p-6 sm:p-10"
      style={{ backgroundColor: "#e4e2dd" }}
    >
      {/* 👉 ADDED: Prompt signed-out visitors to sign in before viewing personal bookings */}
      <Show when="signed-out">
        <div className="mx-auto max-w-2xl rounded-2xl border border-black/15 bg-[#141414] p-8 text-center text-white shadow-md">
          <h1 className="text-3xl font-bold uppercase tracking-wider">
            Your Eventora Dashboard
          </h1>
          <p className="mt-3 text-sm text-white/75">
            Sign in with Clerk to view your booked events, cancel reservations, and manage saved events.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <SignInButton mode="modal">
              <button
                type="button"
                className="btn border-none bg-[#8fa8b8] font-semibold uppercase tracking-wider text-black hover:bg-[#7f9aa9]"
              >
                Sign In to Continue
              </button>
            </SignInButton>
            {/* 👉 EDITED: Scroll straight to #find-your-next-event instead of top hero logo */}
            <Link
              to="/"
              hash="find-your-next-event"
              className="btn btn-ghost border-white/25 text-white"
            >
              Back to Events
            </Link>
          </div>
        </div>
      </Show>

      {/* 👉 ADDED: Full dashboard view for signed-in users */}
      <Show when="signed-in">
        <div className="mx-auto max-w-6xl space-y-8">
          {/* 👉 ADDED: Top-left one-step back button to return to previous view (such as an event detail page) */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={handleGoBack}
              className="btn btn-sm btn-ghost text-black"
            >
              ← Go Back
            </button>
            <Link
              to="/"
              hash="find-your-next-event"
              className="btn btn-sm btn-outline"
            >
              All Events
            </Link>
          </div>

          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-black/15 bg-[#141414] p-6 text-white shadow-md sm:flex-row sm:items-center sm:p-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8fa8b8]">
                Member Dashboard
              </p>
              <h1 className="mt-1 text-3xl font-bold">
                Welcome back{user?.firstName ? `, ${user.firstName}` : ""}
              </h1>
              <p className="mt-1 text-sm text-white/75">
                Manage your active bookings, cancel spots, and revisit saved events.
              </p>
            </div>

            {/* 👉 EDITED: Browse Events jumps directly to #find-your-next-event */}
            <Link
              to="/"
              hash="find-your-next-event"
              className="btn border-none bg-[#8fa8b8] font-semibold uppercase tracking-wider text-black hover:bg-[#7f9aa9]"
            >
              Browse Events
            </Link>
          </div>

          {/* 👉 ADDED: Feedback banner for booking cancellations and saved updates */}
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

          {/* 👉 ADDED: Upcoming Booked Events section */}
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-black">
                Upcoming Booked Events ({upcomingBookedEvents.length})
              </h2>
            </div>

            {upcomingBookedEvents.length === 0 ? (
              <div className="rounded-2xl border border-black/15 bg-white/75 p-6 text-center">
                <p className="text-sm text-black/80">
                  You don&apos;t have any upcoming booked events yet.
                </p>
                {/* 👉 EDITED: Explore Upcoming Events jumps directly to #find-your-next-event */}
                <Link
                  to="/"
                  hash="find-your-next-event"
                  className="btn btn-primary btn-sm mt-4"
                >
                  Explore Upcoming Events
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {upcomingBookedEvents.map((event) => (
                  <article
                    key={event.id}
                    className="flex flex-col justify-between rounded-2xl border border-black/15 bg-[#1b2832] p-6 text-white shadow-md"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="badge badge-outline border-white/30 text-white">
                          {event.category}
                        </span>
                        <span className="text-xs text-white/75">
                          {event.price === 0 ? "Free" : `€${event.price}`}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold">{event.title}</h3>
                      <p className="text-xs text-white/80">
                        {event.location} • {new Date(event.dateTime).toLocaleString()}
                      </p>
                      <p className="text-xs text-white/75">
                        {event.availableSpots} / {event.maxParticipants} spots remaining
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-white/15 pt-4">
                      {/* 👉 ADDED: Inspect individual booking on dedicated detail route */}
                      <Link
                        to="/events/$eventId"
                        params={{ eventId: event.id }}
                        className="text-xs font-semibold uppercase tracking-wider text-[#8fa8b8] hover:underline"
                      >
                        View Booking →
                      </Link>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleToggleSavedEvent(event.id)}
                          className="btn btn-sm border-white/30 bg-white/10 text-white hover:bg-white/20"
                        >
                          {savedEventIds.includes(event.id) ? "Saved" : "Save Event"}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleCancelBooking(event.id)}
                          className="btn btn-sm border-none bg-[#d4a373] font-semibold text-black hover:bg-[#c59362]"
                        >
                          Cancel Booking
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>

          {/* 👉 ADDED: Past Booked Events section */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-black">
              Past Booked Events ({pastBookedEvents.length})
            </h2>

            {pastBookedEvents.length === 0 ? (
              <div className="rounded-2xl border border-black/15 bg-white/75 p-6 text-center">
                <p className="text-sm text-black/80">
                  No past booked events yet.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {pastBookedEvents.map((event) => (
                  <article
                    key={event.id}
                    className="flex flex-col justify-between rounded-2xl border border-black/15 bg-[#262626] p-6 text-white shadow-md"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="badge badge-outline border-white/30 text-white">
                          {event.category}
                        </span>
                        <span className="text-xs text-white/75">
                          {event.price === 0 ? "Free" : `€${event.price}`}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold">{event.title}</h3>
                      <p className="text-xs text-white/80">
                        {event.location} • {new Date(event.dateTime).toLocaleString()}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-end border-t border-white/15 pt-4">
                      <Link
                        to="/events/$eventId"
                        params={{ eventId: event.id }}
                        className="btn btn-sm border-white/30 bg-white/10 text-white hover:bg-white/20"
                      >
                        View Details
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>

          {/* 👉 ADDED: Saved / Favorite Events section */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-black">
              Saved Events ({savedEvents.length})
            </h2>

            {savedEvents.length === 0 ? (
              <div className="rounded-2xl border border-black/15 bg-white/75 p-6 text-center">
                <p className="text-sm text-black/80">
                  No saved events yet. Save any event below to keep it handy.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {savedEvents.map((event) => {
                  const isBooked = bookedEventIds.includes(event.id);
                  const isSoldOut = event.availableSpots <= 0;

                  return (
                    <article
                      key={event.id}
                      className="flex flex-col justify-between rounded-2xl border border-black/15 bg-[#233028] p-6 text-white shadow-md"
                    >
                      <div className="space-y-2">
                        <span className="badge badge-outline border-white/30 text-white">
                          {event.category}
                        </span>
                        <h3 className="text-xl font-bold">{event.title}</h3>
                        <p className="text-xs text-white/80">
                          {event.location} • {new Date(event.dateTime).toLocaleString()}
                        </p>
                        <p className="text-xs text-white/75">
                          {event.availableSpots} spots left •{" "}
                          {event.price === 0 ? "Free" : `€${event.price}`}
                        </p>
                      </div>

                      <div className="mt-5 flex flex-wrap items-center justify-end gap-2 border-t border-white/15 pt-4">
                        <button
                          type="button"
                          onClick={() => handleToggleSavedEvent(event.id)}
                          className="btn btn-sm border-white/30 bg-white/10 text-white hover:bg-white/20"
                        >
                          Remove Saved
                        </button>
                        <button
                          type="button"
                          disabled={isBooked || isSoldOut}
                          onClick={() => handleBookEvent(event.id)}
                          className="btn btn-sm border-none bg-[#8fa8b8] font-semibold text-black hover:bg-[#7f9aa9] disabled:opacity-50"
                        >
                          {isBooked ? "Booked" : isSoldOut ? "Sold Out" : "Book Spot"}
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>

          {/* 👉 ADDED: Quick bookmark list so users can save/unsave any upcoming event directly */}
          <section className="space-y-4">
            <h2 className="text-xl font-bold text-black">
              Quick Save from Upcoming Events
            </h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {events.map((event) => {
                const isSaved = savedEventIds.includes(event.id);
                return (
                  <div
                    key={event.id}
                    className="flex items-center justify-between gap-3 rounded-xl border border-black/15 bg-white/80 p-4"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-black">
                        {event.title}
                      </p>
                      <p className="text-xs text-black/65">{event.category}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleToggleSavedEvent(event.id)}
                      className={`btn btn-xs shrink-0 ${
                        isSaved ? "btn-secondary" : "btn-outline"
                      }`}
                    >
                      {isSaved ? "Saved" : "Save"}
                    </button>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </Show>
    </div>
  );
}