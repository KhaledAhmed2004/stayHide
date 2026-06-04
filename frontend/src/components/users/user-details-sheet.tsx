"use client";

import {
  Activity,
  AlertTriangle,
  Ban,
  Calendar,
  CheckCircle2,
  Flame,
  Heart,
  Mail,
  MapPin,
  MessageSquare,
  Pencil,
  Phone,
  Pill,
  Stethoscope,
  TrendingDown,
  TrendingUp,
  Utensils,
} from "lucide-react";
import { toast } from "sonner";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { extendTrial } from "@/lib/mock/users";
import {
  ageFromDob,
  engagementLabels,
  engagementStyles,
  getInitials,
  hrtLabels,
  menopauseLabels,
  planLabels,
  relativeTime,
  statusLabels,
  statusStyles,
  subscriptionStatusLabels,
  subscriptionStatusStyles,
  trialDaysLeft,
} from "./utils";
import { cn } from "@/lib/utils";
import type { ManagedUser } from "@/types";

interface UserDetailsSheetProps {
  user: ManagedUser | null;
  onOpenChange: (open: boolean) => void;
  onEdit: (user: ManagedUser) => void;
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
    maximumFractionDigits: 0,
  }).format(n);
}

export function UserDetailsSheet({
  user,
  onOpenChange,
  onEdit,
}: UserDetailsSheetProps) {
  if (!user) return null;
  const age = ageFromDob(user.dateOfBirth);
  const trialDays = trialDaysLeft(user.trialEndsAt);
  const isTrialEnding =
    user.subscriptionStatus === "trialing" &&
    trialDays !== null &&
    trialDays <= 2 &&
    trialDays >= 0;

  const handleExtendTrial = () => {
    const result = extendTrial(user.id, 7);
    if (result) toast.success("Trial extended by 7 days");
  };

  return (
    <Sheet open={user !== null} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:max-w-lg flex flex-col gap-0 p-0">
        <SheetHeader className="border-b px-6 py-4">
          <SheetTitle className="text-base">Member details</SheetTitle>
          <SheetDescription>
            Health profile, engagement, and subscription overview.
          </SheetDescription>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto">
          {/* Identity */}
          <div className="bg-linear-to-br from-primary/10 via-primary/5 to-transparent px-6 py-6">
            <div className="flex items-start gap-4">
              <Avatar className="size-16 border-2 border-background shadow-sm">
                {user.photo && <AvatarImage src={user.photo} alt={user.name} />}
                <AvatarFallback className="bg-muted text-lg font-semibold text-muted-foreground">
                  {getInitials(user.name)}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="truncate text-lg font-bold">{user.name}</h3>
                  {user.cancerSurvivor && (
                    <Heart
                      className="size-4 shrink-0 text-rose-500 fill-rose-500/30"
                      aria-label="Cancer survivor"
                    />
                  )}
                </div>
                <p className="truncate text-sm text-muted-foreground">
                  {user.email}
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-1.5">
                  <Badge
                    variant="outline"
                    className={cn(
                      "text-[10px] font-bold uppercase",
                      statusStyles[user.status]
                    )}
                  >
                    {statusLabels[user.status]}
                  </Badge>
                  <Badge
                    variant="outline"
                    className={cn(
                      "text-[10px] font-bold uppercase",
                      subscriptionStatusStyles[user.subscriptionStatus]
                    )}
                  >
                    {subscriptionStatusLabels[user.subscriptionStatus]}
                  </Badge>
                  <Badge
                    variant="outline"
                    className={cn(
                      "text-[10px] font-bold",
                      engagementStyles[user.engagement]
                    )}
                  >
                    {engagementLabels[user.engagement]}
                  </Badge>
                </div>
              </div>
            </div>
          </div>

          {/* Trial alert */}
          {isTrialEnding && (
            <div className="border-y border-amber-500/30 bg-amber-50/60 dark:bg-amber-950/20 px-6 py-3">
              <div className="flex items-start gap-2.5">
                <AlertTriangle className="size-4 shrink-0 text-amber-600 dark:text-amber-400 mt-0.5" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-amber-800 dark:text-amber-300">
                    Trial ends {trialDays === 0 ? "today" : `in ${trialDays} day${trialDays === 1 ? "" : "s"}`}
                  </p>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={handleExtendTrial}
                    className="mt-2 h-7 text-xs"
                  >
                    Extend trial 7 days
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* Engagement metrics */}
          <Section title="Engagement">
            <div className="grid grid-cols-2 gap-3">
              <Metric
                icon={Activity}
                label="Symptom logs"
                value={user.totalSymptomLogs}
              />
              <Metric
                icon={Utensils}
                label="Meal logs"
                value={user.totalMealLogs}
              />
              <Metric
                icon={MessageSquare}
                label="Miranda chats"
                value={user.totalAiSessions}
              />
              <Metric
                icon={Flame}
                label="Day streak"
                value={user.currentStreak}
                accent={user.currentStreak >= 14}
              />
            </div>
            <div className="mt-3 flex items-center justify-between text-xs">
              <span className="text-muted-foreground">Last active</span>
              <span className="font-medium">
                {relativeTime(user.lastActiveAt)}
              </span>
            </div>
          </Section>

          {/* Health profile */}
          <Section title="Health profile">
            <Row
              icon={Stethoscope}
              label="Menopause type"
              value={menopauseLabels[user.menopauseType]}
            />
            <Row
              icon={Calendar}
              label="Diagnosed"
              value={formatDate(user.diagnosedAt)}
            />
            <Row icon={Pill} label="HRT status" value={hrtLabels[user.hrtStatus]} />
            {user.cancerSurvivor && (
              <Row icon={Heart} label="History" value="Cancer survivor" />
            )}
            {user.conditions.length > 0 && (
              <div className="pt-2">
                <p className="mb-1.5 text-xs text-muted-foreground">
                  Conditions / symptoms
                </p>
                <div className="flex flex-wrap gap-1">
                  {user.conditions.map((c) => (
                    <Badge
                      key={c}
                      variant="outline"
                      className="text-[10px] font-medium"
                    >
                      {c}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </Section>

          {/* Subscription */}
          <Section title="Subscription">
            <Row
              icon={CheckCircle2}
              label="Plan"
              value={planLabels[user.plan]}
            />
            {user.mrr > 0 && (
              <Row
                icon={TrendingUp}
                label="MRR contribution"
                value={`${formatMoney(user.mrr)}/mo`}
              />
            )}
            {user.subscriptionStatus === "trialing" && (
              <Row
                icon={Calendar}
                label="Trial ends"
                value={formatDate(user.trialEndsAt)}
              />
            )}
            {user.nextBillingAt && (
              <Row
                icon={Calendar}
                label="Next billing"
                value={formatDate(user.nextBillingAt)}
              />
            )}
            {user.subscribedAt && (
              <Row
                icon={Calendar}
                label="Subscribed"
                value={formatDate(user.subscribedAt)}
              />
            )}
            {user.cancelledAt && (
              <Row
                icon={TrendingDown}
                label="Cancelled"
                value={formatDate(user.cancelledAt)}
              />
            )}
          </Section>

          {/* Contact */}
          <Section title="Contact">
            <Row icon={Mail} label="Email" value={user.email} />
            {user.phone && <Row icon={Phone} label="Phone" value={user.phone} />}
            {user.location && (
              <Row icon={MapPin} label="Location" value={user.location} />
            )}
            {age !== null && (
              <Row icon={Calendar} label="Age" value={`${age} years`} />
            )}
            <Row
              icon={CheckCircle2}
              label="Email verified"
              value={user.emailVerified ? "Yes" : "No"}
            />
            <Row
              icon={Mail}
              label="Marketing emails"
              value={user.emailOptIn ? "Subscribed" : "Unsubscribed"}
            />
          </Section>

          {/* Notes */}
          {user.notes && (
            <Section title="Admin notes">
              <p className="rounded-md bg-muted/50 px-3 py-2 text-sm leading-relaxed">
                {user.notes}
              </p>
            </Section>
          )}

          {/* Account meta */}
          <Section title="Account">
            <Row
              icon={Calendar}
              label="Joined"
              value={formatDate(user.createdAt)}
            />
            <div className="pt-2">
              <span className="font-mono text-[11px] text-muted-foreground">
                ID: {user.id}
              </span>
            </div>
          </Section>
        </div>

        <SheetFooter className="border-t bg-muted/30 px-6 py-3">
          <Button onClick={() => onEdit(user)} className="w-full">
            <Pencil className="mr-2 size-3.5" />
            Edit member
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <Separator />
      <div className="px-6 py-4">
        <p className="mb-3 text-xs font-bold uppercase tracking-wide text-muted-foreground">
          {title}
        </p>
        <div className="space-y-2">{children}</div>
      </div>
    </>
  );
}

function Row({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start justify-between gap-3 text-sm">
      <span className="inline-flex items-center gap-2 text-muted-foreground">
        <Icon className="size-3.5" />
        {label}
      </span>
      <span className="text-right font-medium wrap-break-word">{value}</span>
    </div>
  );
}

function Metric({
  icon: Icon,
  label,
  value,
  accent,
}: {
  icon: React.ElementType;
  label: string;
  value: number;
  accent?: boolean;
}) {
  return (
    <div className="rounded-lg border bg-muted/30 px-3 py-2.5">
      <div className="flex items-center justify-between">
        <Icon
          className={cn(
            "size-3.5",
            accent
              ? "text-emerald-600 dark:text-emerald-400"
              : "text-muted-foreground"
          )}
        />
        <span
          className={cn(
            "text-lg font-bold tabular-nums",
            accent && "text-emerald-600 dark:text-emerald-400"
          )}
        >
          {value}
        </span>
      </div>
      <p className="mt-0.5 text-[10px] uppercase tracking-wide text-muted-foreground">
        {label}
      </p>
    </div>
  );
}
