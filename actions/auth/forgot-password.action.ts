"use server";

import crypto from "crypto";
import { env } from "@/lib/env";
import { mailer } from "@/lib/mailer";
import { usersRepository } from "@/repositories/users.repository";
import { forgotPasswordSchema } from "@/schemas/auth.schema";

export async function forgotPasswordAction(
  _prevState: { success: boolean; message: string } | null,
  formData: FormData,
): Promise<{ success: boolean; message: string }> {
  const email = formData.get("email") as string;

  const parsedData = forgotPasswordSchema.safeParse({ email });

  if (!parsedData.success) {
    return {
      success: false,
      message: "Invalid email format",
    };
  }

  const user = await usersRepository.findUserByEmail(parsedData.data.email);

  if (!user) {
    return {
      success: true,
      message: "If an account exists, a reset link has been sent",
    };
  }

  const token = crypto.randomBytes(32).toString("hex");
  const expires = new Date(Date.now() + 1000 * 60 * 60);

  await usersRepository.setResetToken(user.email, token, expires);

  const resetUrl = `http://localhost:3000/auth/reset-password/${token}`;

  await mailer.sendMail({
    from: env.SMTP_FROM,
    to: user.email,
    subject: "Password Reset",
    html: `<p>Click <a href="${resetUrl}">here</a> to reset your password. This link expires in 1 hour.</p>`,
  });

  return {
    success: true,
    message: "If an account exists, a reset link has been sent",
  };
}
