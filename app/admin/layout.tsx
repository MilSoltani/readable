import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { usersRepository } from "@/repositories/users.repository";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/auth/signin");
  }

  const dbUser = await usersRepository.findUserById(user.sub);

  if (!dbUser?.isAdmin) {
    redirect("/");
  }

  return children;
}
