import { mockEvents } from "../features/events/mockEvents";
import type { EventItem } from "../types/interface";

// 👉 ADDED: localStorage keys 
const API_STORAGE_KEYS = {
  events: "eventora_api_events_v1",
  bookedIds: "eventora_api_booked_event_ids_v1",
  savedIds: "eventora_api_saved_event_ids_v1",
} as const;


function delay(ms = 180): Promise<void> {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms);
  });
}

function readJson<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or privacy-mode errors
  }
}

function getStoredEvents(): EventItem[] {
  const stored = readJson<EventItem[] | null>(API_STORAGE_KEYS.events, null);
  if (Array.isArray(stored) && stored.length > 0) {
    return stored;
  }
  writeJson(API_STORAGE_KEYS.events, mockEvents);
  return mockEvents;
}


function getStoredBookedIds(): string[] {
  const stored = readJson<unknown>(API_STORAGE_KEYS.bookedIds, []);
  return Array.isArray(stored)
    ? stored.filter((id): id is string => typeof id === "string")
    : [];
}

function getStoredSavedIds(): string[] {
  const stored = readJson<unknown>(API_STORAGE_KEYS.savedIds, []);
  return Array.isArray(stored)
    ? stored.filter((id): id is string => typeof id === "string")
    : [];
}

export interface EventsSnapshot {
  events: EventItem[];
  bookedEventIds: string[];
  savedEventIds: string[];
}

// 👉 ADDED: GET /api/events — fetches events, bookings, and saved IDs
export async function fetchEventsSnapshot(): Promise<EventsSnapshot> {
  await delay(200);
  return {
    events: getStoredEvents(),
    bookedEventIds: getStoredBookedIds(),
    savedEventIds: getStoredSavedIds(),
  };
}

// 👉 ADDED: POST /api/events/:id/book — enforces sold-out & duplicate rules on the API side
export async function bookEventApi(eventId: string): Promise<EventsSnapshot> {
  await delay(180);
  const events = getStoredEvents();
  const bookedEventIds = getStoredBookedIds();
  const savedEventIds = getStoredSavedIds();

  const target = events.find((item) => item.id === eventId);
  if (!target) {
    throw new Error("Event could not be found.");
  }
  if (bookedEventIds.includes(eventId)) {
    throw new Error(
      `You have already booked "${target.title}". Duplicate bookings are not allowed.`,
    );
  }
  if (target.availableSpots <= 0) {
    throw new Error(`"${target.title}" is sold out.`);
  }

  const nextEvents = events.map((item) =>
    item.id === eventId
      ? { ...item, availableSpots: Math.max(0, item.availableSpots - 1) }
      : item,
  );
  const nextBookedIds = [...bookedEventIds, eventId];

  writeJson(API_STORAGE_KEYS.events, nextEvents);
  writeJson(API_STORAGE_KEYS.bookedIds, nextBookedIds);

  return {
    events: nextEvents,
    bookedEventIds: nextBookedIds,
    savedEventIds,
  };
}

// 👉 ADDED: DELETE /api/events/:id/book — cancels booking and restores spot count
export async function cancelBookingApi(eventId: string): Promise<EventsSnapshot> {
  await delay(180);
  const events = getStoredEvents();
  const bookedEventIds = getStoredBookedIds();
  const savedEventIds = getStoredSavedIds();

  if (!bookedEventIds.includes(eventId)) {
    throw new Error("No active booking found for this event.");
  }

  const target = events.find((item) => item.id === eventId);
  const nextEvents = events.map((item) =>
    item.id === eventId
      ? {
          ...item,
          availableSpots: Math.min(item.maxParticipants, item.availableSpots + 1),
        }
      : item,
  );
  const nextBookedIds = bookedEventIds.filter((id) => id !== eventId);

  writeJson(API_STORAGE_KEYS.events, nextEvents);
  writeJson(API_STORAGE_KEYS.bookedIds, nextBookedIds);

  return {
    events: nextEvents,
    bookedEventIds: nextBookedIds,
    savedEventIds,
    ...(target ? {} : {}),
  };
}

// 👉 ADDED: PATCH /api/events/:id/save — toggles saved/favorite status
export async function toggleSavedEventApi(
  eventId: string,
): Promise<{ snapshot: EventsSnapshot; savedNow: boolean; title: string }> {
  await delay(140);
  const events = getStoredEvents();
  const bookedEventIds = getStoredBookedIds();
  const savedEventIds = getStoredSavedIds();

  const target = events.find((item) => item.id === eventId);
  if (!target) {
    throw new Error("Event could not be found.");
  }

  const alreadySaved = savedEventIds.includes(eventId);
  const nextSavedIds = alreadySaved
    ? savedEventIds.filter((id) => id !== eventId)
    : [...savedEventIds, eventId];

  writeJson(API_STORAGE_KEYS.savedIds, nextSavedIds);

  return {
    snapshot: {
      events,
      bookedEventIds,
      savedEventIds: nextSavedIds,
    },
    savedNow: !alreadySaved,
    title: target.title,
  };
}