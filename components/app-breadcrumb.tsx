"use client";

import { usePathname } from "next/navigation";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
} from "@/components/ui/breadcrumb";

const labels: Record<string, string> = {
  "/": "Dashboard",
  "/auth/signin": "Sign In",
  "/auth/signup": "Sign Up",
  "/auth/forgot-password": "Forgot Password",
  "/auth/reset-password": "Reset Password",
  "/profile": "Profile",
  "/users": "Users",
  "/feeds": "Feeds",
};

export function AppBreadcrumb() {
  const pathname = usePathname();

  const segments = pathname.split("/").filter(Boolean);
  const route = "/" + segments.slice(0, 2).join("/");

  const label = labels[route] ?? "Page";

  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbPage>{label}</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}
