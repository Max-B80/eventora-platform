import { useRef, useState } from "react";
// 👉 ADDED: Link to navigate to the dedicated event detail page (/events/$eventId)
import { Link } from "@tanstack/react-router";
import type { EventItem } from "../../types/interface";

// 👉 ADDED: Props for inline card expansion and booking inside the right-side colored panel
// 👉 ADDED: onCancelBooking callback so users can cancel an active reservation
// 👉 ADDED: Saved event state and toggle callback for bookmarking events
interface EventCardProps {
  event: EventItem;
  isExpanded: boolean;
  isBooked: boolean;
  isSaved: boolean;
  onToggleExpand: (id: string) => void;
  onBook: (id: string) => void;
  onCancelBooking: (id: string) => void;
  onToggleSave: (id: string) => void;
}

// 👉 ADDED: Distinct elegant panel colors per category so each card's right half feels distinct
const categoryPanelStyles: Record<
  EventItem["category"],
  { panelBg: string; textClass: string; badgeClass: string; buttonClass: string }
> = {
  Konferenz: {
    panelBg: "#1b2832",
    textClass: "text-white",
    badgeClass: "bg-white/15 text-white border-white/25",
    buttonClass: "bg-[#8fa8b8] text-black hover:bg-[#7f9aa9]",
  },
  Workshop: {
    panelBg: "#233028",
    textClass: "text-white",
    badgeClass: "bg-white/15 text-white border-white/25",
    buttonClass: "bg-[#c6b38e] text-black hover:bg-[#b7a37d]",
  },
  Seminar: {
    panelBg: "#2c2433",
    textClass: "text-white",
    badgeClass: "bg-white/15 text-white border-white/25",
    buttonClass: "bg-[#b9a3c9] text-black hover:bg-[#a890ba]",
  },
  Networking: {
    panelBg: "#33261d",
    textClass: "text-white",
    badgeClass: "bg-white/15 text-white border-white/25",
    buttonClass: "bg-[#d4a373] text-black hover:bg-[#c59362]",
  },
};

export function EventCard({
  event,
  isExpanded,
  isBooked,
  isSaved,
  onToggleExpand,
  onBook,
  onCancelBooking,
  onToggleSave,
}: EventCardProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isHovered, setIsHovered] = useState(false);

  const panelStyle = categoryPanelStyles[event.category];
  const isSoldOut = event.availableSpots <= 0;

  // 👉 ADDED: Hover-to-play preview control for the left-side video media
  function handleMouseEnter() {
    setIsHovered(true);
    if (videoRef.current && event.hoverVideoUrl) {
      void videoRef.current.play().catch(() => {});
    }
  }

  function handleMouseLeave() {
    setIsHovered(false);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  }

  return (
    // 👉 EDITED: Horizontal split card with video media on the left and colored panel on the right
    // 👉 EDITED: Locked consistent height and overflow-hidden so cards never stretch vertically on scroll
    // 👉 EDITED: Slightly taller bounded height on large desktop screens for extra breathing room
    <article
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="grid w-full grid-cols-1 overflow-hidden rounded-2xl border border-black/15 shadow-md md:h-[340px] md:grid-cols-2 lg:h-[380px] xl:h-[400px]"
    >
      {/* 👉 ADDED: Left half dedicated to event video preview + fallback image */}
      {/* 👉 EDITED: Enforced fixed bounded height on desktop and object-cover so tall/vertical videos cannot grow the card */}
      {/* 👉 EDITED: Matched desktop/large/xl heights to the parent card so left media fills cleanly */}
      <div className="relative h-60 w-full overflow-hidden bg-black sm:h-72 md:h-[340px] lg:h-[380px] xl:h-[400px]">
        {event.hoverVideoUrl ? (
          <video
            ref={videoRef}
            src={event.hoverVideoUrl}
            poster={event.imageUrl}
            muted
            loop
            playsInline
            preload="metadata"
            className={`block h-full w-full object-cover transition-transform duration-500 ${
              isHovered ? "scale-105" : "scale-100"
            }`}
          />
        ) : (
          <img
            src={event.imageUrl}
            alt={event.title}
            className="block h-full w-full object-cover"
          />
        )}

        
      </div>

      {/* 👉 ADDED: Right half colored panel containing event info and inline expandable details/booking */}
      {/* 👉 EDITED: Added overflow-y-auto on desktop so expanded details stay neatly inside the 340px card */}
      {/* 👉 EDITED: Scaled padding and text sizes smoothly on larger screens while keeping mobile comfortable */}
      <div
        className={`flex flex-col justify-between overflow-y-auto p-5 sm:p-7 lg:p-8 xl:p-10 ${panelStyle.textClass}`}
        style={{ backgroundColor: panelStyle.panelBg }}
      >
        <div className="space-y-3 lg:space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              className={`inline-block rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-wider ${panelStyle.badgeClass}`}
            >
              {event.category}
            </span>
            <span className="text-xs font-medium opacity-80 lg:text-sm">
              {event.price === 0 ? "Free" : `€${event.price}`} •{" "}
              {event.availableSpots} / {event.maxParticipants} spots left
            </span>
          </div>

          <h3 className="text-2xl font-bold leading-tight sm:text-3xl lg:text-4xl">
            {event.title}
          </h3>

          <p className="text-xs opacity-80 sm:text-sm lg:text-base">
            {event.location} • {new Date(event.dateTime).toLocaleString()}
          </p>

          {/* 👉 EDITED: Extra details and Book Spot / Cancel Booking open right inside this same right-side colored box */}
          {isExpanded && (
            <div className="mt-4 space-y-4 rounded-xl border border-white/15 bg-black/25 p-4 transition-all duration-300 lg:p-5">
              <p className="text-sm leading-relaxed text-white/90 lg:text-base">
                {event.description}
              </p>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-white/85">
                  {isSoldOut
                    ? "Sold Out"
                    : `${event.availableSpots} spots available`}
                </span>

                {/* 👉 ADDED: Book Spot button and Cancel Booking action when already booked */}
                <div className="flex items-center gap-2">
                  {isBooked && (
                    <button
                      type="button"
                      onClick={() => onCancelBooking(event.id)}
                      className="btn btn-sm border-white/30 bg-transparent text-white hover:bg-white/15"
                    >
                      Cancel Booking
                    </button>
                  )}

                  <button
                    type="button"
                    disabled={isSoldOut || isBooked}
                    onClick={() => onBook(event.id)}
                    className={`btn btn-sm border-none font-semibold uppercase tracking-wider disabled:opacity-50 ${panelStyle.buttonClass}`}
                  >
                    {isBooked ? "Booked" : isSoldOut ? "Sold Out" : "Book Spot"}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-4">
          {/* 👉 ADDED: Link to dedicated event detail page (/events/$eventId) */}
          <Link
            to="/events/$eventId"
            params={{ eventId: event.id }}
            className="text-xs font-semibold uppercase tracking-wider underline-offset-4 hover:underline opacity-85 hover:opacity-100 lg:text-sm"
          >
            Full Detail Page →
          </Link>

          {/* 👉 ADDED: Save/Saved toggle alongside View Event button */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onToggleSave(event.id)}
              className="btn btn-sm border-white/30 bg-transparent text-white hover:bg-white/15"
            >
              {isSaved ? "Saved" : "Save"}
            </button>

            <button
              type="button"
              onClick={() => onToggleExpand(event.id)}
              className="btn btn-sm border-white/30 bg-white/10 text-white hover:bg-white/20"
            >
              {isExpanded ? "Hide Details" : "View Event"}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}