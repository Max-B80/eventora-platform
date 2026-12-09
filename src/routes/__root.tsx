import { createRootRoute, Link, Outlet, useRouterState } from "@tanstack/react-router";
// 👉 ADDED: Clerk UI components for sign-in, sign-up, user profile menu, and auth visibility
// 👉 EDITED: Switched import to @clerk/react and replaced SignedIn/SignedOut with Show for Core 3
import {
  Show,
  SignInButton,
  SignUpButton,
  UserButton,
} from "@clerk/react";

export const Route = createRootRoute({
  component: RootLayout,
});

function RootLayout() {
  // 👉 ADDED: Detect current pathname so clicking Events while already on "/" smooth-scrolls
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });

  function handleEventsClick() {
    if (pathname === "/") {
      document
        .getElementById("find-your-next-event")
        ?.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* 👉 EDITED: Branded navbar for Eventora with navigation and Clerk auth buttons */}
      <header className="navbar bg-base-200 px-6 shadow-sm">
        <div className="flex-1">
          {/* 👉 EDITED: Eventora stays the only link going to top "/" hero view */}
          <Link to="/" className="btn btn-ghost text-xl font-bold tracking-wide">
            Eventora
          </Link>
        </div>
        <nav className="flex items-center gap-4">
          {/* 👉 EDITED: Events link scrolls to #find-your-next-event */}
          <Link
            to="/"
            hash="find-your-next-event"
            onClick={handleEventsClick}
            className="link link-hover"
          >
            Events
          </Link>

          {/* 👉 ADDED: Dashboard link and UserButton shown when signed in */}
          {/* 👉 EDITED: Used Show when="signed-in" instead of SignedIn for @clerk/react Core 3 */}
          <Show when="signed-in">
            <Link to="/dashboard" className="link link-hover">
              Dashboard
            </Link>
            {/* 👉 EDITED: Removed afterSignOutUrl prop from UserButton for Clerk Core 3 */}
            <UserButton />
          </Show>

          {/* 👉 ADDED: Sign-in and Sign-up buttons shown when signed out */}
          {/* 👉 EDITED: Used Show when="signed-out" instead of SignedOut for @clerk/react Core 3 */}
          <Show when="signed-out">
            <SignInButton mode="modal">
              <button type="button" className="btn btn-ghost btn-sm">
                Sign In
              </button>
            </SignInButton>
            <SignUpButton mode="modal">
              <button type="button" className="btn btn-primary btn-sm">
                Sign Up
              </button>
            </SignUpButton>
          </Show>
        </nav>
      </header>

      {/* 👉 EDITED: Removed outer p-6 on main so full-page routes like event details stretch edge-to-edge */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* 👉 ADDED: Subtle shared footer for Eventora MVP navigation */}
      <footer className="border-t border-black/10 bg-[#141414] px-6 py-5 text-xs text-white/75">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 sm:flex-row">
          <p className="font-medium tracking-wide text-white">
            Eventora — Events &amp; Booking MVP
          </p>
          <div className="flex items-center gap-5">
            {/* 👉 EDITED: Footer Events link also scrolls to #find-your-next-event */}
            <Link
              to="/"
              hash="find-your-next-event"
              onClick={handleEventsClick}
              className="hover:text-white"
            >
              Events
            </Link>
            <Link to="/dashboard" className="hover:text-white">
              Dashboard
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}