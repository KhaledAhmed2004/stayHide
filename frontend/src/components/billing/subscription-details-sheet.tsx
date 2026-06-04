"use client";

import { useState } from "react";
import { toast } from "sonner";
import {
  Ban,
  Building2,
  CalendarClock,
  Clock,
  CreditCard,
  DollarSign,
  History,
  Mail,
  Pause,
  Play,
  Receipt,
  RotateCcw,
  Users,
} from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import {
  cancelSubscription,
  changeCustomerPlan,
  extendTrial,
  pauseSubscription,
  resumeSubscription,
  retryPayment,
} from "@/lib/mock/billing";
import { useActivityForSubscription } from "@/hooks/use-billing";
import { ActivityLog } from "./activity-log";
import { IssueRefundModal } from "./issue-refund-modal";
import type {
  CustomerSubStatus,
  CustomerSubscription,
  PlanTier,
} from "@/types";

interface SubscriptionDetailsSheetProps {
  subscription: CustomerSubscription | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const statusStyles: Record<
  CustomerSubStatus,
  { label: string; className: string }
> = {
  active: {
    label: "Active",
    className:
      "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800",
  },
  trialing: {
    label: "Trialing",
    className:
      "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300 border-blue-200 dark:border-blue-800",
  },
  past_due: {
    label: "Past due",
    className:
      "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300 border-red-200 dark:border-red-800",
  },
  paused: {
    label: "Paused",
    className:
      "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300 border-amber-200 dark:border-amber-800",
  },
  canceled: {
    label: "Canceled",
    className:
      "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300 border-gray-200 dark:border-gray-700",
  },
};

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((p) => p[0])
    .filter(Boolean)
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

function formatDate(iso: string | null): string {
  if (!iso) return "—";
  return new Date(iso).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function formatMoney(n: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(n);
}

export function SubscriptionDetailsSheet({
  subscription,
  open,
  onOpenChange,
}: SubscriptionDetailsSheetProps) {
  const [refundOpen, setRefundOpen] = useState(false);
  const activity = useActivityForSubscription(subscription?.id ?? null);

  if (!subscription) return null;
  const status = statusStyles[subscription.status];

  const handlePlanChange = (next: PlanTier) => {
    if (next === subscription.plan) return;
    changeCustomerPlan(subscription.id, next);
    toast.success(`Plan changed to ${next}`);
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:max-w-lg flex flex-col gap-0 p-0">
        <SheetHeader className="border-b px-6 py-5">
          <SheetTitle>Subscription details</SheetTitle>
          <SheetDescription>
            View and manage this customer&apos;s subscription.
          </SheetDescription>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto">
          {/* Customer identity */}
          <div className="flex items-start gap-4 px-6 py-6">
            <Avatar className="size-14 border shadow-sm">
              <AvatarFallback className="bg-muted text-sm font-semibold text-muted-foreground">
                {getInitials(subscription.customerName)}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <h3 className="truncate text-lg font-semibold">
                    {subscription.customerName}
                  </h3>
                  {subscription.companyName && (
                    <p className="text-sm text-muted-foreground truncate">
                      {subscription.companyName}
                    </p>
                  )}
                  <a
                    href={`mailto:${subscription.customerEmail}`}
                    className="text-xs text-primary hover:underline"
                  >
                    {subscription.customerEmail}
                  </a>
                </div>
                <Badge
                  variant="outline"
                  className={cn(
                    "font-semibold px-2 py-0.5 rounded-full border shrink-0",
                    status.className
                  )}
                >
                  <span className="mr-1.5 size-1.5 rounded-full bg-current" />
                  {status.label}
                </Badge>
              </div>
            </div>
          </div>

          <Separator />

          {/* MRR / Seats highlight */}
          <div className="grid grid-cols-3 gap-0 divide-x border-b">
            <div className="px-4 py-4 text-center">
              <div className="flex items-center justify-center gap-1 text-xs text-muted-foreground">
                <DollarSign className="size-3" />
                MRR
              </div>
              <div className="mt-1 text-xl font-bold tabular-nums">
                {formatMoney(subscription.mrr)}
              </div>
            </div>
            <div className="px-4 py-4 text-center">
              <div className="flex items-center justify-center gap-1 text-xs text-muted-foreground">
                <Users className="size-3" />
                Seats
              </div>
              <div className="mt-1 text-xl font-bold tabular-nums">
                {subscription.seats}
              </div>
            </div>
            <div className="px-4 py-4 text-center">
              <div className="flex items-center justify-center gap-1 text-xs text-muted-foreground">
                <CalendarClock className="size-3" />
                Cycle
              </div>
              <div className="mt-1 text-sm font-semibold capitalize">
                {subscription.cycle}
              </div>
            </div>
          </div>

          {/* Plan management */}
          <div className="px-6 py-5 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Plan
            </p>
            <Select
              value={subscription.plan}
              onValueChange={(v) => handlePlanChange(v as PlanTier)}
              disabled={subscription.status === "canceled"}
            >
              <SelectTrigger className="h-10">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="free">Free</SelectItem>
                <SelectItem value="starter">Starter</SelectItem>
                <SelectItem value="professional">Professional</SelectItem>
                <SelectItem value="enterprise">Enterprise</SelectItem>
              </SelectContent>
            </Select>
            <p className="text-xs text-muted-foreground">
              Plan changes take effect at the next billing cycle.
            </p>
          </div>

          <Separator />

          {/* Info rows */}
          <dl className="grid gap-4 px-6 py-5 text-sm">
            <InfoRow
              icon={Clock}
              label="Started on"
              value={formatDate(subscription.startedAt)}
            />
            {subscription.trialEndsAt && (
              <InfoRow
                icon={Clock}
                label="Trial ends"
                value={formatDate(subscription.trialEndsAt)}
              />
            )}
            <InfoRow
              icon={CalendarClock}
              label={
                subscription.status === "canceled" ? "Canceled on" : "Next renewal"
              }
              value={
                subscription.status === "canceled"
                  ? formatDate(subscription.canceledAt)
                  : formatDate(subscription.renewsAt)
              }
            />
            <InfoRow
              icon={CreditCard}
              label="Last payment"
              value={
                subscription.lastPaymentAt
                  ? `${subscription.lastPaymentStatus} · ${formatDate(
                      subscription.lastPaymentAt
                    )}`
                  : "—"
              }
              valueClass={cn(
                subscription.lastPaymentStatus === "failed" &&
                  "text-destructive font-semibold"
              )}
            />
            <InfoRow
              icon={Building2}
              label="Customer ID"
              value={subscription.customerId}
              valueClass="font-mono text-xs"
            />
          </dl>

          <Separator />

          {/* Actions */}
          <div className="px-6 py-5 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Actions
            </p>
            <div className="grid grid-cols-2 gap-2">
              <Button
                variant="outline"
                onClick={() =>
                  toast.success(`Email sent to ${subscription.customerEmail}`)
                }
                className="h-9 justify-start"
              >
                <Mail className="mr-2 size-3.5" />
                Email customer
              </Button>

              {subscription.status === "past_due" && (
                <Button
                  variant="outline"
                  onClick={() => {
                    retryPayment(subscription.id);
                    toast.success("Payment retried successfully");
                  }}
                  className="h-9 justify-start"
                >
                  <RotateCcw className="mr-2 size-3.5" />
                  Retry payment
                </Button>
              )}

              {subscription.status === "trialing" && (
                <Button
                  variant="outline"
                  onClick={() => {
                    extendTrial(subscription.id, 7);
                    toast.success("Extended trial by 7 days");
                  }}
                  className="h-9 justify-start"
                >
                  <Clock className="mr-2 size-3.5" />
                  Extend trial 7d
                </Button>
              )}

              {subscription.status === "active" && (
                <Button
                  variant="outline"
                  onClick={() => {
                    pauseSubscription(subscription.id);
                    toast.success(`${subscription.customerName} paused`);
                  }}
                  className="h-9 justify-start"
                >
                  <Pause className="mr-2 size-3.5" />
                  Pause
                </Button>
              )}

              {subscription.status === "paused" && (
                <Button
                  variant="outline"
                  onClick={() => {
                    resumeSubscription(subscription.id);
                    toast.success(`${subscription.customerName} resumed`);
                  }}
                  className="h-9 justify-start"
                >
                  <Play className="mr-2 size-3.5" />
                  Resume
                </Button>
              )}

              <Button
                variant="outline"
                onClick={() => setRefundOpen(true)}
                className="h-9 justify-start"
              >
                <Receipt className="mr-2 size-3.5" />
                Issue refund
              </Button>

              {subscription.status !== "canceled" ? (
                <Button
                  variant="outline"
                  onClick={() => {
                    cancelSubscription(subscription.id);
                    toast.success(`${subscription.customerName} canceled`);
                  }}
                  className="h-9 justify-start text-destructive hover:text-destructive col-span-2"
                >
                  <Ban className="mr-2 size-3.5" />
                  Cancel subscription
                </Button>
              ) : (
                <Button
                  variant="outline"
                  onClick={() => {
                    resumeSubscription(subscription.id);
                    toast.success(`${subscription.customerName} reactivated`);
                  }}
                  className="h-9 justify-start col-span-2"
                >
                  <RotateCcw className="mr-2 size-3.5" />
                  Reactivate
                </Button>
              )}
            </div>
          </div>

          <Separator />

          {/* Activity log */}
          <div className="px-6 py-5 space-y-3">
            <div className="flex items-center gap-2">
              <History className="size-4 text-muted-foreground" />
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Activity log
              </p>
            </div>
            <ActivityLog entries={activity} />
          </div>
        </div>

        <SheetFooter className="border-t bg-muted/30 px-6 py-3 text-xs text-muted-foreground">
          <span className="font-mono">Subscription: {subscription.id}</span>
        </SheetFooter>
      </SheetContent>

      <IssueRefundModal
        open={refundOpen}
        onOpenChange={setRefundOpen}
        subscription={subscription}
      />
    </Sheet>
  );
}

function InfoRow({
  icon: Icon,
  label,
  value,
  valueClass,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  valueClass?: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground">
        <Icon className="size-3.5" />
      </div>
      <div className="min-w-0 flex-1">
        <dt className="text-xs text-muted-foreground">{label}</dt>
        <dd className={cn("truncate text-sm font-medium capitalize", valueClass)}>
          {value}
        </dd>
      </div>
    </div>
  );
}
