import type { EventItem } from "../../types/interface";

export const mockEvents: EventItem[] = [
  {
    id: "evt-1",
    title: "Nordic Tech & Product Conference",
    description:
      "A full-day conference on modern frontend architecture, design systems, and product strategy.",
    imageUrl:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=900&q=80",
    // update hover video: 👉 conference hover preview clip
    hoverVideoUrl: "/conference.mp4",
    dateTime: "2026-05-14T09:00:00",
    location: "Bremen Congress Center",
    category: "Konferenz",
    price: 149,
    maxParticipants: 200,
    availableSpots: 42,
  },
  {
    id: "evt-2",
    title: "Hands-On TypeScript & React Patterns",
    description:
      "Practical workshop covering state management, type safety, and clean component composition.",
    imageUrl:
      "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=900&q=80",
    // update hover video: 👉 test hover-to-play clip from public/react-pattern.mp4
    hoverVideoUrl: "/react-pattern.mp4",
    dateTime: "2026-05-21T13:30:00",
    location: "Digital Hub Bremen",
    category: "Workshop",
    price: 79,
    maxParticipants: 30,
    availableSpots: 6,
  },
  {
    id: "evt-3",
    title: "Accessible UI & Design Systems Seminar",
    description:
      "Focused seminar on keyboard navigation, color contrast, and reusable component libraries.",
    imageUrl:
      "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=900&q=80",
    // update hover video: 👉 seminar hover preview clip
    hoverVideoUrl: "/seminar.mp4",
    dateTime: "2026-06-03T10:00:00",
    location: "Wesertower Seminar Room 4",
    category: "Seminar",
    price: 45,
    maxParticipants: 50,
    availableSpots: 0,
  },
  {
    id: "evt-4",
    title: "Evening Founders & Creators Mixer",
    description:
      "Informal networking evening to meet local builders, designers, and event organizers.",
    imageUrl:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=900&q=80",
    // update hover video: 👉 general event/mixer hover preview clip
    hoverVideoUrl: "/events.mp4",
    dateTime: "2026-06-11T18:30:00",
    location: "Schlachte Riverside Lounge",
    category: "Networking",
    price: 0,
    maxParticipants: 80,
    availableSpots: 25,
  },
];