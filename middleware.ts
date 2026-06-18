import { auth } from "@/auth";
import { NextResponse } from "next/server";

const allowedDomain = (process.env.ALLOWED_EMAIL_DOMAIN ?? "eren.k12.tr").trim().toLowerCase();

function isAllowedEmail(email: string) {
  return email.toLowerCase().endsWith(`@${allowedDomain}`);
}

export default auth((request) => {
  const { pathname, searchParams } = request.nextUrl;
  const isLoggedIn = !!request.auth;
  const isAuthRoute = pathname.startsWith("/giris");
  const isAuthApi = pathname.startsWith("/api/auth");
  const isAccessDeniedPage =
    isAuthRoute && searchParams.get("error") === "AccessDenied";

  if (isAuthApi) {
    return NextResponse.next();
  }

  if (!isLoggedIn && !isAuthRoute) {
    const signInUrl = new URL("/giris", request.nextUrl.origin);
    signInUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(signInUrl);
  }

  if (isLoggedIn) {
    const email = request.auth?.user?.email?.trim() ?? "";

    if (!email || !isAllowedEmail(email)) {
      if (isAccessDeniedPage) {
        return NextResponse.next();
      }

      const signInUrl = new URL("/giris", request.nextUrl.origin);
      signInUrl.searchParams.set("error", "AccessDenied");
      return NextResponse.redirect(signInUrl);
    }
  }

  if (isLoggedIn && isAuthRoute && !isAccessDeniedPage) {
    return NextResponse.redirect(new URL("/", request.nextUrl.origin));
  }

  return NextResponse.next();
});

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
