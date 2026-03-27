import { Suspense } from "react";
import NewPasswordForm from "@/app/components/auth/new-password-form";

export const metadata = {
  title: "Set New Password | WebBotly",
  description: "Set a new password to recover your account.",
};

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
      <NewPasswordForm />
    </Suspense>
  );
}
