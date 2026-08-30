import { type NextRequest, NextResponse } from "next/server";
import { verifyAccessToken } from "./lib/auth";

const publicPaths = ["/auth/signin", "/auth/signup", "/auth/forgot-password"];
const adminPaths = ["/admin"];

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const isPublicPath = publicPaths.some(
    (path) => pathname === path || pathname.startsWith(`${path}/`),
  );

  if (isPublicPath) {
    const token = request.cookies.get("accessToken")?.value;

    if (token) {
      const user = await verifyAccessToken(token);
      if (user) return NextResponse.redirect(new URL("/", request.url));
    }

    return NextResponse.next();
  }

  const isAdminPath = adminPaths.some((path) => pathname.startsWith(path));

  const token = request.cookies.get("accessToken")?.value;

  if (!token)
    return NextResponse.redirect(new URL("/auth/signin", request.url));

  const user = await verifyAccessToken(token);

  if (!user) {
    const response = NextResponse.redirect(
      new URL("/auth/signin", request.url),
    );

    response.cookies.delete("accessToken");

    return response;
  }

  if (isAdminPath && !user.isAdmin) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|api/).*)"],
};
