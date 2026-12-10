import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE } from "@/lib/auth-constants";

/**
 * First line of defence for /admin: requests without a session cookie never reach the admin pages.
 * This only checks that a cookie exists (the edge cannot query Postgres). The real authorization,
 * which validates the session against the database, runs in the admin layout and in every server action.
 */
export function middleware(req: NextRequest) {
  if (req.nextUrl.pathname === "/admin/login") return NextResponse.next();
  if (!req.cookies.has(SESSION_COOKIE)) {
    return NextResponse.redirect(new URL("/admin/login", req.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
