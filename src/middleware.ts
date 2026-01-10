import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });

  const isLoggedIn = !!token;
  const isAdmin = token?.role === "ADMIN";

  // API маршруты (кроме защищённых)
  const isProtectedApiRoute =
    pathname.startsWith("/api/v1") &&
    !pathname.startsWith("/api/v1/public");

  // Auth маршруты
  const isAuthRoute = pathname === "/login" || pathname === "/register";

  // Dashboard маршруты
  const isDashboardRoute = pathname.startsWith("/dashboard");

  // Admin маршруты
  const isAdminRoute = pathname.startsWith("/admin");

  // Если пользователь авторизован и пытается зайти на login/register
  if (isLoggedIn && isAuthRoute) {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }

  // Защита dashboard
  if (isDashboardRoute && !isLoggedIn) {
    const callbackUrl = encodeURIComponent(pathname);
    return NextResponse.redirect(new URL(`/login?callbackUrl=${callbackUrl}`, req.url));
  }

  // Защита admin (только для админов)
  if (isAdminRoute) {
    if (!isLoggedIn) {
      return NextResponse.redirect(new URL("/login", req.url));
    }
    if (!isAdmin) {
      return NextResponse.redirect(new URL("/dashboard", req.url));
    }
  }

  // Защита API
  if (isProtectedApiRoute && !isLoggedIn) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|images|.*\\..*).*)"],
};
