import type {
  EngagementLevel,
  HrtStatus,
  ManagedUserStatus,
  MenopauseType,
  SubscriptionPlan,
  SubscriptionStatus,
} from "@/types";

export function getInitials(name: string): string {
  return name
    .split(" ")
    .map((p) => p[0])
    .filter(Boolean)
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

/* ── Account status ── */
export const statusStyles: Record<ManagedUserStatus, string> = {
  active:
    "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800",
  suspended:
    "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300 border-red-200 dark:border-red-800",
  deleted:
    "bg-slate-100 text-slate-700 dark:bg-slate-900/30 dark:text-slate-400 border-slate-200 dark:border-slate-800",
};

export const statusLabels: Record<ManagedUserStatus, string> = {
  active: "Active",
  suspended: "Suspended",
  deleted: "Deleted",
};

/* ── Subscription status ── */
export const subscriptionStatusStyles: Record<SubscriptionStatus, string> = {
  trialing:
    "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300 border-blue-200 dark:border-blue-800",
  active:
    "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800",
  past_due:
    "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300 border-amber-200 dark:border-amber-800",
  cancelled:
    "bg-slate-100 text-slate-700 dark:bg-slate-900/30 dark:text-slate-400 border-slate-200 dark:border-slate-800",
  expired:
    "bg-rose-100 text-rose-800 dark:bg-rose-900/30 dark:text-rose-300 border-rose-200 dark:border-rose-800",
  free:
    "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400 border-gray-200 dark:border-gray-700",
};

export const subscriptionStatusLabels: Record<SubscriptionStatus, string> = {
  trialing: "Trial",
  active: "Active",
  past_due: "Past due",
  cancelled: "Cancelled",
  expired: "Expired",
  free: "Free",
};

export const planLabels: Record<SubscriptionPlan, string> = {
  trial: "Trial",
  monthly: "Monthly",
  yearly: "Yearly",
  lifetime: "Lifetime",
  free: "Free",
};

/* ── Engagement ── */
export const engagementStyles: Record<EngagementLevel, string> = {
  high:
    "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300",
  medium:
    "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300",
  low:
    "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300",
  at_risk:
    "bg-rose-100 text-rose-800 dark:bg-rose-900/30 dark:text-rose-300",
  dormant:
    "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-400",
};

export const engagementLabels: Record<EngagementLevel, string> = {
  high: "High",
  medium: "Medium",
  low: "Low",
  at_risk: "At risk",
  dormant: "Dormant",
};

/* ── Health profile ── */
export const menopauseLabels: Record<MenopauseType, string> = {
  medical: "Medical",
  surgical: "Surgical",
  poi: "POI",
  treatment_induced: "Treatment-induced",
  natural_early: "Natural early",
  perimenopause: "Perimenopause",
  unknown: "Not specified",
};

export const hrtLabels: Record<HrtStatus, string> = {
  on_hrt: "On HRT",
  considering: "Considering",
  not_on_hrt: "Not on HRT",
  declined: "Declined",
};

/* ── Helpers ── */
export function ageFromDob(iso: string | null): number | null {
  if (!iso) return null;
  const dob = new Date(iso);
  const diff = Date.now() - dob.getTime();
  return Math.floor(diff / (365.25 * 24 * 60 * 60 * 1000));
}

export function relativeTime(iso: string | null): string {
  if (!iso) return "Never";
  const diff = Date.now() - new Date(iso).getTime();
  const min = Math.floor(diff / 60_000);
  const hr = Math.floor(min / 60);
  const day = Math.floor(hr / 24);
  if (min < 1) return "Just now";
  if (min < 60) return `${min}m ago`;
  if (hr < 24) return `${hr}h ago`;
  if (day < 30) return `${day}d ago`;
  return `${Math.floor(day / 30)}mo ago`;
}

export function trialDaysLeft(trialEndsAt: string | null): number | null {
  if (!trialEndsAt) return null;
  const diff = new Date(trialEndsAt).getTime() - Date.now();
  return Math.ceil(diff / (24 * 60 * 60 * 1000));
}
