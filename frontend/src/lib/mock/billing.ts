import type {
  ActivityLog,
  ActivityLogType,
  BillingPlan,
  Coupon,
  CustomerSubStatus,
  CustomerSubscription,
  Invoice,
  InvoiceStatus,
  MrrTrendPoint,
  PlatformMetrics,
  PlanTier,
  Refund,
  RefundReason,
} from "@/types";

const DAY = 24 * 60 * 60 * 1000;

function daysAhead(d: number): string {
  return new Date(Date.now() + d * DAY).toISOString();
}
function daysAgo(d: number): string {
  return new Date(Date.now() - d * DAY).toISOString();
}

/* ── Plan catalog (admin reference) ── */
export const BILLING_PLANS: BillingPlan[] = [
  {
    tier: "free",
    name: "Free",
    tagline: "For individuals getting started",
    priceMonthly: 0,
    priceYearly: 0,
    seatLimit: 3,
    storageGB: 2,
    features: [
      "Up to 3 team members",
      "2 GB storage",
      "Basic project management",
      "Community support",
    ],
  },
  {
    tier: "starter",
    name: "Starter",
    tagline: "For small teams shipping fast",
    priceMonthly: 19,
    priceYearly: 182,
    seatLimit: 10,
    storageGB: 25,
    features: [
      "Up to 10 team members",
      "25 GB storage",
      "Unlimited projects",
      "Email support",
      "Basic integrations",
    ],
  },
  {
    tier: "professional",
    name: "Professional",
    tagline: "For growing organizations",
    priceMonthly: 49,
    priceYearly: 470,
    seatLimit: 25,
    storageGB: 100,
    highlighted: true,
    features: [
      "Up to 25 team members",
      "100 GB storage",
      "Advanced analytics",
      "Priority support",
      "SSO & SAML",
      "Audit logs",
    ],
  },
  {
    tier: "enterprise",
    name: "Enterprise",
    tagline: "Custom scale & dedicated support",
    priceMonthly: 149,
    priceYearly: 1430,
    seatLimit: null,
    storageGB: null,
    features: [
      "Unlimited members & storage",
      "Dedicated account manager",
      "Custom contracts",
      "99.99% uptime SLA",
      "On-premise deployment",
      "Custom integrations",
    ],
  },
];

/* ── Seed customer subscriptions ── */

function planMRR(tier: PlanTier, cycle: "monthly" | "yearly", seats = 1): number {
  const plan = BILLING_PLANS.find((p) => p.tier === tier);
  if (!plan) return 0;
  const baseMonthly =
    cycle === "yearly" ? plan.priceYearly / 12 : plan.priceMonthly;
  return Math.round(baseMonthly * seats * 100) / 100;
}

type SeedInput = {
  id: string;
  name: string;
  email: string;
  company: string | null;
  plan: PlanTier;
  cycle: "monthly" | "yearly";
  status: CustomerSubStatus;
  seats: number;
  startedDaysAgo: number;
  renewsInDays?: number | null;
  trialEndsInDays?: number | null;
  lastPaymentStatus: InvoiceStatus;
  lastPaymentDaysAgo: number | null;
  canceledDaysAgo?: number | null;
  paymentRetryCount?: number;
};

const rawSeeds: SeedInput[] = [
  {
    id: "sub_001",
    name: "Alice Johnson",
    email: "alice@acmeinc.com",
    company: "Acme Inc.",
    plan: "enterprise",
    cycle: "yearly",
    status: "active",
    seats: 48,
    startedDaysAgo: 540,
    renewsInDays: 186,
    lastPaymentStatus: "paid",
    lastPaymentDaysAgo: 180,
  },
  {
    id: "sub_002",
    name: "Bob Smith",
    email: "bob@techflow.io",
    company: "TechFlow",
    plan: "professional",
    cycle: "yearly",
    status: "active",
    seats: 22,
    startedDaysAgo: 410,
    renewsInDays: 42,
    lastPaymentStatus: "paid",
    lastPaymentDaysAgo: 323,
  },
  {
    id: "sub_003",
    name: "Carol Williams",
    email: "carol@nova.dev",
    company: "Nova Labs",
    plan: "professional",
    cycle: "monthly",
    status: "active",
    seats: 18,
    startedDaysAgo: 260,
    renewsInDays: 12,
    lastPaymentStatus: "paid",
    lastPaymentDaysAgo: 18,
  },
  {
    id: "sub_004",
    name: "David Brown",
    email: "david@craftstudio.com",
    company: "Craft Studio",
    plan: "starter",
    cycle: "monthly",
    status: "past_due",
    seats: 6,
    startedDaysAgo: 145,
    renewsInDays: -2,
    lastPaymentStatus: "failed",
    lastPaymentDaysAgo: 2,
    paymentRetryCount: 2,
  },
  {
    id: "sub_005",
    name: "Eva Martinez",
    email: "eva@brightpath.co",
    company: "Brightpath",
    plan: "professional",
    cycle: "monthly",
    status: "trialing",
    seats: 8,
    startedDaysAgo: 7,
    renewsInDays: null,
    trialEndsInDays: 7,
    lastPaymentStatus: "pending",
    lastPaymentDaysAgo: null,
  },
  {
    id: "sub_006",
    name: "Frank Wilson",
    email: "frank@northwind.co",
    company: "Northwind",
    plan: "starter",
    cycle: "yearly",
    status: "active",
    seats: 4,
    startedDaysAgo: 280,
    renewsInDays: 85,
    lastPaymentStatus: "paid",
    lastPaymentDaysAgo: 280,
  },
  {
    id: "sub_007",
    name: "Grace Lee",
    email: "grace@pixelworks.io",
    company: "Pixel Works",
    plan: "professional",
    cycle: "yearly",
    status: "active",
    seats: 14,
    startedDaysAgo: 350,
    renewsInDays: 15,
    lastPaymentStatus: "paid",
    lastPaymentDaysAgo: 350,
  },
  {
    id: "sub_008",
    name: "Henry Davis",
    email: "henry@davislaw.com",
    company: "Davis Law Firm",
    plan: "starter",
    cycle: "monthly",
    status: "active",
    seats: 3,
    startedDaysAgo: 95,
    renewsInDays: 6,
    lastPaymentStatus: "paid",
    lastPaymentDaysAgo: 24,
  },
  {
    id: "sub_009",
    name: "Iris Taylor",
    email: "iris@quickship.co",
    company: "QuickShip",
    plan: "starter",
    cycle: "monthly",
    status: "canceled",
    seats: 5,
    startedDaysAgo: 220,
    renewsInDays: null,
    lastPaymentStatus: "paid",
    lastPaymentDaysAgo: 18,
    canceledDaysAgo: 11,
  },
  {
    id: "sub_010",
    name: "Jack Moore",
    email: "jack@luminary.ai",
    company: "Luminary AI",
    plan: "professional",
    cycle: "monthly",
    status: "trialing",
    seats: 12,
    startedDaysAgo: 4,
    renewsInDays: null,
    trialEndsInDays: 10,
    lastPaymentStatus: "pending",
    lastPaymentDaysAgo: null,
  },
  {
    id: "sub_011",
    name: "Karen White",
    email: "karen@atlasretail.com",
    company: "Atlas Retail",
    plan: "enterprise",
    cycle: "yearly",
    status: "active",
    seats: 120,
    startedDaysAgo: 620,
    renewsInDays: 108,
    lastPaymentStatus: "paid",
    lastPaymentDaysAgo: 258,
  },
  {
    id: "sub_012",
    name: "Leo Garcia",
    email: "leo@solarworks.co",
    company: "Solar Works",
    plan: "professional",
    cycle: "monthly",
    status: "active",
    seats: 20,
    startedDaysAgo: 160,
    renewsInDays: 20,
    lastPaymentStatus: "paid",
    lastPaymentDaysAgo: 10,
  },
  {
    id: "sub_013",
    name: "Maya Patel",
    email: "maya@inkwell.com",
    company: "Inkwell Co.",
    plan: "free",
    cycle: "monthly",
    status: "active",
    seats: 3,
    startedDaysAgo: 45,
    renewsInDays: null,
    lastPaymentStatus: "paid",
    lastPaymentDaysAgo: null,
  },
  {
    id: "sub_014",
    name: "Noah Kim",
    email: "noah@zentry.io",
    company: "Zentry",
    plan: "starter",
    cycle: "yearly",
    status: "past_due",
    seats: 7,
    startedDaysAgo: 400,
    renewsInDays: -5,
    lastPaymentStatus: "failed",
    lastPaymentDaysAgo: 5,
    paymentRetryCount: 3,
  },
  {
    id: "sub_015",
    name: "Olivia Rahman",
    email: "olivia@seaglass.design",
    company: "Seaglass Design",
    plan: "professional",
    cycle: "yearly",
    status: "active",
    seats: 9,
    startedDaysAgo: 190,
    renewsInDays: 175,
    lastPaymentStatus: "paid",
    lastPaymentDaysAgo: 190,
  },
  {
    id: "sub_016",
    name: "Peter Ahmed",
    email: "peter@ironbridge.com",
    company: "Ironbridge",
    plan: "enterprise",
    cycle: "yearly",
    status: "active",
    seats: 75,
    startedDaysAgo: 820,
    renewsInDays: 55,
    lastPaymentStatus: "paid",
    lastPaymentDaysAgo: 310,
  },
  {
    id: "sub_017",
    name: "Quinn Roberts",
    email: "quinn@orbitlabs.io",
    company: "Orbit Labs",
    plan: "starter",
    cycle: "monthly",
    status: "paused",
    seats: 2,
    startedDaysAgo: 65,
    renewsInDays: null,
    lastPaymentStatus: "paid",
    lastPaymentDaysAgo: 35,
  },
  {
    id: "sub_018",
    name: "Rahim Uddin",
    email: "rahim@banglamart.com",
    company: "Banglamart",
    plan: "professional",
    cycle: "monthly",
    status: "active",
    seats: 16,
    startedDaysAgo: 110,
    renewsInDays: 20,
    lastPaymentStatus: "paid",
    lastPaymentDaysAgo: 10,
  },
  {
    id: "sub_019",
    name: "Sana Chowdhury",
    email: "sana@brickandmortar.co",
    company: null,
    plan: "starter",
    cycle: "monthly",
    status: "trialing",
    seats: 4,
    startedDaysAgo: 1,
    renewsInDays: null,
    trialEndsInDays: 13,
    lastPaymentStatus: "pending",
    lastPaymentDaysAgo: null,
  },
  {
    id: "sub_020",
    name: "Tanvir Hasan",
    email: "tanvir@modlark.io",
    company: "Modlark",
    plan: "free",
    cycle: "monthly",
    status: "active",
    seats: 2,
    startedDaysAgo: 200,
    renewsInDays: null,
    lastPaymentStatus: "paid",
    lastPaymentDaysAgo: null,
  },
  {
    id: "sub_021",
    name: "Umar Khan",
    email: "umar@goldleaf.co",
    company: "Goldleaf",
    plan: "professional",
    cycle: "yearly",
    status: "canceled",
    seats: 8,
    startedDaysAgo: 420,
    renewsInDays: null,
    lastPaymentStatus: "refunded",
    lastPaymentDaysAgo: 55,
    canceledDaysAgo: 52,
  },
  {
    id: "sub_022",
    name: "Vera Nguyen",
    email: "vera@windward.co",
    company: "Windward",
    plan: "starter",
    cycle: "monthly",
    status: "active",
    seats: 5,
    startedDaysAgo: 80,
    renewsInDays: 10,
    lastPaymentStatus: "paid",
    lastPaymentDaysAgo: 20,
  },
  {
    id: "sub_023",
    name: "Wei Lin",
    email: "wei@highline.io",
    company: "Highline",
    plan: "professional",
    cycle: "monthly",
    status: "active",
    seats: 11,
    startedDaysAgo: 175,
    renewsInDays: 25,
    lastPaymentStatus: "paid",
    lastPaymentDaysAgo: 5,
  },
  {
    id: "sub_024",
    name: "Xander Hill",
    email: "xander@redbird.co",
    company: "Redbird",
    plan: "starter",
    cycle: "yearly",
    status: "active",
    seats: 3,
    startedDaysAgo: 300,
    renewsInDays: 65,
    lastPaymentStatus: "paid",
    lastPaymentDaysAgo: 300,
  },
  {
    id: "sub_025",
    name: "Yara Abdallah",
    email: "yara@mosaicstudio.com",
    company: "Mosaic Studio",
    plan: "enterprise",
    cycle: "yearly",
    status: "active",
    seats: 60,
    startedDaysAgo: 700,
    renewsInDays: 31,
    lastPaymentStatus: "paid",
    lastPaymentDaysAgo: 334,
  },
];

function expand(seed: SeedInput): CustomerSubscription {
  const perSeatMonthly = planMRR(seed.plan, seed.cycle, 1);
  const mrr =
    seed.status === "canceled" || seed.status === "paused"
      ? 0
      : perSeatMonthly * Math.max(1, seed.seats);
  return {
    id: seed.id,
    customerId: `c_${seed.id.slice(-4)}`,
    customerName: seed.name,
    customerEmail: seed.email,
    companyName: seed.company,
    plan: seed.plan,
    cycle: seed.cycle,
    status: seed.status,
    mrr: Math.round(mrr * 100) / 100,
    seats: seed.seats,
    startedAt: daysAgo(seed.startedDaysAgo),
    renewsAt:
      seed.renewsInDays == null
        ? null
        : seed.renewsInDays >= 0
        ? daysAhead(seed.renewsInDays)
        : daysAgo(-seed.renewsInDays),
    trialEndsAt:
      seed.trialEndsInDays == null
        ? null
        : seed.trialEndsInDays >= 0
        ? daysAhead(seed.trialEndsInDays)
        : daysAgo(-seed.trialEndsInDays),
    lastPaymentStatus: seed.lastPaymentStatus,
    lastPaymentAt:
      seed.lastPaymentDaysAgo == null ? null : daysAgo(seed.lastPaymentDaysAgo),
    canceledAt: seed.canceledDaysAgo ? daysAgo(seed.canceledDaysAgo) : null,
    paymentRetryCount: seed.paymentRetryCount ?? 0,
  };
}

let subscriptions: CustomerSubscription[] = rawSeeds.map(expand);

/* ── Recent platform-wide invoices (derived-ish seed) ── */
const seedInvoices: Invoice[] = [
  {
    id: "inv_001",
    number: "INV-2026-00412",
    customerId: "c_0001",
    customerName: "Alice Johnson",
    customerEmail: "alice@acmeinc.com",
    date: daysAgo(4),
    description: "Enterprise plan — Annual renewal (48 seats)",
    amount: 7152,
    currency: "USD",
    status: "paid",
    pdfUrl: "#",
  },
  {
    id: "inv_002",
    number: "INV-2026-00411",
    customerId: "c_0011",
    customerName: "Karen White",
    customerEmail: "karen@atlasretail.com",
    date: daysAgo(6),
    description: "Enterprise plan — Annual renewal (120 seats)",
    amount: 17880,
    currency: "USD",
    status: "paid",
    pdfUrl: "#",
  },
  {
    id: "inv_003",
    number: "INV-2026-00410",
    customerId: "c_0004",
    customerName: "David Brown",
    customerEmail: "david@craftstudio.com",
    date: daysAgo(2),
    description: "Starter plan — Monthly renewal (6 seats)",
    amount: 114,
    currency: "USD",
    status: "failed",
  },
  {
    id: "inv_004",
    number: "INV-2026-00409",
    customerId: "c_0002",
    customerName: "Bob Smith",
    customerEmail: "bob@techflow.io",
    date: daysAgo(8),
    description: "Professional plan — Monthly renewal (22 seats)",
    amount: 1078,
    currency: "USD",
    status: "paid",
    pdfUrl: "#",
  },
  {
    id: "inv_005",
    number: "INV-2026-00408",
    customerId: "c_0014",
    customerName: "Noah Kim",
    customerEmail: "noah@zentry.io",
    date: daysAgo(5),
    description: "Starter plan — Annual renewal (7 seats)",
    amount: 1274,
    currency: "USD",
    status: "failed",
  },
  {
    id: "inv_006",
    number: "INV-2026-00407",
    customerId: "c_0021",
    customerName: "Umar Khan",
    customerEmail: "umar@goldleaf.co",
    date: daysAgo(52),
    description: "Professional plan — Refund (proration)",
    amount: 235,
    currency: "USD",
    status: "refunded",
    pdfUrl: "#",
  },
  {
    id: "inv_007",
    number: "INV-2026-00406",
    customerId: "c_0007",
    customerName: "Grace Lee",
    customerEmail: "grace@pixelworks.io",
    date: daysAgo(15),
    description: "Professional plan — Annual renewal (14 seats)",
    amount: 6580,
    currency: "USD",
    status: "paid",
    pdfUrl: "#",
  },
  {
    id: "inv_008",
    number: "INV-2026-00405",
    customerId: "c_0003",
    customerName: "Carol Williams",
    customerEmail: "carol@nova.dev",
    date: daysAgo(18),
    description: "Professional plan — Monthly renewal (18 seats)",
    amount: 882,
    currency: "USD",
    status: "paid",
    pdfUrl: "#",
  },
  {
    id: "inv_009",
    number: "INV-2026-00404",
    customerId: "c_0008",
    customerName: "Henry Davis",
    customerEmail: "henry@davislaw.com",
    date: daysAgo(24),
    description: "Starter plan — Monthly renewal (3 seats)",
    amount: 57,
    currency: "USD",
    status: "paid",
    pdfUrl: "#",
  },
  {
    id: "inv_010",
    number: "INV-2026-00403",
    customerId: "c_0023",
    customerName: "Wei Lin",
    customerEmail: "wei@highline.io",
    date: daysAgo(5),
    description: "Professional plan — Monthly renewal (11 seats)",
    amount: 539,
    currency: "USD",
    status: "paid",
    pdfUrl: "#",
  },
];

let invoices: Invoice[] = [...seedInvoices];

/* ── MRR trend (12 months) ── */
const MONTH_LABELS = [
  "May", "Jun", "Jul", "Aug", "Sep", "Oct",
  "Nov", "Dec", "Jan", "Feb", "Mar", "Apr",
];

function buildMrrTrend(current: number): MrrTrendPoint[] {
  const points: MrrTrendPoint[] = [];
  let running = Math.round(current * 0.42);
  for (let i = 0; i < MONTH_LABELS.length; i++) {
    const growth = Math.round(
      running *
        (i > 8 ? 0.11 : i > 5 ? 0.08 : i > 2 ? 0.06 : 0.04) +
        (Math.sin(i) * 320 + 400)
    );
    const churn = Math.round(running * (i > 9 ? 0.03 : 0.018) + 180);
    running = running + growth - churn;
    points.push({
      month: MONTH_LABELS[i],
      mrr: Math.max(0, Math.round(running)),
      newMrr: Math.max(0, growth),
      churnedMrr: Math.max(0, churn),
    });
  }
  // Normalize the last point to match computed current MRR
  const scale = current / points[points.length - 1].mrr;
  return points.map((p) => ({
    ...p,
    mrr: Math.round(p.mrr * scale),
    newMrr: Math.round(p.newMrr * scale),
    churnedMrr: Math.round(p.churnedMrr * scale),
  }));
}

/* ── Coupons mock data ── */
let coupons: Coupon[] = [
  {
    id: "cpn_001",
    code: "LAUNCH2026",
    description: "Launch promo — 30% off first 3 months",
    type: "percent",
    amount: 30,
    currency: "USD",
    duration: "repeating",
    durationMonths: 3,
    redemptions: 47,
    redemptionsLimit: 100,
    expiresAt: daysAhead(45),
    status: "active",
    createdAt: daysAgo(60),
  },
  {
    id: "cpn_002",
    code: "STUDENT50",
    description: "50% off for verified students — forever",
    type: "percent",
    amount: 50,
    currency: "USD",
    duration: "forever",
    redemptions: 128,
    redemptionsLimit: null,
    expiresAt: null,
    status: "active",
    createdAt: daysAgo(180),
  },
  {
    id: "cpn_003",
    code: "BLACKFRIDAY",
    description: "Black Friday — $50 off first invoice",
    type: "amount",
    amount: 50,
    currency: "USD",
    duration: "once",
    redemptions: 89,
    redemptionsLimit: 200,
    expiresAt: daysAgo(150),
    status: "archived",
    createdAt: daysAgo(180),
  },
  {
    id: "cpn_004",
    code: "PARTNER20",
    description: "Partner referral — 20% off forever",
    type: "percent",
    amount: 20,
    currency: "USD",
    duration: "forever",
    redemptions: 12,
    redemptionsLimit: null,
    expiresAt: null,
    status: "active",
    createdAt: daysAgo(40),
  },
  {
    id: "cpn_005",
    code: "WINBACK15",
    description: "Win-back offer — 15% off for 6 months",
    type: "percent",
    amount: 15,
    currency: "USD",
    duration: "repeating",
    durationMonths: 6,
    redemptions: 6,
    redemptionsLimit: 50,
    expiresAt: daysAhead(90),
    status: "active",
    createdAt: daysAgo(15),
  },
];

/* ── Refunds mock data ── */
let refunds: Refund[] = [
  {
    id: "ref_001",
    invoiceId: "inv_006",
    customerId: "c_0021",
    customerName: "Umar Khan",
    amount: 235,
    currency: "USD",
    reason: "requested_by_customer",
    notes: "Customer downgraded — proration refund",
    createdAt: daysAgo(52),
    processedBy: "Admin User",
  },
];

/* ── Activity logs mock data ── */
let activityLogs: ActivityLog[] = [
  {
    id: "act_001",
    subscriptionId: "sub_001",
    customerId: "c_0001",
    type: "subscription_created",
    description: "Subscribed to Enterprise (yearly, 48 seats)",
    actor: "System",
    createdAt: daysAgo(540),
  },
  {
    id: "act_002",
    subscriptionId: "sub_001",
    customerId: "c_0001",
    type: "payment_succeeded",
    description: "Charged $7,152.00 — annual renewal",
    actor: "System",
    createdAt: daysAgo(180),
  },
  {
    id: "act_003",
    subscriptionId: "sub_004",
    customerId: "c_0004",
    type: "payment_failed",
    description: "Card declined: insufficient_funds",
    actor: "System",
    createdAt: daysAgo(2),
    metadata: { declineCode: "insufficient_funds" },
  },
  {
    id: "act_004",
    subscriptionId: "sub_004",
    customerId: "c_0004",
    type: "payment_retried",
    description: "Retry attempt #2 failed",
    actor: "System",
    createdAt: daysAgo(1),
  },
  {
    id: "act_005",
    subscriptionId: "sub_005",
    customerId: "c_0005",
    type: "subscription_created",
    description: "Started 14-day Professional trial",
    actor: "System",
    createdAt: daysAgo(7),
  },
  {
    id: "act_006",
    subscriptionId: "sub_005",
    customerId: "c_0005",
    type: "email_sent",
    description: "Trial day 7 reminder email sent",
    actor: "System",
    createdAt: daysAgo(0),
  },
  {
    id: "act_007",
    subscriptionId: "sub_021",
    customerId: "c_0021",
    type: "subscription_canceled",
    description: "Canceled Professional plan",
    actor: "Admin User",
    createdAt: daysAgo(52),
  },
  {
    id: "act_008",
    subscriptionId: "sub_021",
    customerId: "c_0021",
    type: "refund_issued",
    description: "Refunded $235.00 — proration on cancellation",
    actor: "Admin User",
    createdAt: daysAgo(52),
  },
  {
    id: "act_009",
    subscriptionId: "sub_002",
    customerId: "c_0002",
    type: "plan_changed",
    description: "Upgraded from Starter to Professional",
    actor: "Bob Smith",
    createdAt: daysAgo(380),
  },
];

/* ── reactive store ── */
const listeners = new Set<() => void>();
function emit() {
  listeners.forEach((fn) => fn());
}

export function subscribeBilling(fn: () => void): () => void {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

/* ── queries ── */
export function listSubscriptions(): CustomerSubscription[] {
  return subscriptions;
}

export function getSubscriptionById(
  id: string
): CustomerSubscription | undefined {
  return subscriptions.find((s) => s.id === id);
}

export function listInvoices(): Invoice[] {
  return invoices;
}

export function computeMetrics(): PlatformMetrics {
  const active = subscriptions.filter(
    (s) => s.status === "active" || s.status === "trialing"
  );
  const mrr = subscriptions
    .filter((s) => s.status === "active")
    .reduce((sum, s) => sum + s.mrr, 0);
  const trialing = subscriptions.filter((s) => s.status === "trialing").length;
  const pastDue = subscriptions.filter((s) => s.status === "past_due").length;

  const cutoff = Date.now() - 30 * DAY;
  const newLast30d = subscriptions.filter(
    (s) => new Date(s.startedAt).getTime() >= cutoff
  ).length;
  const canceledLast30d = subscriptions.filter(
    (s) => s.canceledAt && new Date(s.canceledAt).getTime() >= cutoff
  ).length;

  const totalActiveStart = active.length + canceledLast30d;
  const churnRate =
    totalActiveStart > 0 ? (canceledLast30d / totalActiveStart) * 100 : 0;
  const growthRate =
    active.length > 0 ? (newLast30d / active.length) * 100 : 0;

  const activeCount = subscriptions.filter((s) => s.status === "active").length;
  const arpu = activeCount > 0 ? mrr / activeCount : 0;
  // Industry-standard LTV simplification: ARPU / churnRate
  const ltv = churnRate > 0 ? arpu / (churnRate / 100) : arpu * 24; // assume 24mo if churn=0
  // NRR > 100% = expansion exceeds churn (good); < 100% = shrinking
  // Mock NRR computation: 100% + (newMrr_pct - churnedMrr_pct)
  const expansionPct =
    activeCount > 0 ? ((newLast30d * arpu) / mrr) * 100 : 0;
  const churnedMrrPct =
    activeCount > 0 ? ((canceledLast30d * arpu) / mrr) * 100 : 0;
  const nrr = 100 + expansionPct - churnedMrrPct;

  return {
    mrr: Math.round(mrr * 100) / 100,
    arr: Math.round(mrr * 12 * 100) / 100,
    activeSubscribers: activeCount,
    trialingSubscribers: trialing,
    pastDueSubscribers: pastDue,
    canceledLast30d,
    newLast30d,
    churnRate: Math.round(churnRate * 10) / 10,
    growthRate: Math.round(growthRate * 10) / 10,
    arpu: Math.round(arpu * 100) / 100,
    ltv: Math.round(ltv * 100) / 100,
    nrr: Math.round(nrr * 10) / 10,
  };
}

export function computeMrrTrend(): MrrTrendPoint[] {
  return buildMrrTrend(computeMetrics().mrr);
}

export function computePlanDistribution(): {
  plan: PlanTier;
  name: string;
  subscribers: number;
  mrr: number;
}[] {
  return BILLING_PLANS.map((p) => {
    const matching = subscriptions.filter(
      (s) => s.plan === p.tier && s.status !== "canceled"
    );
    const mrr = matching
      .filter((s) => s.status === "active")
      .reduce((sum, s) => sum + s.mrr, 0);
    return {
      plan: p.tier,
      name: p.name,
      subscribers: matching.length,
      mrr: Math.round(mrr * 100) / 100,
    };
  });
}

export function listCoupons(): Coupon[] {
  return coupons;
}

export function listRefunds(): Refund[] {
  return refunds;
}

const EMPTY_ACTIVITY: ActivityLog[] = [];
const activityFilterCache = new Map<
  string,
  { key: ActivityLog[]; value: ActivityLog[] }
>();

export function listActivityForSubscription(
  subscriptionId: string
): ActivityLog[] {
  if (!subscriptionId) return EMPTY_ACTIVITY;
  const cached = activityFilterCache.get(subscriptionId);
  if (cached && cached.key === activityLogs) return cached.value;
  const value = activityLogs
    .filter((a) => a.subscriptionId === subscriptionId)
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  activityFilterCache.set(subscriptionId, { key: activityLogs, value });
  return value;
}

/* ── activity logging helper ── */
function logActivity(
  subscriptionId: string,
  type: ActivityLogType,
  description: string,
  actor = "Admin User",
  metadata?: Record<string, unknown>
): void {
  const sub = subscriptions.find((s) => s.id === subscriptionId);
  if (!sub) return;
  activityLogs = [
    {
      id: `act_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      subscriptionId,
      customerId: sub.customerId,
      type,
      description,
      actor,
      createdAt: new Date().toISOString(),
      metadata,
    },
    ...activityLogs,
  ];
}

/* ── mutations ── */
export function cancelSubscription(id: string): void {
  subscriptions = subscriptions.map((s) =>
    s.id === id
      ? { ...s, status: "canceled", canceledAt: new Date().toISOString(), mrr: 0 }
      : s
  );
  logActivity(id, "subscription_canceled", "Subscription canceled by admin");
  emit();
}

export function resumeSubscription(id: string): void {
  subscriptions = subscriptions.map((s) => {
    if (s.id !== id) return s;
    const restored = planMRR(s.plan, s.cycle, 1) * s.seats;
    return {
      ...s,
      status: "active",
      canceledAt: null,
      mrr: Math.round(restored * 100) / 100,
    };
  });
  logActivity(id, "subscription_resumed", "Subscription reactivated");
  emit();
}

export function pauseSubscription(id: string): void {
  subscriptions = subscriptions.map((s) =>
    s.id === id ? { ...s, status: "paused", mrr: 0 } : s
  );
  logActivity(id, "subscription_paused", "Subscription paused");
  emit();
}

export function retryPayment(id: string): void {
  subscriptions = subscriptions.map((s) => {
    if (s.id !== id) return s;
    if (s.status !== "past_due") return s;
    return {
      ...s,
      status: "active",
      lastPaymentStatus: "paid",
      lastPaymentAt: new Date().toISOString(),
      paymentRetryCount: 0,
    };
  });
  logActivity(id, "payment_retried", "Payment retry succeeded");
  emit();
}

export function changeCustomerPlan(id: string, nextPlan: PlanTier): void {
  let prevPlan: PlanTier | undefined;
  subscriptions = subscriptions.map((s) => {
    if (s.id !== id) return s;
    prevPlan = s.plan;
    const mrr =
      s.status === "active" ? planMRR(nextPlan, s.cycle, 1) * s.seats : 0;
    return { ...s, plan: nextPlan, mrr: Math.round(mrr * 100) / 100 };
  });
  if (prevPlan && prevPlan !== nextPlan) {
    logActivity(
      id,
      "plan_changed",
      `Plan changed from ${prevPlan} to ${nextPlan}`
    );
  }
  emit();
}

export function extendTrial(id: string, days = 7): void {
  subscriptions = subscriptions.map((s) => {
    if (s.id !== id || s.status !== "trialing") return s;
    const base = s.trialEndsAt ? new Date(s.trialEndsAt) : new Date();
    base.setTime(base.getTime() + days * DAY);
    return { ...s, trialEndsAt: base.toISOString() };
  });
  logActivity(id, "trial_extended", `Trial extended by ${days} days`);
  emit();
}

/* ── Refund mutations ── */
export interface IssueRefundInput {
  invoiceId: string;
  amount: number;
  reason: RefundReason;
  notes?: string;
}

export function issueRefund(input: IssueRefundInput): Refund {
  const invoice = invoices.find((i) => i.id === input.invoiceId);
  if (!invoice) throw new Error("Invoice not found");
  const refund: Refund = {
    id: `ref_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    invoiceId: input.invoiceId,
    customerId: invoice.customerId ?? "unknown",
    customerName: invoice.customerName ?? "Unknown",
    amount: input.amount,
    currency: invoice.currency,
    reason: input.reason,
    notes: input.notes,
    createdAt: new Date().toISOString(),
    processedBy: "Admin User",
  };
  refunds = [refund, ...refunds];
  invoices = invoices.map((i) =>
    i.id === input.invoiceId ? { ...i, status: "refunded" } : i
  );
  // try to find matching subscription via customerId
  const sub = subscriptions.find(
    (s) => s.customerId === refund.customerId
  );
  if (sub) {
    logActivity(
      sub.id,
      "refund_issued",
      `Refunded $${input.amount.toFixed(2)} — ${input.reason.replace(
        /_/g,
        " "
      )}`
    );
  }
  emit();
  return refund;
}

/* ── Coupon mutations ── */
export interface CouponInput {
  code: string;
  description: string;
  type: Coupon["type"];
  amount: number;
  duration: Coupon["duration"];
  durationMonths?: number;
  redemptionsLimit: number | null;
  expiresAt: string | null;
}

export function createCoupon(input: CouponInput): Coupon {
  const code = input.code.trim().toUpperCase();
  if (coupons.some((c) => c.code.toUpperCase() === code)) {
    throw new Error("Coupon code already exists");
  }
  const coupon: Coupon = {
    id: `cpn_${Date.now()}${Math.random().toString(36).slice(2, 6)}`,
    code,
    description: input.description.trim(),
    type: input.type,
    amount: input.amount,
    currency: "USD",
    duration: input.duration,
    durationMonths:
      input.duration === "repeating" ? input.durationMonths : undefined,
    redemptions: 0,
    redemptionsLimit: input.redemptionsLimit,
    expiresAt: input.expiresAt,
    status: "active",
    createdAt: new Date().toISOString(),
  };
  coupons = [coupon, ...coupons];
  emit();
  return coupon;
}

export function archiveCoupon(id: string): void {
  coupons = coupons.map((c) =>
    c.id === id ? { ...c, status: "archived" } : c
  );
  emit();
}

export function activateCoupon(id: string): void {
  coupons = coupons.map((c) =>
    c.id === id ? { ...c, status: "active" } : c
  );
  emit();
}

export function deleteCoupon(id: string): void {
  coupons = coupons.filter((c) => c.id !== id);
  emit();
}

/* ── Plan management mutations ── */
let mutablePlans: BillingPlan[] = [...BILLING_PLANS];

export function listPlans(): BillingPlan[] {
  return mutablePlans;
}

export interface UpdatePlanInput {
  tier: PlanTier;
  name?: string;
  tagline?: string;
  priceMonthly?: number;
  priceYearly?: number;
  features?: string[];
  seatLimit?: number | null;
  storageGB?: number | null;
  highlighted?: boolean;
}

export function updatePlan(input: UpdatePlanInput): BillingPlan {
  const idx = mutablePlans.findIndex((p) => p.tier === input.tier);
  if (idx === -1) throw new Error("Plan not found");
  const updated: BillingPlan = {
    ...mutablePlans[idx],
    ...input,
  };
  mutablePlans = mutablePlans.map((p, i) => (i === idx ? updated : p));
  emit();
  return updated;
}
