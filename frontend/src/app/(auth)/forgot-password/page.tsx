import { AuthShell } from "@/components/auth/auth-shell";
import { ForgotPasswordForm } from "@/components/auth/forgot-password-form";

export default function ForgotPasswordPage() {
  return (
    <AuthShell
      quote={{
        text: "Security and speed shouldn't be a tradeoff. Our reset flow gets you back to work in under a minute.",
        author: "Workspace security",
      }}
    >
      <ForgotPasswordForm />
    </AuthShell>
  );
}
