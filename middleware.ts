import { type NextRequest, NextResponse } from "next/server";
import { verifyAccessToken } from "./lib/auth";

const publicPaths = ["/auth/signin", "/auth/signup"];

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const isPublicPath = publicPaths.some(
    (path) => pathname === path || pathname.startsWith(`${path}/`),
  );

  if (isPublicPath) return NextResponse.next();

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

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
