import type { EventItem } from "../../types/interface";

// update: added optional onSelect callback prop to EventCardProps
interface EventCardProps {
  event: EventItem;
  onSelect?: (eventId: string) => void;
}

// update: destructured onSelect from props
export function EventCard({ event, onSelect }: EventCardProps) {
  const isSoldOut = event.availableSpots <= 0;

  return (
    <article className="card bg-base-100 border border-base-300 shadow-sm">
      <figure className="h-44 w-full overflow-hidden">
        <img
          src={event.imageUrl}
          alt={event.title}
          className="h-full w-full object-cover"
        />
      </figure>

      <div className="card-body gap-2">
        <div className="flex items-center justify-between gap-2">
          {/* js expression inside jsx */}
          <span className="badge badge-primary badge-outline">
            {event.category}
          </span>

          {/* ternary operator (condition ? ifTrue : ifFalse) with template literal */}
          <span
            className={`badge ${isSoldOut ? "badge-error" : "badge-success"} badge-sm`}
          >
            {isSoldOut ? "Sold Out" : `${event.availableSpots} spots left`}
          </span>
        </div>

        <h2 className="card-title text-lg">{event.title}</h2>
        <p className="text-sm opacity-80 line-clamp-2">{event.description}</p>

        <div className="text-xs opacity-75 space-y-1 pt-1">
          <p>{event.location}</p>
          <p>{new Date(event.dateTime).toLocaleString()}</p>
        </div>

        <div className="card-actions items-center justify-between pt-3 border-t border-base-200">
          <span className="font-semibold text-base">
            {event.price === 0 ? "Free" : `€${event.price}`}
          </span>

          {/* update: trigger onSelect with event.id when View Event is clicked */}
          <button
            type="button"
            disabled={isSoldOut}
            onClick={() => onSelect?.(event.id)}
            className="btn btn-primary btn-sm"
          >
            {isSoldOut ? "Full" : "View Event"}
          </button>
        </div>
      </div>
    </article>
  );
}