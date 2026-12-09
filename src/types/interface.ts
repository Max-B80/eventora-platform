import type { EventCategory } from "./type";

export interface EventItem {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  // update hover video: 👉 optional video path for hover-to-play preview
  hoverVideoUrl?: string;
  dateTime: string;
  location: string;
  category: EventCategory;
  price: number;
  maxParticipants: number;
  availableSpots: number;
}