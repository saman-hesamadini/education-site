import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
export const runtime = "nodejs";

export function middleware(req) {
  const accessToken = req.cookies.get("accessToken")?.value;

  const pathname = req.nextUrl.pathname;

  if (pathname == "/auth") {
    if (accessToken) {
      try {
        const payload = jwt.verify(
          accessToken,
          process.env.ACCESS_TOKEN_SECRET,
        );
        const redirectTo =
          payload.role == "user" ? "/profile" : "/admin/dashboard";
        return NextResponse.redirect(new URL(redirectTo, req.url));
      } catch (err) {
        return NextResponse.next();
      }
    }
    return NextResponse.next();
  }

  if (!accessToken) {
    return NextResponse.redirect(new URL("/auth", req.url));
  }

  try {
    jwt.verify(accessToken, process.env.ACCESS_TOKEN_SECRET);
    return NextResponse.next();
  } catch (err) {
    return NextResponse.redirect(new URL("/auth", req.url));
  }
}

export const config = {
  matcher: ["/profile/:path*", "/admin/:path*" , '/auth'],
};
