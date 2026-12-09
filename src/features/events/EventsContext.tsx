import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";
// 👉 ADDED: TanStack Query hooks for server-state fetching and mutations
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
// 👉 ADDED: Clerk hooks to enforce sign-in before booking and open sign-in modal
import { useAuth, useClerk } from "@clerk/react";
import {
  bookEventApi,
  cancelBookingApi,
  fetchEventsSnapshot,
  toggleSavedEventApi,
  type EventsSnapshot,
} from "../../api/eventsApi";
import type { EventItem } from "../../types/interface";

// 👉 ADDED: Feedback banner state for booking success, cancellation, and rule errors
export interface BookingFeedback {
  type: "success" | "error";
  message: string;
}

const EVENTS_QUERY_KEY = ["events-snapshot"] as const;

interface EventsContextValue {
  events: EventItem[];
  bookedEventIds: string[];
  savedEventIds: string[];
  isLoading: boolean;
  isError: boolean;
  errorMessage: string | null;
  refetchEvents: () => void;
  feedback: BookingFeedback | null;
  clearFeedback: () => void;
  handleBookEvent: (eventId: string) => void;
  handleCancelBooking: (eventId: string) => void;
  handleToggleSavedEvent: (eventId: string) => void;
}

const EventsContext = createContext<EventsContextValue | null>(null);

// 👉 ADDED: Shared provider combining TanStack Query server state with client UI feedback
export function EventsProvider({ children }: { children: ReactNode }) {
  const { isSignedIn } = useAuth();
  const { openSignIn } = useClerk();
  const queryClient = useQueryClient();

  const [feedback, setFeedback] = useState<BookingFeedback | null>(null);

  // 👉 ADDED: Fetch events, bookings, and saved state via TanStack Query
  const { data, isLoading, isError, error, refetch } = useQuery<EventsSnapshot, Error>({
    queryKey: EVENTS_QUERY_KEY,
    queryFn: fetchEventsSnapshot,
  });

  const events = data?.events ?? [];
  const bookedEventIds = data?.bookedEventIds ?? [];
  const savedEventIds = data?.savedEventIds ?? [];

  function clearFeedback() {
    setFeedback(null);
  }

  // 👉 ADDED: Book event mutation synced with QueryClient cache
  const bookMutation = useMutation<EventsSnapshot, Error, string>({
    mutationFn: bookEventApi,
    onSuccess: (nextSnapshot, eventId) => {
      queryClient.setQueryData(EVENTS_QUERY_KEY, nextSnapshot);
      const bookedEvent = nextSnapshot.events.find((item) => item.id === eventId);
      setFeedback({
        type: "success",
        message: `Spot booked for "${bookedEvent?.title ?? "event"}"!`,
      });
    },
    onError: (err) => {
      setFeedback({
        type: "error",
        message: err.message || "Could not complete booking.",
      });
    },
  });

  // 👉 ADDED: Cancel booking mutation synced with QueryClient cache
  const cancelMutation = useMutation<EventsSnapshot, Error, string>({
    mutationFn: cancelBookingApi,
    onSuccess: (nextSnapshot, eventId) => {
      queryClient.setQueryData(EVENTS_QUERY_KEY, nextSnapshot);
      const cancelledEvent = nextSnapshot.events.find((item) => item.id === eventId);
      setFeedback({
        type: "success",
        message: `Booking cancelled for "${cancelledEvent?.title ?? "event"}". Spot released.`,
      });
    },
    onError: (err) => {
      setFeedback({
        type: "error",
        message: err.message || "Could not cancel booking.",
      });
    },
  });

  // 👉 ADDED: Toggle saved event mutation synced with QueryClient cache
  const saveMutation = useMutation<
    { snapshot: EventsSnapshot; savedNow: boolean; title: string },
    Error,
    string
  >({
    mutationFn: toggleSavedEventApi,
    onSuccess: ({ snapshot, savedNow, title }) => {
      queryClient.setQueryData(EVENTS_QUERY_KEY, snapshot);
      setFeedback({
        type: "success",
        message: savedNow
          ? `Saved "${title}" to your dashboard.`
          : `Removed "${title}" from saved events.`,
      });
    },
    onError: (err) => {
      setFeedback({
        type: "error",
        message: err.message || "Could not update saved events.",
      });
    },
  });

  // update: sold-out and duplicate-booking checks + Clerk auth guard
  function handleBookEvent(eventId: string) {
    if (!isSignedIn) {
      setFeedback({
        type: "error",
        message: "Please sign in with Clerk to book a spot for this event.",
      });
      openSignIn();
      return;
    }

    bookMutation.mutate(eventId);
  }

  function handleCancelBooking(eventId: string) {
    cancelMutation.mutate(eventId);
  }

  function handleToggleSavedEvent(eventId: string) {
    saveMutation.mutate(eventId);
  }

  return (
    <EventsContext.Provider
      value={{
        events,
        bookedEventIds,
        savedEventIds,
        isLoading,
        isError,
        errorMessage: isError ? error?.message ?? "Failed to load events." : null,
        refetchEvents: () => {
          void refetch();
        },
        feedback,
        clearFeedback,
        handleBookEvent,
        handleCancelBooking,
        handleToggleSavedEvent,
      }}
    >
      {children}
    </EventsContext.Provider>
  );
}

// 👉 ADDED: Hook to consume shared event and booking state
export function useEvents() {
  const ctx = useContext(EventsContext);
  if (!ctx) {
    throw new Error("useEvents must be used inside an EventsProvider");
  }
  return ctx;
}