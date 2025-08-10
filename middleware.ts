// middleware.ts
import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// ✅ Unified middleware that handles both auth and admin role check
export default withAuth(
  async function middleware(req: NextRequest) {
    const token = req.nextauth?.token;
    const isAdminRoute = req.nextUrl.pathname.startsWith("/admin");

    if (isAdminRoute && token?.role !== "admin") {
      return NextResponse.redirect(new URL("/unauthorized", req.url));
    }

    return NextResponse.next();
  },
  {
    pages: {
      signIn: "/signin", // Redirect unauthenticated users here
    },
  }
);

// ✅ Routes that require auth (and optionally role check)
export const config = {
  matcher: [
    "/dashboard",
    "/admin/:path*",
    "/api/admin/:path*",
    "/profile",
    "/messages",
    "/gallery",
  ],
};
