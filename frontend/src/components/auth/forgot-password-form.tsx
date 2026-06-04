"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
  ShieldCheck,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";

type Step = "email" | "otp" | "reset" | "done";

const RESEND_COOLDOWN = 30; // seconds
const MOCK_OTP = "123456"; // any 6-digit code accepted for demo; `123456` shown in hint

const PASSWORD_RULES = [
  { label: "At least 8 characters", test: (s: string) => s.length >= 8 },
  { label: "One uppercase letter", test: (s: string) => /[A-Z]/.test(s) },
  { label: "One number", test: (s: string) => /\d/.test(s) },
];

export function ForgotPasswordForm({ className }: { className?: string }) {
  const router = useRouter();
  const [step, setStep] = useState<Step>("email");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [otpError, setOtpError] = useState<string | null>(null);
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [resendIn, setResendIn] = useState(0);

  // Countdown for resend cooldown
  useEffect(() => {
    if (resendIn <= 0) return;
    const id = setInterval(() => setResendIn((s) => s - 1), 1000);
    return () => clearInterval(id);
  }, [resendIn]);

  const passwordChecks = useMemo(
    () => PASSWORD_RULES.map((r) => ({ ...r, passed: r.test(password) })),
    [password]
  );
  const passwordValid = passwordChecks.every((r) => r.passed);
  const passwordsMatch = confirm.length > 0 && password === confirm;
  const maskedEmail = useMemo(() => maskEmail(email), [email]);

  /* ── Step 1: email ── */
  const handleEmailSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim()) {
      toast.error("Email is required");
      return;
    }
    setIsSubmitting(true);
    await new Promise((r) => setTimeout(r, 500));
    setIsSubmitting(false);
    setResendIn(RESEND_COOLDOWN);
    setStep("otp");
    toast.success(`OTP sent to ${email}`);
  };

  const handleResend = async () => {
    if (resendIn > 0) return;
    setIsSubmitting(true);
    await new Promise((r) => setTimeout(r, 500));
    setIsSubmitting(false);
    setResendIn(RESEND_COOLDOWN);
    setOtpError(null);
    toast.success(`New OTP sent to ${email}`);
  };

  /* ── Step 2: OTP verify ── */
  const handleOtpSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (otp.length !== 6) {
      setOtpError("Enter the full 6-digit code");
      return;
    }
    setIsSubmitting(true);
    await new Promise((r) => setTimeout(r, 500));
    setIsSubmitting(false);
    if (otp !== MOCK_OTP) {
      setOtpError("Invalid or expired code. Try again.");
      setOtp("");
      return;
    }
    setOtpError(null);
    setStep("reset");
  };

  /* ── Step 3: reset password ── */
  const handleResetSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!passwordValid) {
      toast.error("Password does not meet requirements");
      return;
    }
    if (password !== confirm) {
      toast.error("Passwords do not match");
      return;
    }
    setIsSubmitting(true);
    await new Promise((r) => setTimeout(r, 600));
    setIsSubmitting(false);
    setStep("done");
  };

  /* ── UI ── */
  if (step === "email") {
    return (
      <form
        onSubmit={handleEmailSubmit}
        className={cn("flex flex-col gap-6", className)}
      >
        <FieldGroup>
          <div className="flex flex-col items-center gap-1 text-center">
            <h1 className="text-2xl font-bold">Forgot your password?</h1>
            <p className="text-sm text-balance text-muted-foreground">
              No worries. Enter your email and we&apos;ll send you a 6-digit
              verification code.
            </p>
          </div>
          <Field>
            <FieldLabel htmlFor="email">Email</FieldLabel>
            <Input
              id="email"
              name="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              autoComplete="email"
              required
            />
          </Field>
          <Field>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 size-4 animate-spin" />
                  Sending code...
                </>
              ) : (
                "Send verification code"
              )}
            </Button>
            <FieldDescription className="text-center">
              Remember your password?{" "}
              <Link href="/login" className="underline underline-offset-4">
                Back to login
              </Link>
            </FieldDescription>
          </Field>
        </FieldGroup>
      </form>
    );
  }

  if (step === "otp") {
    return (
      <form
        onSubmit={handleOtpSubmit}
        className={cn("flex flex-col gap-6", className)}
      >
        <FieldGroup>
          <div className="flex flex-col items-center gap-3 text-center">
            <div className="flex size-12 items-center justify-center rounded-full bg-primary/10">
              <ShieldCheck className="size-6 text-primary" />
            </div>
            <h1 className="text-2xl font-bold">Enter verification code</h1>
            <p className="text-sm text-balance text-muted-foreground">
              We sent a 6-digit code to{" "}
              <span className="font-medium text-foreground">{maskedEmail}</span>
              . It expires in 10 minutes.
            </p>
          </div>

          <Field>
            <div className="flex justify-center">
              <InputOTP
                maxLength={6}
                value={otp}
                onChange={(v) => {
                  setOtp(v);
                  setOtpError(null);
                }}
                aria-invalid={!!otpError}
                autoFocus
              >
                <InputOTPGroup className="gap-2">
                  {[0, 1, 2, 3, 4, 5].map((i) => (
                    <InputOTPSlot
                      key={i}
                      index={i}
                      className="size-11 rounded-md border text-base font-medium"
                    />
                  ))}
                </InputOTPGroup>
              </InputOTP>
            </div>
            {otpError ? (
              <p className="text-center text-xs text-destructive">{otpError}</p>
            ) : (
              <p className="text-center text-xs text-muted-foreground">
                Demo code: <span className="font-mono font-medium">123456</span>
              </p>
            )}
          </Field>

          <Field>
            <Button type="submit" disabled={isSubmitting || otp.length !== 6}>
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 size-4 animate-spin" />
                  Verifying...
                </>
              ) : (
                "Verify code"
              )}
            </Button>
            <FieldDescription className="text-center">
              Didn&apos;t receive it?{" "}
              <button
                type="button"
                onClick={handleResend}
                disabled={resendIn > 0 || isSubmitting}
                className="underline underline-offset-4 hover:text-foreground disabled:cursor-not-allowed disabled:no-underline disabled:opacity-60"
              >
                {resendIn > 0 ? `Resend in ${resendIn}s` : "Resend code"}
              </button>
            </FieldDescription>
          </Field>
        </FieldGroup>

        <button
          type="button"
          onClick={() => {
            setStep("email");
            setOtp("");
            setOtpError(null);
          }}
          className="inline-flex items-center justify-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-3.5" />
          Use a different email
        </button>
      </form>
    );
  }

  if (step === "reset") {
    return (
      <form
        onSubmit={handleResetSubmit}
        className={cn("flex flex-col gap-6", className)}
      >
        <FieldGroup>
          <div className="flex flex-col items-center gap-1 text-center">
            <h1 className="text-2xl font-bold">Set a new password</h1>
            <p className="text-sm text-balance text-muted-foreground">
              Choose a strong password you haven&apos;t used before.
            </p>
          </div>

          <Field>
            <FieldLabel htmlFor="new-password">New password</FieldLabel>
            <div className="relative">
              <Input
                id="new-password"
                name="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="new-password"
                required
                className="pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  <EyeOff className="size-4" />
                ) : (
                  <Eye className="size-4" />
                )}
              </button>
            </div>
            {password.length > 0 && (
              <ul className="mt-1 space-y-1 text-xs">
                {passwordChecks.map((rule) => (
                  <li
                    key={rule.label}
                    className={cn(
                      "flex items-center gap-1.5",
                      rule.passed
                        ? "text-emerald-600 dark:text-emerald-400"
                        : "text-muted-foreground"
                    )}
                  >
                    {rule.passed ? (
                      <Check className="size-3.5" />
                    ) : (
                      <X className="size-3.5" />
                    )}
                    {rule.label}
                  </li>
                ))}
              </ul>
            )}
          </Field>

          <Field>
            <FieldLabel htmlFor="confirm-password">Confirm password</FieldLabel>
            <Input
              id="confirm-password"
              name="confirm"
              type={showPassword ? "text" : "password"}
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              autoComplete="new-password"
              required
              aria-invalid={confirm.length > 0 && !passwordsMatch}
            />
            {confirm.length > 0 && !passwordsMatch && (
              <p className="text-xs text-destructive">Passwords do not match</p>
            )}
          </Field>

          <Field>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 size-4 animate-spin" />
                  Updating password...
                </>
              ) : (
                "Reset password"
              )}
            </Button>
          </Field>
        </FieldGroup>
      </form>
    );
  }

  // step === "done"
  return (
    <div className={cn("flex flex-col gap-6", className)}>
      <div className="flex flex-col items-center gap-3 text-center">
        <div className="flex size-12 items-center justify-center rounded-full bg-emerald-500/10">
          <CheckCircle2 className="size-6 text-emerald-600 dark:text-emerald-400" />
        </div>
        <h1 className="text-2xl font-bold">Password updated</h1>
        <p className="text-sm text-balance text-muted-foreground">
          Your password has been reset. Log in with your new credentials to
          continue.
        </p>
      </div>
      <FieldGroup>
        <Field>
          <Button type="button" onClick={() => router.push("/login")}>
            Continue to login
          </Button>
        </Field>
      </FieldGroup>
    </div>
  );
}

function maskEmail(email: string): string {
  if (!email.includes("@")) return email;
  const [user, domain] = email.split("@");
  const visible = user.slice(0, 2);
  const masked = "*".repeat(Math.max(user.length - 2, 1));
  return `${visible}${masked}@${domain}`;
}
