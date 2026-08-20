import NextAuth from "next-auth";
import { NextResponse } from "next/server";
import { authConfig } from "./auth.config";
import { ADMIN_EMAIL } from "@/lib/constants";

const { auth } = NextAuth(authConfig);

export default auth((req) => {
  const isOnAdmin = req.nextUrl.pathname.startsWith("/admin");
  const isAdmin = req.auth?.user?.role === "ADMIN" || req.auth?.user?.email === ADMIN_EMAIL;

  if (isOnAdmin) {
    if (!req.auth?.user) {
      return NextResponse.redirect(new URL("/signin", req.url));
    }
    if (!isAdmin) {
      return NextResponse.redirect(new URL("/", req.url));
    }
  }
});

export const config = {
  matcher: ["/admin/:path*"],
};
