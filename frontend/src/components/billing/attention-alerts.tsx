"use client";

import { AlertTriangle, Clock, Mail, RotateCcw } from "lucide-react";
import { toast } from "sonner";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { retryPayment } from "@/lib/mock/billing";
import type { CustomerSubscription } from "@/types";

interface AttentionAlertsProps {
  subscriptions: CustomerSubscription[];
  onSelect?: (sub: CustomerSubscription) => void;
}

function daysFromNow(iso: string | null): number {
  if (!iso) return 0;
  return Math.round(
    (new Date(iso).getTime() - Date.now()) / (24 * 60 * 60 * 1000)
  );
}

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((p) => p[0])
    .filter(Boolean)
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

export function AttentionAlerts({
  subscriptions,
  onSelect,
}: AttentionAlertsProps) {
  const pastDue = subscriptions
    .filter((s) => s.status === "past_due")
    .sort((a, b) => b.paymentRetryCount - a.paymentRetryCount)
    .slice(0, 4);

  const trialsEndingSoon = subscriptions
    .filter((s) => {
      if (s.status !== "trialing" || !s.trialEndsAt) return false;
      const d = daysFromNow(s.trialEndsAt);
      return d >= 0 && d <= 7;
    })
    .sort(
      (a, b) =>
        new Date(a.trialEndsAt!).getTime() - new Date(b.trialEndsAt!).getTime()
    )
    .slice(0, 4);

  if (pastDue.length === 0 && trialsEndingSoon.length === 0) return null;

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {pastDue.length > 0 && (
        <Card className="border-red-200/70 dark:border-red-800/50 bg-red-50/40 dark:bg-red-950/10">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-red-700 dark:text-red-400">
              <AlertTriangle className="size-4" />
              Payment failures ({pastDue.length})
            </CardTitle>
            <CardDescription>
              Customers with failed renewals needing attention
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {pastDue.map((s) => (
              <AlertRow
                key={s.id}
                sub={s}
                tone="red"
                meta={
                  <span className="text-xs text-red-700/80 dark:text-red-400/80">
                    Retry attempt #{s.paymentRetryCount}
                  </span>
                }
                onSelect={onSelect}
                primaryAction={{
                  label: "Retry",
                  icon: RotateCcw,
                  onClick: () => {
                    retryPayment(s.id);
                    toast.success(`Retried payment for ${s.customerName}`);
                  },
                }}
              />
            ))}
          </CardContent>
        </Card>
      )}

      {trialsEndingSoon.length > 0 && (
        <Card className="border-amber-200/70 dark:border-amber-800/50 bg-amber-50/40 dark:bg-amber-950/10">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-amber-700 dark:text-amber-400">
              <Clock className="size-4" />
              Trials ending soon ({trialsEndingSoon.length})
            </CardTitle>
            <CardDescription>
              Reach out to convert before the trial expires
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {trialsEndingSoon.map((s) => {
              const d = daysFromNow(s.trialEndsAt);
              return (
                <AlertRow
                  key={s.id}
                  sub={s}
                  tone="amber"
                  meta={
                    <span className="text-xs text-amber-700/80 dark:text-amber-400/80">
                      Ends in {d === 0 ? "today" : `${d} day${d === 1 ? "" : "s"}`}
                    </span>
                  }
                  onSelect={onSelect}
                  primaryAction={{
                    label: "Email",
                    icon: Mail,
                    onClick: () =>
                      toast.success(
                        `Reminder email sent to ${s.customerEmail}`
                      ),
                  }}
                />
              );
            })}
          </CardContent>
        </Card>
      )}
    </div>
  );
}

function AlertRow({
  sub,
  tone,
  meta,
  onSelect,
  primaryAction,
}: {
  sub: CustomerSubscription;
  tone: "red" | "amber";
  meta: React.ReactNode;
  onSelect?: (sub: CustomerSubscription) => void;
  primaryAction: {
    label: string;
    icon: React.ElementType;
    onClick: () => void;
  };
}) {
  const toneBg = tone === "red" ? "bg-red-500/10" : "bg-amber-500/10";
  const toneText =
    tone === "red"
      ? "text-red-700 dark:text-red-300"
      : "text-amber-700 dark:text-amber-300";
  const Icon = primaryAction.icon;
  return (
    <div
      role={onSelect ? "button" : undefined}
      tabIndex={onSelect ? 0 : undefined}
      onClick={() => onSelect?.(sub)}
      onKeyDown={(e) => {
        if (onSelect && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          onSelect(sub);
        }
      }}
      className={cn(
        "flex items-center justify-between gap-3 rounded-md border bg-background/80 p-3 transition-colors",
        onSelect && "cursor-pointer hover:bg-background"
      )}
    >
      <div className="flex items-center gap-3 min-w-0">
        <Avatar className="size-9 border">
          <AvatarFallback className={cn("text-xs font-semibold", toneBg, toneText)}>
            {getInitials(sub.customerName)}
          </AvatarFallback>
        </Avatar>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold">{sub.customerName}</p>
          <p className="truncate text-xs text-muted-foreground">
            {sub.companyName ?? sub.customerEmail}
          </p>
          <div className="mt-0.5">{meta}</div>
        </div>
      </div>
      <Button
        variant="outline"
        size="sm"
        onClick={(e) => {
          e.stopPropagation();
          primaryAction.onClick();
        }}
        className="h-8 shrink-0"
      >
        <Icon className="mr-1.5 size-3.5" />
        {primaryAction.label}
      </Button>
    </div>
  );
}
