"use server";

import crypto from "node:crypto";
import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { env } from "@/lib/env";
import { mailer } from "@/lib/mailer";
import { usersRepository } from "@/repositories/users.repository";
import { updateEmailSchema } from "@/schemas/auth.schema";

export async function updateEmailAction(
  _prevState: { success: boolean; message: string } | null,
  formData: FormData,
): Promise<{ success: boolean; message: string }> {
  const user = await getCurrentUser();
  if (!user || typeof user.sub !== "string") redirect("/auth/signin");

  const currentPassword = formData.get("currentPassword") as string;
  const newEmail = formData.get("newEmail") as string;

  const parsedData = updateEmailSchema.safeParse({
    currentPassword,
    newEmail,
  });

  if (!parsedData.success) {
    return {
      success: false,
      message: "Invalid data",
    };
  }

  const dbUser = await usersRepository.findUserById(user.sub);
  if (!dbUser) {
    return {
      success: false,
      message: "User not found",
    };
  }

  const isValidPassword = await bcrypt.compare(
    parsedData.data.currentPassword,
    dbUser.password,
  );

  if (!isValidPassword) {
    return {
      success: false,
      message: "Current password is incorrect",
    };
  }

  if (parsedData.data.newEmail === dbUser.email) {
    return {
      success: false,
      message: "New email must be different from current email",
    };
  }

  const existingUser = await usersRepository.findUserByEmail(
    parsedData.data.newEmail,
  );
  if (existingUser) {
    return {
      success: false,
      message: "Email already in use",
    };
  }

  const token = crypto.randomBytes(32).toString("hex");
  const expires = new Date(Date.now() + 1000 * 60 * 60);

  await usersRepository.setEmailConfirmToken(
    dbUser.id,
    parsedData.data.newEmail,
    token,
    expires,
  );

  const confirmUrl = `http://localhost:3000/auth/confirm-email/${token}`;

  await mailer.sendMail({
    from: env.SMTP_FROM,
    to: parsedData.data.newEmail,
    subject: "Confirm Email Change",
    html: `<p>Click <a href="${confirmUrl}">here</a> to confirm your email change. This link expires in 1 hour.</p>`,
  });

  return {
    success: true,
    message: "Confirmation email sent to new address",
  };
}
