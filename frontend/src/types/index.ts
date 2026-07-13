// ============================================
// Project Types
// ============================================

export type ProjectStatus = "draft" | "active" | "on_hold" | "completed" | "archived";
export type ProjectPriority = "low" | "medium" | "high" | "urgent";
export type ProjectPhase =
  | "planning"
  | "design"
  | "frontend"
  | "backend"
  | "testing"
  | "deployment"
  | "maintenance";
export type DeliveryStatus =
  | "not_started"
  | "on_track"
  | "at_risk"
  | "delayed"
  | "delivered";

export interface Milestone {
  name: string;
  startDate: string;
  deliveryDate: string;
}

export type ProjectTodoCategory = "UI" | "Frontend" | "Backend" | "Deployment";

export interface ProjectTodo {
  id: string;
  title: string;
  category: ProjectTodoCategory;
  completed: boolean;
  dueDate?: string;
}

export interface DeploymentPlatform {
  status: "live" | "offline" | "pending";
  url: string;
  lastDeployed: string;
}

export interface DeploymentInfo {
  frontend?: DeploymentPlatform;
  backend?: DeploymentPlatform;
}

export interface ProjectMemberPreview {
  id: string;
  name: string;
  photo: string | null;
}

export interface Project {
  id: string;
  name: string;
  client: string;
  fiverrOrderId: string | null;
  description: string;
  budget: number;
  priority: ProjectPriority;
  status: ProjectStatus;
  phase: ProjectPhase;
  progress: number;
  deliveryStatus: DeliveryStatus;
  startDate: string;
  endDate: string;
  nextMilestone: Milestone | null;
  members: ProjectMemberPreview[];
  memberCount: number;
  todos: ProjectTodo[];
  deployment: DeploymentInfo;
  createdAt: string;
  updatedAt?: string;
}

export interface ProjectStats {
  total: number;
  active: number;
  cycles: number;
}

// ============================================
// Member Types
// ============================================

export interface Member {
  id: string;
  employeeId: string;
  name: string;
  email: string;
  phone: string;
  photo: string | null;
  role: string;
  designation: string;
  joinDate: string;
  seat: SeatPreview | null;
}

// ============================================
// Seat Types
// ============================================

export type SeatStatus = "occupied" | "available";

export interface SeatPreview {
  id: string;
  label: string;
}

export interface Seat {
  id: string;
  label: string;
  row: number;
  col: number;
  status: SeatStatus;
  member: Member | null;
}

export interface SeatStats {
  totalSeats: number;
  occupied: number;
  available: number;
  totalMembers: number;
  unassigned: number;
}

// ============================================
// API Types
// ============================================

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export interface PaginatedResponse<T> extends ApiResponse<T> {
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface ApiError {
  success: false;
  message: string;
  errors?: { field: string; message: string }[];
}

// ============================================
// Billing / Subscription Types
// ============================================

export type BillingCycle = "monthly" | "yearly";
export type PlanTier = "free" | "starter" | "professional" | "enterprise";
export type InvoiceStatus = "paid" | "pending" | "failed" | "refunded";
export type CardBrand = "visa" | "mastercard" | "amex" | "discover";

export interface BillingPlan {
  tier: PlanTier;
  name: string;
  tagline: string;
  priceMonthly: number;
  priceYearly: number;
  features: string[];
  highlighted?: boolean;
  ctaLabel?: string;
  seatLimit: number | null;
  storageGB: number | null;
}

export interface Subscription {
  plan: PlanTier;
  cycle: BillingCycle;
  status: SubscriptionStatus;
  renewsAt: string;
  trialEndsAt: string | null;
  seatsUsed: number;
  seatsLimit: number;
  storageUsedGB: number;
  storageLimitGB: number;
  apiCallsUsed: number;
  apiCallsLimit: number;
  cancelAtPeriodEnd: boolean;
}

export interface PaymentMethod {
  id: string;
  brand: CardBrand;
  last4: string;
  expMonth: number;
  expYear: number;
  holder: string;
  isDefault: boolean;
}

export interface BillingAddress {
  company: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  taxId?: string;
}

export interface Invoice {
  id: string;
  number: string;
  customerId?: string;
  customerName?: string;
  customerEmail?: string;
  date: string;
  description: string;
  amount: number;
  currency: string;
  status: InvoiceStatus;
  pdfUrl?: string;
}

// ============================================
// Admin Subscription Management Types
// ============================================

export type CustomerSubStatus =
  | "active"
  | "trialing"
  | "past_due"
  | "canceled"
  | "paused";

export interface CustomerSubscription {
  id: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  companyName: string | null;
  plan: PlanTier;
  cycle: BillingCycle;
  status: CustomerSubStatus;
  mrr: number; // normalized to USD per month
  seats: number;
  startedAt: string;
  renewsAt: string | null;
  trialEndsAt: string | null;
  lastPaymentStatus: InvoiceStatus;
  lastPaymentAt: string | null;
  canceledAt: string | null;
  paymentRetryCount: number;
}

export interface MrrTrendPoint {
  month: string; // e.g. "Jan"
  mrr: number;
  newMrr: number;
  churnedMrr: number;
}

export interface PlatformMetrics {
  mrr: number;
  arr: number;
  activeSubscribers: number;
  trialingSubscribers: number;
  pastDueSubscribers: number;
  canceledLast30d: number;
  newLast30d: number;
  churnRate: number; // %
  growthRate: number; // %
  ltv: number; // average lifetime value per customer
  arpu: number; // average revenue per user
  nrr: number; // net revenue retention %
}

export type CouponDuration = "once" | "repeating" | "forever";
export type CouponType = "percent" | "amount";
export type CouponStatus = "active" | "archived";

export interface Coupon {
  id: string;
  code: string;
  description: string;
  type: CouponType;
  amount: number; // % if type=percent, $ if type=amount
  currency: string;
  duration: CouponDuration;
  durationMonths?: number; // only if duration=repeating
  redemptions: number;
  redemptionsLimit: number | null;
  expiresAt: string | null;
  status: CouponStatus;
  createdAt: string;
}

export type RefundReason =
  | "duplicate"
  | "fraudulent"
  | "requested_by_customer"
  | "service_outage"
  | "goodwill";

export interface Refund {
  id: string;
  invoiceId: string;
  customerId: string;
  customerName: string;
  amount: number;
  currency: string;
  reason: RefundReason;
  notes?: string;
  createdAt: string;
  processedBy: string;
}

export type ActivityLogType =
  | "subscription_created"
  | "subscription_updated"
  | "subscription_canceled"
  | "subscription_resumed"
  | "subscription_paused"
  | "plan_changed"
  | "payment_succeeded"
  | "payment_failed"
  | "payment_retried"
  | "trial_extended"
  | "refund_issued"
  | "coupon_applied"
  | "email_sent";

export interface ActivityLog {
  id: string;
  subscriptionId: string;
  customerId: string;
  type: ActivityLogType;
  description: string;
  actor: string; // "System" or admin name
  metadata?: Record<string, unknown>;
  createdAt: string;
}


// ============================================
// Support Ticket Types
// ============================================

export type TicketStatus =
  | "open"
  | "in_progress"
  | "pending"
  | "resolved"
  | "closed";

export type TicketPriority = "low" | "medium" | "high" | "urgent";

export type TicketSource = "email" | "chat" | "form" | "api" | "phone";

export type TicketCategory =
  | "billing"
  | "technical"
  | "account"
  | "feature_request"
  | "bug"
  | "other";

export type TicketMessageType = "customer" | "agent" | "internal_note" | "system";

export interface TicketMessage {
  id: string;
  ticketId: string;
  type: TicketMessageType;
  authorName: string;
  authorEmail?: string;
  authorInitials: string;
  body: string;
  createdAt: string;
}

export interface Ticket {
  id: string;
  subject: string;
  status: TicketStatus;
  priority: TicketPriority;
  category: TicketCategory;
  source: TicketSource;
  requesterName: string;
  requesterEmail: string;
  requesterCompany: string | null;
  customerId: string | null;
  tags: string[];
  createdAt: string;
  updatedAt: string;
  firstResponseAt: string | null;
  resolvedAt: string | null;
  slaDueAt: string | null;
  messageCount: number;
  hasUnreadCustomerReply: boolean;
}

export interface TicketStats {
  total: number;
  open: number;
  inProgress: number;
  pending: number;
  resolved: number;
  awaitingReply: number;
  slaBreaching: number;
  avgFirstResponseMinutes: number;
  avgResolutionHours: number;
}

// ============================================
// Admin Profile / Settings Types
// ============================================

export interface AdminProfile {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  bio: string;
  avatarUrl: string | null;
  jobTitle: string;
  department: string;
  location: string;
  timezone: string;
  language: string;
  dateFormat: string;
  twoFactorEnabled: boolean;
  createdAt: string;
  lastLoginAt: string;
}

export interface AdminPreferences {
  theme: "light" | "dark" | "system";
  density: "compact" | "comfortable" | "spacious";
  weekStartsOn: 0 | 1 | 6;
  emailDigest: "off" | "daily" | "weekly";
}

export interface NotificationChannel {
  email: boolean;
  push: boolean;
  inApp: boolean;
}

export interface NotificationPreferences {
  ticketAssigned: NotificationChannel;
  ticketReplied: NotificationChannel;
  slaBreaching: NotificationChannel;
  newSubscription: NotificationChannel;
  paymentFailed: NotificationChannel;
  weeklyReport: NotificationChannel;
}

export type NotificationEventKey = keyof NotificationPreferences;

// ============================================
// Medicine Catalog Types (PauseKit medication library)
// ============================================

export type MedicineCategory =
  | "hrt"
  | "vaginal_estrogen"
  | "ssri_snri"
  | "non_hormonal_rx"
  | "supplement"
  | "herbal"
  | "sleep_aid"
  | "cancer_treatment"
  | "other";

export type MedicineForm =
  | "tablet"
  | "capsule"
  | "patch"
  | "gel"
  | "cream"
  | "spray"
  | "ring"
  | "injection"
  | "drops"
  | "powder";

export type MedicineStatus = "published" | "draft" | "archived";

export interface Medicine {
  id: string;
  brandName: string;
  genericName: string;
  category: MedicineCategory;
  form: MedicineForm;
  strengths: string[]; // e.g. ["25mcg", "50mcg"]
  prescriptionRequired: boolean;
  manufacturer: string | null;
  indications: string[]; // ["Hot flashes", "Night sweats"]
  sideEffects: string[];
  description: string;
  status: MedicineStatus;
  imageUrl: string | null;
  totalUserLogs: number; // how many users currently track this
  createdAt: string;
  updatedAt: string;
}

export interface MedicineStats {
  total: number;
  published: number;
  draft: number;
  archived: number;
  totalLogs: number;
  rxCount: number;
  otcCount: number;
}

// ============================================
// Food Catalog Types (PauseKit diet-symptom correlation)
// ============================================

export type FoodCategory =
  | "drink"
  | "dairy"
  | "fruit"
  | "vegetable"
  | "grain"
  | "protein"
  | "snack"
  | "sweet"
  | "spice"
  | "fat_oil"
  | "processed"
  | "other";

export type FoodTrigger =
  | "caffeine"
  | "alcohol"
  | "sugar"
  | "spicy"
  | "dairy"
  | "gluten"
  | "soy"
  | "phytoestrogen"
  | "histamine"
  | "msg";

export type FoodImpact = "trigger" | "neutral" | "supportive";

export type FoodStatus = "published" | "draft" | "archived";

export interface Food {
  id: string;
  name: string;
  aliases: string[];
  category: FoodCategory;
  triggers: FoodTrigger[];
  impact: FoodImpact;
  description: string;
  servingNote: string | null;
  status: FoodStatus;
  totalUserLogs: number;
  createdAt: string;
  updatedAt: string;
}

export interface FoodStats {
  total: number;
  published: number;
  draft: number;
  archived: number;
  totalLogs: number;
  triggerCount: number;
  supportiveCount: number;
}

// ============================================
// Symptom Catalog Types (PauseKit symptom tracker)
// ============================================

export type SymptomCategory =
  | "vasomotor"
  | "psychological"
  | "sleep"
  | "physical"
  | "genitourinary"
  | "sexual"
  | "metabolic"
  | "skin_hair"
  | "cognitive"
  | "other";

export type SymptomTrackingType =
  | "severity"
  | "frequency"
  | "duration"
  | "presence";

export type SymptomStatus = "published" | "draft" | "archived";

export interface Symptom {
  id: string;
  name: string;
  aliases: string[];
  category: SymptomCategory;
  description: string;
  trackingType: SymptomTrackingType;
  commonTriggers: FoodTrigger[];
  relatedConditions: string[];
  prevalence: number; // 0-100, how common in menopausal women
  status: SymptomStatus;
  totalUserLogs: number;
  averageSeverity: number | null; // 0-10, null if no logs
  createdAt: string;
  updatedAt: string;
}

export interface SymptomStats {
  total: number;
  published: number;
  draft: number;
  archived: number;
  totalLogs: number;
  highPrevalenceCount: number; // > 60% prevalence
}

// ============================================
// Miranda AI Coach Types (PauseKit AI assistant)
// ============================================

export type MirandaTopicCategory =
  | "hot_flashes"
  | "hrt"
  | "diet_nutrition"
  | "sleep"
  | "mood_mental_health"
  | "symptoms_general"
  | "exercise"
  | "sexual_health"
  | "medications"
  | "cancer_survivor"
  | "general_qa"
  | "other";

export type MirandaSessionStatus =
  | "completed"
  | "in_progress"
  | "abandoned"
  | "flagged";

export type MirandaFlagReason =
  | "medical_advice"
  | "crisis_signal"
  | "off_topic"
  | "incorrect_answer"
  | "user_complaint"
  | "other";

export interface MirandaSession {
  id: string;
  memberId: string;
  memberName: string;
  topic: MirandaTopicCategory;
  startedAt: string;
  endedAt: string | null;
  durationSeconds: number;
  messageCount: number;
  status: MirandaSessionStatus;
  helpful: boolean | null; // user feedback thumbs up/down
  flagged: boolean;
  flagReason: MirandaFlagReason | null;
  summary: string;
}

export type KnowledgeArticleStatus = "published" | "draft" | "archived";

export interface KnowledgeArticle {
  id: string;
  title: string;
  category: MirandaTopicCategory;
  content: string;
  citations: string[];
  status: KnowledgeArticleStatus;
  usageCount: number; // how many times Miranda referenced this
  lastUsedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface MirandaStats {
  totalSessions: number;
  sessionsThisWeek: number;
  activeNow: number;
  flaggedCount: number;
  thumbsUpRate: number; // 0-100%
  avgSessionMinutes: number;
  avgMessagesPerSession: number;
  knowledgeArticlesPublished: number;
  topTopic: MirandaTopicCategory | null;
}

// ============================================
// Notification Types
// ============================================

export type NotificationType = "default" | "request" | "mention";

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  description: string;
  initials: string;
  avatarBg: string;
  createdAt: string;
  unread: boolean;
  link?: string;
}

// ============================================
// Legal Pages Types
// ============================================

export type LegalPageStatus = "published" | "draft" | "archived";

export interface LegalPage {
  id: string;
  title: string;
  slug: string;
  content: string;
  status: LegalPageStatus;
  isDeleted?: boolean;
  deletedAt?: string | null;
  createdAt: string;
  updatedAt: string;
}

// ============================================
// Auth / Role Types
// ============================================

export type UserRole =
  | "super_admin"
  | "admin"
  | "manager"
  | "team_leader"
  | "co_leader"
  | "employee";

export interface User {
  id: string;
  name: string;
  email: string;
  photo: string | null;
  role: UserRole;
}

// ============================================
// App Subscriber Management Types (PauseKit-style B2C health app)
// ============================================

export type ManagedUserStatus = "active" | "suspended" | "deleted";

export type SubscriptionStatus =
  | "trialing"
  | "active"
  | "past_due"
  | "cancelled"
  | "expired"
  | "free";

export type SubscriptionPlan = "trial" | "monthly" | "yearly" | "lifetime" | "free";

export type MenopauseType =
  | "medical"
  | "surgical"
  | "poi"
  | "treatment_induced"
  | "natural_early"
  | "perimenopause"
  | "unknown";

export type HrtStatus = "on_hrt" | "considering" | "not_on_hrt" | "declined";

export type EngagementLevel = "high" | "medium" | "low" | "at_risk" | "dormant";

export interface ManagedUser {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  photo: string | null;
  dateOfBirth: string | null;
  location: string | null;

  // Account
  status: ManagedUserStatus;
  flagged: boolean;
  emailVerified: boolean;
  notes: string | null;
  createdAt: string;
  lastActiveAt: string | null;

  // Subscription
  subscriptionStatus: SubscriptionStatus;
  plan: SubscriptionPlan;
  trialEndsAt: string | null;
  subscribedAt: string | null;
  nextBillingAt: string | null;
  cancelledAt: string | null;
  mrr: number; // monthly revenue from this user (0 for trial/free)

  // Health profile (PauseKit-specific)
  menopauseType: MenopauseType;
  diagnosedAt: string | null;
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
