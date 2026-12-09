# Eventora — Event Management Platform

Eventora is a React and TypeScript web application MVP built for **Eventora**, an event organizer hosting conferences (`Konferenz`), workshops (`Workshop`), seminars (`Seminar`), and networking events (`Networking`).

The platform gives public visitors a central place to browse, search, filter, sort, and inspect upcoming and past events, while giving authenticated members a personal dashboard to manage bookings, cancel reservations, and save favorite events.

---

## Table of Contents

- [Overview & Problem Solved](#overview--problem-solved)
- [Tech Stack](#tech-stack)
- [Architecture & State Management](#architecture--state-management)
- [Project Structure](#project-structure)
- [Key Features & Business Rules](#key-features--business-rules)
- [Getting Started Locally](#getting-started-locally)
- [Testing & Verification](#testing--verification)
- [Future Improvements](#future-improvements)

---

## Overview & Problem Solved

Previously, Eventora lacked a centralized digital platform where attendees could discover events, register for spots, and manage their reservations in one place.

This MVP addresses those needs by providing:
- A **public event catalog** accessible without a user account, complete with live search, category filtering, date/price sorting, spot availability indicators, and individual event detail pages.
- **Clerk authentication** (`@clerk/react`) protecting member actions such as booking spots and accessing the personal dashboard.
- **Booking & cancellation rules** enforced consistently across the UI and API layer, with clear success and error feedback.
- **A personal member dashboard (`/dashboard`)** separating upcoming and past booked events, linking to individual event/booking views, allowing cancellations, and managing saved events.

---

## Tech Stack

| Technology | Role in Eventora |
| --- | --- |
| **React & TypeScript** | Component-based UI development and strict typing across data models, props, and state |
| **TanStack Router** | File-based routing, public catalog (`/`), dynamic detail route (`/events/$eventId`), and dashboard (`/dashboard`) |
| **TanStack Query** | Server-state fetching (`useQuery`), mutations (`useMutation`), loading/error states, and cache synchronization |
| **React Context** | Shared provider (`EventsContext`) exposing query/mutation actions and UI feedback banners across routes |
| **Clerk (`@clerk/react`)** | Sign-in/sign-up modals, user session state (`Show`, `UserButton`, `useAuth`, `useUser`, `useClerk`), and booking auth guard |
| **Tailwind CSS & DaisyUI** | Responsive layout, utility styling, alerts, badges, buttons, and form controls |
| **Vite** | Fast local development server, HMR, and production bundling (`tsc -b && vite build`) |

---

## Architecture & State Management

A key part of Eventora's technical design is separating different kinds of state so data flow stays predictable and easy to explain:

1. **Server State (TanStack Query + `src/api/eventsApi.ts`)**
   - `src/api/eventsApi.ts` acts as a simulated REST API layer backed by `localStorage` and seed data from `mockEvents.ts`.
   - `useQuery` loads the events, bookings, and saved event IDs snapshot and exposes `isLoading`, `isError`, error messages, and `refetch`.
   - `useMutation` handles booking, cancellation, and toggling saved events, updating the TanStack Query cache on success and surfacing validation/rule errors on failure.

2. **Shared Context & UI Feedback (`EventsContext`)**
   - Wraps the application in `src/main.tsx` and provides a clean hook (`useEvents()`) for routes and components.
   - Coordinates Clerk sign-in checks before booking and manages dismissible `BookingFeedback` banners (`success` or `error`).

3. **Local Component State**
   - Used for UI-only concerns such as search input text, active category filter, sort selection (`date` or `price`), inline card expansion state, and video hover preview state on individual event cards.

---

## Project Structure

```text
eventora-platform/
├── src/
│   ├── api/
│   │   └── eventsApi.ts            # Simulated REST API layer & localStorage persistence
│   ├── components/
│   │   └── CrowdBackdrop.tsx         # Decorative hero backdrop component
│   ├── features/
│   │   └── events/
│   │       ├── EventCard.tsx         # Split event card with media preview, save & detail actions
│   │       ├── EventsContext.tsx     # TanStack Query + Context provider & booking actions
│   │       └── mockEvents.ts         # Initial seed event dataset
│   ├── routes/
│   │   ├── __root.tsx                # Shared navbar, Clerk auth controls, outlet, and footer
│   │   ├── index.tsx                 # Public landing page, search, filter, sort & event list
│   │   ├── dashboard.tsx             # Member dashboard (upcoming/past bookings & saved events)
│   │   └── events.$eventId.tsx       # Dynamic detail page for an individual event
│   ├── types/
│   │   ├── interface.ts              # EventItem and related interfaces
│   │   └── type.ts                   # Category and sort option types
│   ├── main.tsx                      # App entry point with QueryClient, Clerk & Router providers
│   └── routeTree.gen.ts              # Auto-generated TanStack Router route tree
├── .env                              # Local environment variables (not committed)
├── package.json                      # Scripts and project dependencies
└── README.md                         # Project documentation




## Key Features & Business Rules

### 1. Public Event Catalog (`/`)
- Available without signing in.
- Displays event title, description, image (and hover video preview when available), date and time, location, category, price (`Free` or `€...`), maximum participants, and remaining available spots.
- Supports **search** across title, description, and location, **category filtering** (`All`, `Konferenz`, `Workshop`, `Seminar`, `Networking`), and **sorting** by date or price.
- Includes loading spinners, error alerts with a retry button, and empty states when no events match.

### 2. Event Detail Page (`/events/$eventId`)
- Opens a full detail view for any event from the catalog or dashboard.
- Shows event metadata, upcoming/past status, spot availability summary, bookmark toggle, and booking/cancellation controls.

### 3. Authentication & Booking Rules
- **Sign-in required to book:** Unauthenticated visitors who try to book a spot receive an error message and are prompted to sign in via Clerk.
- **No sold-out bookings:** Events with `0` available spots cannot be booked.
- **No duplicate bookings:** A user cannot book the same event more than once simultaneously.
- **Cancellation restores capacity:** Cancelling an existing booking removes the event from active bookings and increments `availableSpots` back up to `maxParticipants`.
- **Clear user feedback:** Every booking, cancellation, save/unsave, or rule violation displays an explicit success or error alert.

### 4. Personal Dashboard (`/dashboard`)
- Prompts signed-out users to sign in; displays member booking and saved event sections for signed-in users.
- Separates **Upcoming Booked Events** and **Past Booked Events** based on event date/time.
- Lets users inspect individual events/bookings, cancel active bookings, and save or remove favorite events.


## Getting Started Locally

### Prerequisites
- **Node.js** (v18+ or v20+ recommended) and **npm**
- A **Clerk** account and application with a Publishable Key (`VITE_CLERK_PUBLISHABLE_KEY`)

### 1. Clone the Repository and Install Dependencies

```bash
git clone <your-repository-url>
cd eventora-platform
npm install


### 2. Configure Environment Variables
Create a .env file in the root of eventora-platform/ (next to package.json) and add your actual Clerk publishable key:

Code snippet
VITE_CLERK_PUBLISHABLE_KEY=pk_test_your_clerk_publishable_key_here

### 3. Start the Development Server
Bash
npm run dev

### 4. Build for Production
Bash
npm run build


### 5. Preview the Production Build
Bash
npm run preview





Testing & Verification
Before presenting or submitting, verify these core flows in the browser and terminal:

Production build: Run npm run build and confirm zero TypeScript or bundler errors.

Public browsing: Filter by category, search by keyword/location, sort by date and price, and open an /events/$eventId detail page while signed out.

Auth & booking rules: Attempt to book while signed out (triggers sign-in), then sign in via Clerk, book an open event (spots decrease by 1), try booking the same event again (blocked with message), and cancel the booking (spots increase by 1).

Persistence & dashboard: Save/unsave events, refresh the page (F5 / Ctrl+R) to confirm localStorage + TanStack Query persistence, and verify upcoming vs. past bookings on /dashboard.



Future Improvements
Connect src/api/eventsApi.ts to a live backend REST API or database instead of localStorage.

Add organizer/admin tools to create, edit, or delete events and view booking statistics.

Add a waitlist option for sold-out events, calendar view, or optimistic UI updates for mutations.