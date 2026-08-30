import type { Metadata } from "next";
import ConfirmEmailForm from "./confirm-Email-form";

export const metadata: Metadata = {
  title: "Confirm Email",
};

export default function ConfirmEmailPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  return <ConfirmEmailForm params={params} />;
}
