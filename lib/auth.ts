import { type JWTPayload, jwtVerify, SignJWT } from "jose";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { env } from "./env";

const secretKey = env.JWT_SECRET;
const key = new TextEncoder().encode(secretKey);

export interface UserJWTPayload extends JWTPayload {
  sub: string;
  email: string;
  name?: string;
  isAdmin: boolean;
}

export async function generateAccessToken(
  payload: JWTPayload,
): Promise<string> {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("8h")
    .sign(key);
}

export async function verifyAccessToken(
  token: string,
): Promise<UserJWTPayload | null> {
  try {
    const verified = await jwtVerify(token, key);
    return verified.payload as UserJWTPayload;
  } catch {
    return null;
  }
}

export async function getTokenFromCookies(): Promise<string | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get("accessToken");
  return token?.value || null;
}

export async function getCurrentUser(): Promise<UserJWTPayload | null> {
  const token = await getTokenFromCookies();
  if (!token) return null;

  return verifyAccessToken(token);
}

export async function requireAdmin(): Promise<UserJWTPayload> {
  const user = await getCurrentUser();
  if (!user || !user.isAdmin) {
    redirect("/auth/signin");
  }
  return user;
}

export async function requireAuth(): Promise<UserJWTPayload> {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/auth/signin");
  }
  return user;
}

export async function setAuthCookies(accessToken: string) {
  const cookieStore = await cookies();

  cookieStore.set("accessToken", accessToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 8, // 8 hours
    path: "/",
  });
}

export async function clearAuthCookies() {
  const cookieStore = await cookies();
  cookieStore.delete("accessToken");
}
