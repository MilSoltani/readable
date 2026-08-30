import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { usersRepository } from "@/repositories/users.repository";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const dbUser = await usersRepository.findUserById(user.sub);
  if (!dbUser) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }

  return NextResponse.json({
    name: dbUser.name,
    email: dbUser.email,
    isAdmin: user.isAdmin,
  });
}
