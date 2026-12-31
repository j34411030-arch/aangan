import { clerkMiddleware } from "@clerk/nextjs/server";

// Protect all routes by default, but you can customize this later
export default clerkMiddleware();

export const config = {
  matcher: [
    // Skip Next.js internals and static files
    "/((?!.*\\..*|_next).*)",
    // Always run for API routes
    "/",
    "/(api|trpc)(.*)",
  ],
};