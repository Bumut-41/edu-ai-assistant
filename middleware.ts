import { auth } from "@/auth";
import { NextResponse } from "next/server";

const allowedDomain = process.env.ALLOWED_EMAIL_DOMAIN ?? "eren.k12.tr";

export default auth((request) => {
  const { pathname } = request.nextUrl;
  const isLoggedIn = !!request.auth;
  const isAuthRoute = pathname.startsWith("/giris");
  const isAuthApi = pathname.startsWith("/api/auth");

  if (isAuthApi) {
    return NextResponse.next();
  }

  if (!isLoggedIn && !isAuthRoute) {
    const signInUrl = new URL("/giris", request.nextUrl.origin);
    signInUrl.searchParams.set("callbackUrl", request.nextUrl.pathname);
    return NextResponse.redirect(signInUrl);
  }

  if (isLoggedIn) {
    const email = request.auth?.user?.email?.toLowerCase() ?? "";
    const isAllowed = email.endsWith(`@${allowedDomain.toLowerCase()}`);

    if (!isAllowed) {
      const signInUrl = new URL("/giris", request.nextUrl.origin);
      signInUrl.searchParams.set("error", "AccessDenied");
      return NextResponse.redirect(signInUrl);
    }
  }

  if (isLoggedIn && isAuthRoute) {
    return NextResponse.redirect(new URL("/", request.nextUrl.origin));
  }

  return NextResponse.next();
});

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
