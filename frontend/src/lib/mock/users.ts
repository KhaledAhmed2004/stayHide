import type {
  EngagementLevel,
  HrtStatus,
  ManagedUser,
  ManagedUserStatus,
  MenopauseType,
  SubscriptionPlan,
  SubscriptionStatus,
} from "@/types";

const HOUR = 60 * 60 * 1000;
const DAY = 24 * HOUR;

function daysAgo(d: number): string {
  return new Date(Date.now() - d * DAY).toISOString();
}

function daysAhead(d: number): string {
  return new Date(Date.now() + d * DAY).toISOString();
}

function uid(): string {
  return `u_${Math.random().toString(36).slice(2, 10)}${Date.now().toString(36).slice(-4)}`;
}

interface UserSeed {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  location: string | null;
  ageYears: number;
  status: ManagedUserStatus;
  flagged?: boolean;
  emailVerified?: boolean;
  notes?: string | null;
  createdDaysAgo: number;
  lastActiveDaysAgo: number | null;
  // Subscription
  subscriptionStatus: SubscriptionStatus;
  plan: SubscriptionPlan;
  trialEndsInDays?: number; // negative = past
  subscribedDaysAgo?: number;
  cancelledDaysAgo?: number;
  // Health
  menopauseType: MenopauseType;
  diagnosedDaysAgo: number | null;
  hrtStatus: HrtStatus;
  cancerSurvivor: boolean;
  conditions: string[];
  // Engagement
  totalSymptomLogs: number;
  totalMealLogs: number;
  totalAiSessions: number;
  currentStreak: number;
  engagement: EngagementLevel;
  // Comms
  emailOptIn: boolean;
  newsletterSubscribed: boolean;
}

function planMrr(plan: SubscriptionPlan, status: SubscriptionStatus): number {
  if (status !== "active") return 0;
  if (plan === "monthly") return 17;
  if (plan === "yearly") return 14; // $170/yr ≈ $14.16/mo
  return 0;
}

const seedData: UserSeed[] = [
  // Active monthly subscribers — high engagement
  {
    id: "u_001",
    name: "Sarah Mitchell",
    email: "sarah.mitchell@gmail.com",
    phone: "+1 (415) 555-0142",
    location: "San Francisco, CA",
    ageYears: 43,
    status: "active",
    flagged: false,
    emailVerified: true,
    notes: "Provided detailed feedback on Miranda AI accuracy.",
    createdDaysAgo: 124,
    lastActiveDaysAgo: 0,
    subscriptionStatus: "active",
    plan: "monthly",
    subscribedDaysAgo: 117,
    menopauseType: "treatment_induced",
    diagnosedDaysAgo: 380,
    hrtStatus: "on_hrt",
    cancerSurvivor: true,
    conditions: ["Breast cancer survivor", "Hot flashes", "Insomnia"],
    totalSymptomLogs: 312,
    totalMealLogs: 280,
    totalAiSessions: 47,
    currentStreak: 21,
    engagement: "high",
    emailOptIn: true,
    newsletterSubscribed: true,
  },
  {
    id: "u_002",
    name: "Priya Patel",
    email: "priya.patel@outlook.com",
    phone: "+1 (212) 555-0289",
    location: "New York, NY",
    ageYears: 38,
    status: "active",
    emailVerified: true,
    createdDaysAgo: 95,
    lastActiveDaysAgo: 0,
    subscriptionStatus: "active",
    plan: "yearly",
    subscribedDaysAgo: 88,
    menopauseType: "surgical",
    diagnosedDaysAgo: 410,
    hrtStatus: "on_hrt",
    cancerSurvivor: false,
    conditions: ["Endometriosis history", "Joint pain", "Mood swings"],
    totalSymptomLogs: 240,
    totalMealLogs: 198,
    totalAiSessions: 31,
    currentStreak: 14,
    engagement: "high",
    emailOptIn: true,
    newsletterSubscribed: true,
  },
  {
    id: "u_003",
    name: "Jennifer Lawson",
    email: "jen.lawson@yahoo.com",
    phone: null,
    location: "Austin, TX",
    ageYears: 41,
    status: "active",
    emailVerified: true,
    createdDaysAgo: 62,
    lastActiveDaysAgo: 1,
    subscriptionStatus: "active",
    plan: "monthly",
    subscribedDaysAgo: 55,
    menopauseType: "medical",
    diagnosedDaysAgo: 180,
    hrtStatus: "considering",
    cancerSurvivor: true,
    conditions: ["Cancer survivor", "Brain fog", "Night sweats"],
    totalSymptomLogs: 128,
    totalMealLogs: 84,
    totalAiSessions: 19,
    currentStreak: 7,
    engagement: "high",
    emailOptIn: true,
    newsletterSubscribed: false,
  },

  // Trialing — high engagement, likely to convert
  {
    id: "u_004",
    name: "Maria Gonzalez",
    email: "maria.g@gmail.com",
    phone: "+1 (305) 555-0388",
    location: "Miami, FL",
    ageYears: 39,
    status: "active",
    emailVerified: true,
    createdDaysAgo: 5,
    lastActiveDaysAgo: 0,
    subscriptionStatus: "trialing",
    plan: "trial",
    trialEndsInDays: 2,
    menopauseType: "poi",
    diagnosedDaysAgo: 220,
    hrtStatus: "on_hrt",
    cancerSurvivor: false,
    conditions: ["POI", "Anxiety", "Fatigue"],
    totalSymptomLogs: 18,
    totalMealLogs: 15,
    totalAiSessions: 6,
    currentStreak: 5,
    engagement: "high",
    emailOptIn: true,
    newsletterSubscribed: true,
  },
  {
    id: "u_005",
    name: "Emily Chen",
    email: "emily.chen@hotmail.com",
    phone: null,
    location: "Seattle, WA",
    ageYears: 44,
    status: "active",
    emailVerified: true,
    createdDaysAgo: 6,
    lastActiveDaysAgo: 0,
    subscriptionStatus: "trialing",
    plan: "trial",
    trialEndsInDays: 1,
    menopauseType: "treatment_induced",
    diagnosedDaysAgo: 90,
    hrtStatus: "not_on_hrt",
    cancerSurvivor: true,
    conditions: ["Cancer survivor", "Tamoxifen side effects"],
    totalSymptomLogs: 22,
    totalMealLogs: 19,
    totalAiSessions: 8,
    currentStreak: 6,
    engagement: "high",
    emailOptIn: true,
    newsletterSubscribed: true,
  },

  // Trialing — low engagement, at risk
  {
    id: "u_006",
    name: "Linda Foster",
    email: "linda.foster@gmail.com",
    phone: null,
    location: "Chicago, IL",
    ageYears: 40,
    status: "active",
    emailVerified: false,
    createdDaysAgo: 6,
    lastActiveDaysAgo: 4,
    subscriptionStatus: "trialing",
    plan: "trial",
    trialEndsInDays: 1,
    menopauseType: "natural_early",
    diagnosedDaysAgo: null,
    hrtStatus: "not_on_hrt",
    cancerSurvivor: false,
    conditions: [],
    totalSymptomLogs: 2,
    totalMealLogs: 1,
    totalAiSessions: 1,
    currentStreak: 0,
    engagement: "at_risk",
    emailOptIn: false,
    newsletterSubscribed: false,
  },

  // Active monthly — medium engagement
  {
    id: "u_007",
    name: "Anjali Desai",
    email: "anjali.d@gmail.com",
    phone: "+1 (510) 555-0411",
    location: "Berkeley, CA",
    ageYears: 36,
    status: "active",
    emailVerified: true,
    createdDaysAgo: 78,
    lastActiveDaysAgo: 2,
    subscriptionStatus: "active",
    plan: "monthly",
    subscribedDaysAgo: 71,
    menopauseType: "poi",
    diagnosedDaysAgo: 540,
    hrtStatus: "on_hrt",
    cancerSurvivor: false,
    conditions: ["POI", "Lupus", "Joint pain"],
    totalSymptomLogs: 92,
    totalMealLogs: 60,
    totalAiSessions: 12,
    currentStreak: 4,
    engagement: "medium",
    emailOptIn: true,
    newsletterSubscribed: true,
  },
  {
    id: "u_008",
    name: "Rebecca Hayes",
    email: "rebecca.hayes@aol.com",
    phone: null,
    location: "Boston, MA",
    ageYears: 45,
    status: "active",
    emailVerified: true,
    createdDaysAgo: 41,
    lastActiveDaysAgo: 3,
    subscriptionStatus: "active",
    plan: "monthly",
    subscribedDaysAgo: 34,
    menopauseType: "surgical",
    diagnosedDaysAgo: 720,
    hrtStatus: "on_hrt",
    cancerSurvivor: false,
    conditions: ["Hysterectomy", "Anxiety"],
    totalSymptomLogs: 56,
    totalMealLogs: 38,
    totalAiSessions: 9,
    currentStreak: 2,
    engagement: "medium",
    emailOptIn: true,
    newsletterSubscribed: false,
  },

  // Past due — payment failed
  {
    id: "u_009",
    name: "Tina Ramirez",
    email: "tina.ramirez@gmail.com",
    phone: "+1 (619) 555-0512",
    location: "San Diego, CA",
    ageYears: 42,
    status: "active",
    emailVerified: true,
    notes: "Card on file expired. Sent retry email.",
    createdDaysAgo: 110,
    lastActiveDaysAgo: 8,
    subscriptionStatus: "past_due",
    plan: "monthly",
    subscribedDaysAgo: 103,
    menopauseType: "medical",
    diagnosedDaysAgo: 600,
    hrtStatus: "on_hrt",
    cancerSurvivor: true,
    conditions: ["Cancer survivor", "Hot flashes"],
    totalSymptomLogs: 87,
    totalMealLogs: 55,
    totalAiSessions: 14,
    currentStreak: 0,
    engagement: "low",
    emailOptIn: true,
    newsletterSubscribed: true,
  },

  // Cancelled
  {
    id: "u_010",
    name: "Karen Whitman",
    email: "karen.w@outlook.com",
    phone: null,
    location: "Denver, CO",
    ageYears: 47,
    status: "active",
    emailVerified: true,
    notes: "Cancelled — said app was 'too clinical'. Possible win-back.",
    createdDaysAgo: 156,
    lastActiveDaysAgo: 22,
    subscriptionStatus: "cancelled",
    plan: "monthly",
    subscribedDaysAgo: 148,
    cancelledDaysAgo: 18,
    menopauseType: "natural_early",
    diagnosedDaysAgo: 380,
    hrtStatus: "declined",
    cancerSurvivor: false,
    conditions: ["Hot flashes"],
    totalSymptomLogs: 145,
    totalMealLogs: 90,
    totalAiSessions: 22,
    currentStreak: 0,
    engagement: "dormant",
    emailOptIn: true,
    newsletterSubscribed: false,
  },

  // Yearly subscriber — flagship
  {
    id: "u_011",
    name: "Dr. Sandra Cole",
    email: "scole@medmail.org",
    phone: "+1 (646) 555-0699",
    location: "Brooklyn, NY",
    ageYears: 46,
    status: "active",
    flagged: true,
    emailVerified: true,
    notes: "Healthcare professional. Beta tester for clinician dashboard.",
    createdDaysAgo: 220,
    lastActiveDaysAgo: 0,
    subscriptionStatus: "active",
    plan: "yearly",
    subscribedDaysAgo: 213,
    menopauseType: "natural_early",
    diagnosedDaysAgo: 280,
    hrtStatus: "on_hrt",
    cancerSurvivor: false,
    conditions: ["Hot flashes", "Sleep issues"],
    totalSymptomLogs: 480,
    totalMealLogs: 410,
    totalAiSessions: 88,
    currentStreak: 45,
    engagement: "high",
    emailOptIn: true,
    newsletterSubscribed: true,
  },

  // Lifetime
  {
    id: "u_012",
    name: "Margaret O'Brien",
    email: "maggie.obrien@gmail.com",
    phone: null,
    location: "Portland, OR",
    ageYears: 48,
    status: "active",
    emailVerified: true,
    createdDaysAgo: 305,
    lastActiveDaysAgo: 1,
    subscriptionStatus: "active",
    plan: "lifetime",
    subscribedDaysAgo: 298,
    menopauseType: "surgical",
    diagnosedDaysAgo: 900,
    hrtStatus: "on_hrt",
    cancerSurvivor: true,
    conditions: ["Ovarian cancer survivor", "BRCA1+"],
    totalSymptomLogs: 720,
    totalMealLogs: 580,
    totalAiSessions: 105,
    currentStreak: 32,
    engagement: "high",
    emailOptIn: true,
    newsletterSubscribed: true,
  },

  // Suspended
  {
    id: "u_013",
    name: "Crystal Banks",
    email: "crystal.b@yahoo.com",
    phone: null,
    location: "Atlanta, GA",
    ageYears: 39,
    status: "suspended",
    flagged: true,
    emailVerified: true,
    notes: "Suspended for ToS violation in community forum.",
    createdDaysAgo: 88,
    lastActiveDaysAgo: 30,
    subscriptionStatus: "active",
    plan: "monthly",
    subscribedDaysAgo: 81,
    menopauseType: "perimenopause",
    diagnosedDaysAgo: 60,
    hrtStatus: "considering",
    cancerSurvivor: false,
    conditions: [],
    totalSymptomLogs: 28,
    totalMealLogs: 12,
    totalAiSessions: 4,
    currentStreak: 0,
    engagement: "dormant",
    emailOptIn: false,
    newsletterSubscribed: false,
  },

  // Free tier — community access only
  {
    id: "u_014",
    name: "Olivia Park",
    email: "olivia.park@kakao.com",
    phone: null,
    location: "Los Angeles, CA",
    ageYears: 37,
    status: "active",
    emailVerified: true,
    createdDaysAgo: 14,
    lastActiveDaysAgo: 1,
    subscriptionStatus: "free",
    plan: "free",
    menopauseType: "perimenopause",
    diagnosedDaysAgo: 30,
    hrtStatus: "not_on_hrt",
    cancerSurvivor: false,
    conditions: ["Irregular cycle"],
    totalSymptomLogs: 12,
    totalMealLogs: 0,
    totalAiSessions: 0,
    currentStreak: 3,
    engagement: "low",
    emailOptIn: true,
    newsletterSubscribed: true,
  },

  // Expired (lapsed)
  {
    id: "u_015",
    name: "Helen Vasquez",
    email: "helen.v@gmail.com",
    phone: null,
    location: "Phoenix, AZ",
    ageYears: 50,
    status: "active",
    emailVerified: true,
    createdDaysAgo: 200,
    lastActiveDaysAgo: 60,
    subscriptionStatus: "expired",
    plan: "monthly",
    subscribedDaysAgo: 192,
    cancelledDaysAgo: 65,
    menopauseType: "natural_early",
    diagnosedDaysAgo: 800,
    hrtStatus: "declined",
    cancerSurvivor: false,
    conditions: [],
    totalSymptomLogs: 60,
    totalMealLogs: 22,
    totalAiSessions: 7,
    currentStreak: 0,
    engagement: "dormant",
    emailOptIn: false,
    newsletterSubscribed: false,
  },

  // Active monthly — low engagement
  {
    id: "u_016",
    name: "Diana Park",
    email: "diana.park@gmail.com",
    phone: "+1 (408) 555-0944",
    location: "San Jose, CA",
    ageYears: 44,
    status: "active",
    emailVerified: true,
    createdDaysAgo: 28,
    lastActiveDaysAgo: 12,
    subscriptionStatus: "active",
    plan: "monthly",
    subscribedDaysAgo: 21,
    menopauseType: "natural_early",
    diagnosedDaysAgo: 120,
    hrtStatus: "considering",
    cancerSurvivor: false,
    conditions: ["Hot flashes", "Mood swings"],
    totalSymptomLogs: 11,
    totalMealLogs: 5,
    totalAiSessions: 2,
    currentStreak: 0,
    engagement: "at_risk",
    emailOptIn: true,
    newsletterSubscribed: false,
  },

  // Trial that just started
  {
    id: "u_017",
    name: "Rachel Mendez",
    email: "rachel.mendez@gmail.com",
    phone: null,
    location: "Houston, TX",
    ageYears: 41,
    status: "active",
    emailVerified: true,
    createdDaysAgo: 1,
    lastActiveDaysAgo: 0,
    subscriptionStatus: "trialing",
    plan: "trial",
    trialEndsInDays: 6,
    menopauseType: "treatment_induced",
    diagnosedDaysAgo: 45,
    hrtStatus: "considering",
    cancerSurvivor: true,
    conditions: ["Cancer survivor", "Tamoxifen"],
    totalSymptomLogs: 4,
    totalMealLogs: 3,
    totalAiSessions: 2,
    currentStreak: 1,
    engagement: "medium",
    emailOptIn: true,
    newsletterSubscribed: true,
  },

  // Cancelled but high engagement before — win-back target
  {
    id: "u_018",
    name: "Patricia Kim",
    email: "patricia.kim@daum.net",
    phone: null,
    location: "Honolulu, HI",
    ageYears: 47,
    status: "active",
    emailVerified: true,
    notes: "Cancelled due to billing issue. Reach out for win-back.",
    createdDaysAgo: 180,
    lastActiveDaysAgo: 35,
    subscriptionStatus: "cancelled",
    plan: "monthly",
    subscribedDaysAgo: 173,
    cancelledDaysAgo: 32,
    menopauseType: "medical",
    diagnosedDaysAgo: 420,
    hrtStatus: "on_hrt",
    cancerSurvivor: true,
    conditions: ["Cancer survivor", "Hot flashes", "Anxiety"],
    totalSymptomLogs: 220,
    totalMealLogs: 180,
    totalAiSessions: 38,
    currentStreak: 0,
    engagement: "dormant",
    emailOptIn: true,
    newsletterSubscribed: true,
  },
];

function buildUser(seed: UserSeed): ManagedUser {
  return {
    id: seed.id,
    name: seed.name,
    email: seed.email,
    phone: seed.phone,
    photo: null,
    dateOfBirth: new Date(
      Date.now() - seed.ageYears * 365 * DAY
    ).toISOString(),
    location: seed.location,
    status: seed.status,
    flagged: seed.flagged ?? false,
    emailVerified: seed.emailVerified ?? true,
    notes: seed.notes ?? null,
    createdAt: daysAgo(seed.createdDaysAgo),
    lastActiveAt:
      seed.lastActiveDaysAgo === null ? null : daysAgo(seed.lastActiveDaysAgo),
    subscriptionStatus: seed.subscriptionStatus,
    plan: seed.plan,
    trialEndsAt:
      seed.trialEndsInDays === undefined
        ? null
        : daysAhead(seed.trialEndsInDays),
    subscribedAt:
      seed.subscribedDaysAgo === undefined
        ? null
        : daysAgo(seed.subscribedDaysAgo),
    nextBillingAt:
      seed.subscriptionStatus === "active" && seed.plan === "monthly"
        ? daysAhead(15)
        : seed.subscriptionStatus === "active" && seed.plan === "yearly"
        ? daysAhead(180)
        : null,
    cancelledAt:
      seed.cancelledDaysAgo === undefined
        ? null
        : daysAgo(seed.cancelledDaysAgo),
    mrr: planMrr(seed.plan, seed.subscriptionStatus),
    menopauseType: seed.menopauseType,
    diagnosedAt:
      seed.diagnosedDaysAgo === null ? null : daysAgo(seed.diagnosedDaysAgo),
    hrtStatus: seed.hrtStatus,
    cancerSurvivor: seed.cancerSurvivor,
    conditions: seed.conditions,
    totalSymptomLogs: seed.totalSymptomLogs,
    totalMealLogs: seed.totalMealLogs,
    totalAiSessions: seed.totalAiSessions,
    currentStreak: seed.currentStreak,
    engagement: seed.engagement,
    emailOptIn: seed.emailOptIn,
    newsletterSubscribed: seed.newsletterSubscribed,
  };
}

let store: ManagedUser[] = seedData.map(buildUser);

const listeners = new Set<() => void>();
function emit() {
  listeners.forEach((fn) => fn());
}

export function subscribeUsers(fn: () => void): () => void {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

export function listUsers(): ManagedUser[] {
  return store;
}

export function getUser(id: string): ManagedUser | undefined {
  return store.find((u) => u.id === id);
}

/* ── mutations ── */
export interface UpdateUserInput {
  name?: string;
  email?: string;
  phone?: string | null;
  location?: string | null;
  status?: ManagedUserStatus;
  flagged?: boolean;
  notes?: string | null;
  menopauseType?: ManagedUser["menopauseType"];
  hrtStatus?: ManagedUser["hrtStatus"];
  cancerSurvivor?: boolean;
  conditions?: string[];
  emailOptIn?: boolean;
  newsletterSubscribed?: boolean;
  subscriptionStatus?: SubscriptionStatus;
  plan?: SubscriptionPlan;
}

export function updateUser(id: string, input: UpdateUserInput): ManagedUser {
  const idx = store.findIndex((u) => u.id === id);
  if (idx === -1) throw new Error("User not found");
  if (
    input.email &&
    store.some(
      (u) =>
        u.id !== id &&
        u.email.toLowerCase() === input.email!.toLowerCase()
    )
  ) {
    throw new Error("This email is already in use");
  }
  const current = store[idx];
  const updated: ManagedUser = {
    ...current,
    ...(input.name !== undefined ? { name: input.name.trim() } : {}),
    ...(input.email !== undefined
      ? { email: input.email.trim().toLowerCase() }
      : {}),
    ...(input.phone !== undefined ? { phone: input.phone?.trim() || null } : {}),
    ...(input.location !== undefined
      ? { location: input.location?.trim() || null }
      : {}),
    ...(input.status !== undefined ? { status: input.status } : {}),
    ...(input.flagged !== undefined ? { flagged: input.flagged } : {}),
    ...(input.notes !== undefined ? { notes: input.notes } : {}),
    ...(input.menopauseType !== undefined
      ? { menopauseType: input.menopauseType }
      : {}),
    ...(input.hrtStatus !== undefined ? { hrtStatus: input.hrtStatus } : {}),
    ...(input.cancerSurvivor !== undefined
      ? { cancerSurvivor: input.cancerSurvivor }
      : {}),
    ...(input.conditions !== undefined ? { conditions: input.conditions } : {}),
    ...(input.emailOptIn !== undefined
      ? { emailOptIn: input.emailOptIn }
      : {}),
    ...(input.newsletterSubscribed !== undefined
      ? { newsletterSubscribed: input.newsletterSubscribed }
      : {}),
    ...(input.subscriptionStatus !== undefined
      ? {
          subscriptionStatus: input.subscriptionStatus,
          mrr: planMrr(
            input.plan ?? current.plan,
            input.subscriptionStatus
          ),
        }
      : {}),
    ...(input.plan !== undefined
      ? {
          plan: input.plan,
          mrr: planMrr(
            input.plan,
            input.subscriptionStatus ?? current.subscriptionStatus
          ),
        }
      : {}),
  };
  store = store.map((u) => (u.id === id ? updated : u));
  emit();
  return updated;
}

export function deleteUser(id: string): void {
  store = store.filter((u) => u.id !== id);
  emit();
}

export function deleteManyUsers(ids: string[]): number {
  const set = new Set(ids);
  const before = store.length;
  store = store.filter((u) => !set.has(u.id));
  emit();
  return before - store.length;
}

export function setStatusMany(
  ids: string[],
  status: ManagedUserStatus
): number {
  const set = new Set(ids);
  let changed = 0;
  store = store.map((u) => {
    if (set.has(u.id) && u.status !== status) {
      changed++;
      return { ...u, status };
    }
    return u;
  });
  if (changed > 0) emit();
  return changed;
}

export function extendTrial(id: string, days: number): ManagedUser | undefined {
  const idx = store.findIndex((u) => u.id === id);
  if (idx === -1) return undefined;
  const current = store[idx];
  if (current.subscriptionStatus !== "trialing" || !current.trialEndsAt) {
    return undefined;
  }
  const newEnd = new Date(
    new Date(current.trialEndsAt).getTime() + days * DAY
  ).toISOString();
  const updated = { ...current, trialEndsAt: newEnd };
  store = store.map((u) => (u.id === id ? updated : u));
  emit();
  return updated;
}

export function cancelSubscription(id: string): ManagedUser | undefined {
  const idx = store.findIndex((u) => u.id === id);
  if (idx === -1) return undefined;
  const current = store[idx];
  const updated: ManagedUser = {
    ...current,
    subscriptionStatus: "cancelled",
    cancelledAt: new Date().toISOString(),
    nextBillingAt: null,
    mrr: 0,
  };
  store = store.map((u) => (u.id === id ? updated : u));
  emit();
  return updated;
}

export function reactivateSubscription(
  id: string
): ManagedUser | undefined {
  const idx = store.findIndex((u) => u.id === id);
  if (idx === -1) return undefined;
  const current = store[idx];
  const updated: ManagedUser = {
    ...current,
    subscriptionStatus: "active",
    cancelledAt: null,
    nextBillingAt: daysAhead(30),
    mrr: planMrr(current.plan, "active"),
  };
  store = store.map((u) => (u.id === id ? updated : u));
  emit();
  return updated;
}
