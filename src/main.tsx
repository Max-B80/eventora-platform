import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider, createRouter } from '@tanstack/react-router'
// 👉 ADDED: TanStack Query client and provider for server-state synchronization
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
// 👉 ADDED: ClerkProvider for authentication across the app
// 👉 EDITED: Switched import to @clerk/react for Core 3 support
import { ClerkProvider } from '@clerk/react'
// 👉 ADDED: EventsProvider so bookings and saved events stay shared across routes
import { EventsProvider } from './features/events/EventsContext'
import { routeTree } from './routeTree.gen'
import './index.css'

const router = createRouter({ routeTree })
// 👉 ADDED: Shared QueryClient instance for caching and invalidating event queries
const queryClient = new QueryClient()

// 👉 ADDED: Read Clerk publishable key from Vite environment variables
const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}

const rootElement = document.getElementById('root')!

// 👉 EDITED: Render a visible setup message instead of a blank screen if VITE_CLERK_PUBLISHABLE_KEY is missing
if (!PUBLISHABLE_KEY) {
  createRoot(rootElement).render(
    <StrictMode>
      <div style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
        <h1>Missing VITE_CLERK_PUBLISHABLE_KEY</h1>
        <p>
          Add <code>VITE_CLERK_PUBLISHABLE_KEY=pk_test_...</code> to your root{' '}
          <code>.env</code> file and restart <code>npm run dev</code>.
        </p>
      </div>
    </StrictMode>,
  )
} else {
  createRoot(rootElement).render(
    <StrictMode>
      {/* 👉 ADDED: Wrap app with QueryClientProvider for TanStack Query */}
      <QueryClientProvider client={queryClient}>
        {/* 👉 ADDED: Wrap TanStack RouterProvider with ClerkProvider */}
        <ClerkProvider publishableKey={PUBLISHABLE_KEY}>
          {/* 👉 ADDED: Wrap router with EventsProvider so / and /dashboard share live state */}
          <EventsProvider>
            <RouterProvider router={router} />
          </EventsProvider>
        </ClerkProvider>
      </QueryClientProvider>
    </StrictMode>,
  )
}