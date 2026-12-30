import { NextResponse } from "next/server";

export function proxy(request) {
  const { pathname } = request.nextUrl;

  // Admin area (login page chhod kar)
  if (pathname.startsWith("/admin") && pathname !== "/admin/login") {
    if (!request.cookies.get("made_furni_session")) {
      return NextResponse.redirect(new URL("/admin/login", request.url));
    }
  }

  // Customer area (login aur register chhod kar)
  const publicAccountPages = ["/account/login", "/account/register"];
  if (pathname.startsWith("/account") && !publicAccountPages.includes(pathname)) {
    if (!request.cookies.get("made_furni_customer_session")) {
      return NextResponse.redirect(new URL("/account/login", request.url));
    }
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/account/:path*"],
};