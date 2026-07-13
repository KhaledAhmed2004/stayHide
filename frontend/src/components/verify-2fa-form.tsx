"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Loader2, ShieldCheck, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
  InputOTPSeparator,
} from "@/components/ui/input-otp";
import { authService } from "@/services/auth.service";

interface Verify2FAFormProps extends React.ComponentProps<"form"> {
  tempToken: string;
}

export function Verify2FAForm({
  tempToken,
  className,
  ...props
}: Verify2FAFormProps) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [otp, setOtp] = useState("");
  const [backupCode, setBackupCode] = useState("");
  const [useBackup, setUseBackup] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const code = useBackup ? backupCode : otp;
    
    if (!code || (useBackup ? code.length === 0 : code.length < 6)) {
      setError(useBackup ? "Backup code is required" : "Please enter the 6-digit code");
      return;
    }

    setIsSubmitting(true);
    setError(null);
    try {
      const response = await authService.verify2FA(tempToken, code);
      
      if (response.success && response.data) {
        localStorage.setItem("accessToken", response.data.accessToken);
        localStorage.setItem("refreshToken", response.data.refreshToken);
        
        toast.success("Login verified successfully.");
        router.push("/");
      } else {
        setError("Invalid code. Please try again.");
      }
    } catch (error: any) {
      setError(error?.message || "An error occurred during verification");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className={cn("flex flex-col gap-6", className)}
      {...props}
    >
      <FieldGroup>
        <div className="flex flex-col items-center gap-1 text-center">
          <div className="flex size-12 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600 mb-2">
            <ShieldCheck className="size-6" />
          </div>
          <h1 className="text-2xl font-bold">Two-Factor Authentication</h1>
          <p className="text-sm text-balance text-muted-foreground">
            {useBackup 
              ? "Enter one of your backup codes to verify your identity."
              : "Enter the 6-digit code from your authenticator app."}
          </p>
        </div>

        <Field className="items-center">
          {useBackup ? (
            <div className="w-full">
              <FieldLabel htmlFor="backupCode">Backup Code</FieldLabel>
              <Input
                id="backupCode"
                value={backupCode}
                onChange={(e) => {
                  setBackupCode(e.target.value);
                  setError(null);
                }}
                placeholder="e.g. 8f9b2d3c"
                className={cn("mt-1.5", error && "border-destructive")}
                autoFocus
              />
            </div>
          ) : (
            <div className="flex flex-col items-center mt-2">
              <InputOTP
                maxLength={6}
                value={otp}
                onChange={(val) => {
                  setOtp(val);
                  setError(null);
                }}
                autoFocus
              >
                <InputOTPGroup>
                  <InputOTPSlot index={0} className="h-12 w-10 text-lg" />
                  <InputOTPSlot index={1} className="h-12 w-10 text-lg" />
                  <InputOTPSlot index={2} className="h-12 w-10 text-lg" />
                </InputOTPGroup>
                <InputOTPSeparator />
                <InputOTPGroup>
                  <InputOTPSlot index={3} className="h-12 w-10 text-lg" />
                  <InputOTPSlot index={4} className="h-12 w-10 text-lg" />
                  <InputOTPSlot index={5} className="h-12 w-10 text-lg" />
                </InputOTPGroup>
              </InputOTP>
            </div>
          )}
          
          {error && (
            <p className="flex items-center gap-1.5 text-sm text-destructive font-medium mt-3">
              <AlertCircle className="h-4 w-4" />
              {error}
            </p>
          )}
        </Field>

        <Field>
          <Button type="submit" disabled={isSubmitting || (useBackup ? !backupCode : otp.length < 6)} className="w-full">
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 size-4 animate-spin" />
                Verifying...
              </>
            ) : (
              "Verify"
            )}
          </Button>
        </Field>

        <div className="text-center mt-2">
          <button
            type="button"
            onClick={() => {
              setUseBackup(!useBackup);
              setError(null);
              setOtp("");
              setBackupCode("");
            }}
            className="text-sm text-muted-foreground underline-offset-4 hover:underline hover:text-foreground"
          >
            {useBackup ? "Use authenticator app instead" : "Use a backup code instead"}
          </button>
        </div>
      </FieldGroup>
    </form>
  );
}
