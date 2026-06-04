import { AuthShell } from "@/components/auth/auth-shell";
import { SignupForm } from "@/components/auth/signup-form";

export default function SignupPage() {
  return (
    <AuthShell
      quote={{
        text: "One workspace for every project, member, and decision. Get your team aligned on day one.",
        author: "Team onboarding",
      }}
    >
      <SignupForm />
    </AuthShell>
  );
}
