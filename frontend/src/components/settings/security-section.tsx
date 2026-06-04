"use client";

import { useState } from "react";
import {
  Eye,
  EyeOff,
  KeyRound,
  Laptop,
  LogOut,
  Monitor,
  Shield,
  ShieldCheck,
  Smartphone,
  Tablet,
  Trash2,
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
} from "@/components/ui/alert-dialog";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { SettingsRow, SettingsSection } from "./settings-section";
import {
  revokeAllOtherSessions,
  revokeSession,
  toggleTwoFactor,
} from "@/lib/mock/admin-profile";
import {
  useAdminProfile,
  useAdminSessions,
} from "@/hooks/use-admin-profile";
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
  const sessions = useAdminSessions();

  const [revokeTarget, setRevokeTarget] = useState<AdminSession | null>(null);
  const [showRevokeAll, setShowRevokeAll] = useState(false);
  const [showDanger, setShowDanger] = useState(false);

  const otherSessionsCount = sessions.filter((s) => !s.isCurrent).length;

  return (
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
                      toggleTwoFactor(v);
                      toast.success(
                        v
                          ? "Two-factor authentication enabled"
                          : "Two-factor authentication disabled"
                      );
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
        <CardContent className="p-0">
          <div className="flex items-center justify-between border-b px-5 py-3">
            <div>
              <p className="text-sm font-semibold">Active sessions</p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                Devices currently signed in to your account.
              </p>
            </div>
            {otherSessionsCount > 0 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowRevokeAll(true)}
                className="text-destructive hover:bg-destructive/10 hover:text-destructive"
              >
                <LogOut className="mr-1.5 size-3.5" />
                Sign out all
              </Button>
            )}
          </div>
          <ul className="divide-y divide-border">
            {sessions.map((s) => {
              const Icon = deviceIcon(s.device);
              return (
                <li
                  key={s.id}
                  className="flex items-center gap-4 px-5 py-3.5"
                >
                  <div
                    className={cn(
                      "flex size-9 items-center justify-center rounded-lg",
                      s.isCurrent
                        ? "bg-primary/15 text-primary"
                        : "bg-muted text-muted-foreground"
                    )}
                  >
                    <Icon className="size-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <p className="truncate text-sm font-semibold">
                        {s.device}
                      </p>
                      {s.isCurrent && (
                        <span className="rounded-full bg-emerald-500/10 px-1.5 py-0.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-400">
                          THIS DEVICE
                        </span>
                      )}
                    </div>
                    <p className="truncate text-xs text-muted-foreground">
                      {s.browser} · {s.location} · {s.ipAddress}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-medium">
                      {relativeTime(s.lastActiveAt)}
                    </p>
                    {!s.isCurrent && (
                      <button
                        onClick={() => setRevokeTarget(s)}
                        className="mt-0.5 text-[11px] font-semibold text-destructive hover:underline"
                      >
                        Sign out
                      </button>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </CardContent>
      </Card>

      {/* Danger zone */}
      <Card className="border-destructive/30">
        <CardContent className="space-y-1 py-2">
          <div className="py-3">
            <SettingsRow
              label="Delete account"
              description="Permanently remove your account and all associated data. This cannot be undone."
              control={
                <Button
                  variant="outline"
                  className="border-destructive/40 text-destructive hover:bg-destructive/10 hover:text-destructive"
                  onClick={() => setShowDanger(true)}
                >
                  <Trash2 className="mr-1.5 size-3.5" />
                  Delete account
                </Button>
              }
            />
          </div>
        </CardContent>
      </Card>

      {/* Revoke single session dialog */}
      <AlertDialog
        open={revokeTarget !== null}
        onOpenChange={(o) => !o && setRevokeTarget(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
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
              onClick={() => {
                if (!revokeTarget) return;
                const ok = revokeSession(revokeTarget.id);
                if (ok) toast.success("Session signed out");
                setRevokeTarget(null);
              }}
              className="bg-destructive hover:bg-destructive/90"
            >
              Sign out
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Revoke all dialog */}
      <AlertDialog open={showRevokeAll} onOpenChange={setShowRevokeAll}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Sign out all other devices?</AlertDialogTitle>
            <AlertDialogDescription>
              {otherSessionsCount} device{otherSessionsCount === 1 ? "" : "s"}{" "}
              will be signed out immediately. Your current session will remain
              active.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                const n = revokeAllOtherSessions();
                toast.success(`${n} session${n === 1 ? "" : "s"} signed out`);
                setShowRevokeAll(false);
              }}
              className="bg-destructive hover:bg-destructive/90"
            >
              Sign out all
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Danger zone dialog */}
      <AlertDialog open={showDanger} onOpenChange={setShowDanger}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete account permanently?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. All your data, settings, and history
              will be permanently removed.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                toast.info("Account deletion not available in demo mode");
                setShowDanger(false);
              }}
              className="bg-destructive hover:bg-destructive/90"
            >
              I understand, delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </SettingsSection>
  );
}

function ChangePasswordButton() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNext, setShowNext] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const reset = () => {
    setCurrent("");
    setNext("");
    setConfirm("");
    setShowCurrent(false);
    setShowNext(false);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (next.length < 8) {
      toast.error("Password must be at least 8 characters");
      return;
    }
    if (next !== confirm) {
      toast.error("Passwords don't match");
      return;
    }
    setSubmitting(true);
    setTimeout(() => {
      toast.success("Password updated");
      setSubmitting(false);
      reset();
      setOpen(false);
    }, 600);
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
                onChange={setCurrent}
                show={showCurrent}
                toggleShow={() => setShowCurrent(!showCurrent)}
                autoFocus
              />
              <PasswordField
                id="new-pw"
                label="New password"
                value={next}
                onChange={setNext}
                show={showNext}
                toggleShow={() => setShowNext(!showNext)}
                hint="At least 8 characters"
              />
              <PasswordField
                id="confirm-pw"
                label="Confirm new password"
                value={confirm}
                onChange={setConfirm}
                show={showNext}
                toggleShow={() => setShowNext(!showNext)}
                hideToggle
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
                  submitting || !current || !next || !confirm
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
          className="pr-9"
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
      {hint && <p className="mt-1 text-[11px] text-muted-foreground">{hint}</p>}
    </div>
  );
}
