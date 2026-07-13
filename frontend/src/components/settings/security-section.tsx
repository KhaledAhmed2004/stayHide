"use client";

import { useState, useEffect } from "react";
import { api } from "@/services/api";
import {
  ChevronRight,
  Clock,
  Compass,
  Eye,
  EyeOff,
  KeyRound,
  Laptop,
  LogOut,
  MapPin,
  Monitor,
  Network,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Tablet,
  CheckCircle2,
} from "lucide-react";
import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogMedia,
} from "@/components/ui/alert-dialog";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { SettingsRow, SettingsSection } from "./settings-section";
import { Enable2FAModal } from "./enable-2fa-modal";
import { Disable2FAModal } from "./disable-2fa-modal";
import {
  revokeAllOtherSessions,
  revokeSession,
  toggleTwoFactor,
} from "@/lib/mock/admin-profile";
import { useAdminProfile } from "@/hooks/use-admin-profile";
import { cn } from "@/lib/utils";
import type { AdminSession } from "@/lib/mock/admin-profile";

function deviceIcon(device: string): React.ElementType {
  const d = device.toLowerCase();
  if (d.includes("iphone") || d.includes("android")) return Smartphone;
  if (d.includes("ipad") || d.includes("tablet")) return Tablet;
  if (d.includes("mac") || d.includes("book")) return Laptop;
  return Monitor;
}

function relativeTime(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const min = Math.floor(diff / 60_000);
  const hr = Math.floor(min / 60);
  const day = Math.floor(hr / 24);
  if (min < 1) return "Active now";
  if (min < 60) return `${min}m ago`;
  if (hr < 24) return `${hr}h ago`;
  return `${day}d ago`;
}

export function SecuritySection() {
  const profile = useAdminProfile();
  const [sessions, setSessions] = useState<AdminSession[]>([]);
  const [loadingSessions, setLoadingSessions] = useState(true);

  const [revokeTarget, setRevokeTarget] = useState<AdminSession | null>(null);
  const [showSecureAccount, setShowSecureAccount] = useState(false);
  const [showEnable2FA, setShowEnable2FA] = useState(false);
  const [showDisable2FA, setShowDisable2FA] = useState(false);

  useEffect(() => {
    let mounted = true;
    api.get<{ data: { sessions: AdminSession[] } }>("/v1/users/me/sessions")
      .then((res) => {
        if (mounted) {
          setSessions(res.data.sessions);
          setLoadingSessions(false);
        }
      })
      .catch((err) => {
        console.error("Failed to fetch sessions", err);
        if (mounted) setLoadingSessions(false);
      });
    return () => { mounted = false; };
  }, []);

  const otherSessionsCount = sessions.filter((s) => !s.isCurrent).length;

  return (
    <>
      <SettingsSection
        id="security"
        title="Security"
        description="Protect your account with strong authentication and session control."
      >
      {/* Password */}
      <Card>
        <CardContent className="space-y-1 py-2">
          <div className="py-3">
            <SettingsRow
              label="Password"
              description="Last changed 3 months ago. Use a strong, unique password."
              control={<ChangePasswordButton />}
            />
          </div>
          <Separator />
          <div className="py-3">
            <SettingsRow
              label="Two-factor authentication"
              description={
                profile.twoFactorEnabled
                  ? "Authenticator app is active on your account."
                  : "Add an extra layer of security with an authenticator app."
              }
              control={
                <div className="flex items-center gap-3">
                  {profile.twoFactorEnabled && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                      <ShieldCheck className="size-3.5" />
                      Enabled
                    </span>
                  )}
                  <Switch
                    checked={profile.twoFactorEnabled}
                    onCheckedChange={(v) => {
                      if (v) {
                        setShowEnable2FA(true);
                      } else {
                        setShowDisable2FA(true);
                      }
                    }}
                    aria-label="Toggle two-factor authentication"
                  />
                </div>
              }
            />
          </div>
        </CardContent>
      </Card>

      {/* Active sessions */}
      <Card>
        <CardContent className="p-6">
          <div className="space-y-4">
            <div className="flex items-start sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-bold tracking-tight">Active sessions</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Devices currently signed in to your account.
                </p>
              </div>
            </div>

            <div className="space-y-3 mt-4">
              {sessions.map((s) => {
                const Icon = deviceIcon(s.device);
                const isMobile = s.device.toLowerCase().includes("iphone") || s.device.toLowerCase().includes("android");
                const isTablet = s.device.toLowerCase().includes("ipad") || s.device.toLowerCase().includes("tablet");

                let colorTheme = "bg-muted text-muted-foreground border-border";
                if (s.isCurrent) {
                  colorTheme = "bg-emerald-500/10 border-emerald-500/20 text-emerald-600 dark:text-emerald-400";
                } else if (isMobile) {
                  colorTheme = "bg-blue-500/10 border-blue-500/20 text-blue-600 dark:text-blue-400";
                } else if (isTablet) {
                  colorTheme = "bg-purple-500/10 border-purple-500/20 text-purple-600 dark:text-purple-400";
                } else {
                  colorTheme = "bg-slate-500/10 border-slate-500/20 text-slate-600 dark:text-slate-400";
                }

                return (
                  <div
                    key={s.id}
                    className={cn(
                      "flex flex-col sm:flex-row sm:items-center gap-5 p-5 rounded-xl border bg-card text-card-foreground shadow-sm transition-colors hover:border-foreground/20",
                      s.isCurrent ? "border-emerald-500/30" : "border-border/50"
                    )}
                  >
                    <div className="flex items-start gap-5 flex-1 min-w-0">
                      <div
                        className={cn(
                          "flex size-14 shrink-0 items-center justify-center rounded-2xl border",
                          colorTheme
                        )}
                      >
                        <Icon className="size-6" />
                      </div>
                      <div className="min-w-0 flex-1 space-y-1.5">
                        <div className="flex items-center gap-2">
                          <p className="truncate text-base font-bold text-foreground">
                            {s.device}
                          </p>
                          {s.isCurrent ? (
                            <Badge variant="outline" className="h-5 px-2 text-[10px] uppercase font-bold tracking-wider bg-emerald-500/10 text-emerald-700 border-emerald-500/20 dark:text-emerald-400 rounded-full gap-1">
                              <span className="size-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
                              This device
                            </Badge>
                          ) : (
                            <Badge variant="outline" className={cn("h-6 px-2.5 text-[11px] font-medium gap-1.5 rounded-md shrink-0", colorTheme)}>
                              <Clock className="size-3.5" />
                              {relativeTime(s.lastActiveAt)}
                            </Badge>
                          )}
                        </div>
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1.5">
                            <Compass className="size-3.5" />
                            {s.browser}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <MapPin className="size-3.5" />
                            {s.location}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <Network className="size-3.5" />
                            {s.ipAddress}
                          </span>
                        </div>

                      </div>
                    </div>

                    <div className="flex items-center justify-end gap-4 mt-4 sm:mt-0 ml-[76px] sm:ml-0 shrink-0">
                      {!s.isCurrent && (
                        <Button
                          variant="outline"
                          onClick={() => setRevokeTarget(s)}
                          className="h-9 px-4 text-xs font-semibold text-destructive border-destructive/20 hover:bg-destructive/10 hover:text-destructive transition-colors"
                        >
                          Sign out
                        </Button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl border border-border/50 bg-muted/20 mt-4">
              <div className="flex items-center gap-4">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400">
                  <ShieldCheck className="size-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-foreground">Don't recognize a session?</p>
                  <p className="text-xs text-muted-foreground mt-0.5">Sign out of all other devices and change your password for better security.</p>
                </div>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowSecureAccount(true)}
                className="shrink-0 h-9 px-4 text-xs font-semibold hover:bg-foreground hover:text-background transition-colors"
              >
                Secure your account
                <ChevronRight className="ml-1.5 size-3.5" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>



      {/* Revoke single session dialog */}
      <AlertDialog
        open={revokeTarget !== null}
        onOpenChange={(o) => !o && setRevokeTarget(null)}
      >
        <AlertDialogContent size="sm">
          <AlertDialogHeader>
            <AlertDialogMedia className="bg-destructive/10 text-destructive dark:bg-destructive/20 dark:text-destructive">
              <LogOut className="size-6" />
            </AlertDialogMedia>
            <AlertDialogTitle>Sign out this device?</AlertDialogTitle>
            <AlertDialogDescription>
              {revokeTarget && (
                <>
                  <span className="font-semibold">{revokeTarget.device}</span>{" "}
                  ({revokeTarget.browser}) will be signed out immediately.
                </>
              )}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={async () => {
                if (!revokeTarget || !revokeTarget.tokenId) return;
                try {
                  await api.delete(`/v1/users/me/sessions/${revokeTarget.tokenId}`);
                  toast.success("Session signed out");
                  setSessions(s => s.filter(session => session.tokenId !== revokeTarget.tokenId));
                  setRevokeTarget(null);
                } catch (err) {
                  console.error(err);
                  toast.error("Failed to sign out session");
                }
              }}
              className="bg-destructive hover:bg-destructive/90"
            >
              Sign out
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>



      {/* Secure Account dialog */}
      <AlertDialog open={showSecureAccount} onOpenChange={setShowSecureAccount}>
        <AlertDialogContent size="sm">
          <AlertDialogHeader>
            <AlertDialogMedia className="bg-blue-500/10 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400">
              <ShieldAlert className="size-6" />
            </AlertDialogMedia>
            <AlertDialogTitle>Secure Your Account</AlertDialogTitle>
            <AlertDialogDescription>
              This action will immediately sign out all other devices. After doing this, we strongly recommend changing your password.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="!flex justify-center sm:justify-center">
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={async () => {
                try {
                  const res = await api.delete<{ data: { accessToken: string } }>("/v1/users/me/sessions");
                  if (res.data?.accessToken) {
                    localStorage.setItem("accessToken", res.data.accessToken);
                  }
                  
                  const n = sessions.filter(s => !s.isCurrent).length;
                  toast.success(`${n} other session${n === 1 ? "" : "s"} signed out. Please change your password now.`);
                  setSessions(s => s.filter(session => session.isCurrent));
                  setShowSecureAccount(false);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                } catch (err) {
                  console.error(err);
                  toast.error("Failed to secure account");
                }
              }}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              Sign out other devices
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>


    </SettingsSection>
      <Enable2FAModal 
        open={showEnable2FA} 
        onOpenChange={setShowEnable2FA} 
        onSuccess={() => toggleTwoFactor(true)} 
      />
      <Disable2FAModal 
        open={showDisable2FA} 
        onOpenChange={setShowDisable2FA} 
        onSuccess={() => toggleTwoFactor(false)} 
      />
    </>
  );
}

function ChangePasswordButton() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNext, setShowNext] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [currentError, setCurrentError] = useState<string | undefined>();

  const reset = () => {
    setCurrent("");
    setNext("");
    setConfirm("");
    setShowCurrent(false);
    setShowNext(false);
    setShowConfirm(false);
    setCurrentError(undefined);
  };

  const hasMinLen = next.length >= 8;
  const hasUpper = /[A-Z]/.test(next);
  const hasLower = /[a-z]/.test(next);
  const hasNumber = /\d/.test(next);
  const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(next);
  
  const isStrong = hasMinLen && hasUpper && hasLower && hasNumber && hasSpecial;
  const passwordsMatch = next === confirm && next.length > 0;
  
  const confirmError = confirm.length > 0 && !passwordsMatch ? "Passwords do not match" : undefined;
  const confirmSuccess = passwordsMatch ? "Passwords match" : undefined;

  const handleCurrentChange = (val: string) => {
    setCurrent(val);
    if (currentError) setCurrentError(undefined);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!isStrong) {
      toast.error("Password does not meet all requirements");
      return;
    }
    if (!passwordsMatch) {
      toast.error("Passwords don't match");
      return;
    }
    setSubmitting(true);
    
    try {
      await api.post("/v1/auth/change-password", {
        currentPassword: current,
        newPassword: next
      });
      
      toast.success("Password updated successfully. Please log in again.");
      reset();
      setOpen(false);
      
      // Password change invalidates all sessions, including the current one.
      setTimeout(() => {
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
        localStorage.removeItem("user");
        window.location.href = "/login";
      }, 1500);
      
    } catch (err: any) {
      console.error(err);
      const currentPwError = err?.errorMessages?.find((e: any) => e.path === "currentPassword");
      if (currentPwError) {
        setCurrentError(currentPwError.message);
      } else {
        toast.error(err?.message || "Failed to change password");
      }
      setSubmitting(false);
    }
  };

  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>
        <KeyRound className="mr-1.5 size-3.5" />
        Change password
      </Button>
      <AlertDialog open={open} onOpenChange={setOpen}>
        <AlertDialogContent>
          <form onSubmit={handleSubmit}>
            <AlertDialogHeader>
              <AlertDialogTitle className="inline-flex items-center gap-2">
                <Shield className="size-4" />
                Change password
              </AlertDialogTitle>
              <AlertDialogDescription>
                Enter your current password and choose a new one.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <div className="space-y-3 py-3">
              <PasswordField
                id="current-pw"
                label="Current password"
                value={current}
                onChange={handleCurrentChange}
                show={showCurrent}
                toggleShow={() => setShowCurrent(!showCurrent)}
                error={currentError}
                autoFocus
              />
              <div className="space-y-1.5">
                <PasswordField
                  id="new-pw"
                  label="New password"
                  value={next}
                  onChange={setNext}
                  show={showNext}
                  toggleShow={() => setShowNext(!showNext)}
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                  {[
                    { met: hasMinLen, label: "8+ characters" },
                    { met: hasUpper, label: "Uppercase letter" },
                    { met: hasLower, label: "Lowercase letter" },
                    { met: hasNumber, label: "Number" },
                    { met: hasSpecial, label: "Special character" }
                  ].map((req, i) => (
                    <div key={i} className={cn("flex items-center gap-2 text-xs transition-colors duration-200", req.met ? "text-emerald-500 font-medium" : "text-muted-foreground")}>
                      {req.met ? <CheckCircle2 className="size-3.5" /> : <div className="size-3.5 rounded-full border border-current opacity-30" />}
                      {req.label}
                    </div>
                  ))}
                </div>
              </div>
              <PasswordField
                id="confirm-pw"
                label="Confirm new password"
                value={confirm}
                onChange={setConfirm}
                show={showConfirm}
                toggleShow={() => setShowConfirm(!showConfirm)}
                error={confirmError}
                success={confirmSuccess}
              />
            </div>
            <AlertDialogFooter>
              <AlertDialogCancel
                onClick={reset}
                type="button"
              >
                Cancel
              </AlertDialogCancel>
              <Button
                type="submit"
                disabled={
                  submitting || !current || !isStrong || !passwordsMatch
                }
              >
                {submitting ? "Updating..." : "Update password"}
              </Button>
            </AlertDialogFooter>
          </form>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}

function PasswordField({
  id,
  label,
  value,
  onChange,
  show,
  toggleShow,
  hint,
  autoFocus,
  hideToggle,
  error,
  success,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  show: boolean;
  toggleShow: () => void;
  hint?: string;
  autoFocus?: boolean;
  hideToggle?: boolean;
  error?: string;
  success?: string;
}) {
  return (
    <div>
      <Label htmlFor={id} className="text-xs font-semibold">
        {label}
      </Label>
      <div className="relative mt-1.5">
        <Input
          id={id}
          type={show ? "text" : "password"}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required
          autoFocus={autoFocus}
          className={cn(
            "pr-9 transition-colors",
            error && "border-destructive focus-visible:ring-destructive",
            success && "border-emerald-500/50 focus-visible:ring-emerald-500/50"
          )}
        />
        {!hideToggle && (
          <button
            type="button"
            onClick={toggleShow}
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-muted-foreground hover:text-foreground"
            aria-label={show ? "Hide password" : "Show password"}
          >
            {show ? <EyeOff className="size-3.5" /> : <Eye className="size-3.5" />}
          </button>
        )}
      </div>
      {error && <p className="mt-1.5 text-[11px] font-medium text-destructive">{error}</p>}
      {success && (
        <p className="mt-1.5 flex items-center gap-1.5 text-[11px] font-medium text-emerald-500">
          <CheckCircle2 className="size-3.5" />
          {success}
        </p>
      )}
      {!error && !success && hint && <p className="mt-1.5 text-[11px] text-muted-foreground">{hint}</p>}
    </div>
  );
}
