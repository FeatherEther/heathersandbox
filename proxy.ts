import { clerkMiddleware } from "@clerk/nextjs/server";

// Makes the signed-in user available to every route. It protects nothing by
// itself: each private page calls `auth.protect()` (see app/dashboard/page.tsx).
export default clerkMiddleware({
  signInUrl: "/sign-in",
  signUpUrl: "/sign-up",
});

export const config = {
  matcher: [
    // Skip Next.js internals and static files, unless found in search params
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    // Always run for API routes
    "/(api|trpc)(.*)",
    // Always run for Clerk's own frontend API routes
    "/__clerk/(.*)",
  ],
};
