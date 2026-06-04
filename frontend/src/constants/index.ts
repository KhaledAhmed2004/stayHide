import type {
  ProjectStatus,
  ProjectPriority,
  ProjectPhase,
  DeliveryStatus,
  LegalPageStatus,
  ManagedUserStatus,
  SubscriptionStatus,
  SubscriptionPlan,
  MenopauseType,
  HrtStatus,
  EngagementLevel,
  MedicineCategory,
  MedicineForm,
  MedicineStatus,
  FoodCategory,
  FoodTrigger,
  FoodImpact,
  FoodStatus,
  SymptomCategory,
  SymptomTrackingType,
  SymptomStatus,
  UserRole,
} from "@/types";

// ============================================
// Project Constants
// ============================================

export const PROJECT_STATUSES: {
  value: ProjectStatus;
  label: string;
  color: string;
}[] = [
  { value: "draft", label: "Draft", color: "gray" },
  { value: "active", label: "Active", color: "emerald" },
  { value: "on_hold", label: "On Hold", color: "amber" },
  { value: "completed", label: "Completed", color: "blue" },
  { value: "archived", label: "Archived", color: "slate" },
];

export const PROJECT_PRIORITIES: {
  value: ProjectPriority;
  label: string;
  color: string;
}[] = [
  { value: "low", label: "Low", color: "green" },
  { value: "medium", label: "Medium", color: "orange" },
  { value: "high", label: "High", color: "red" },
  { value: "urgent", label: "Urgent", color: "purple" },
];

export const PROJECT_PHASES: {
  value: ProjectPhase;
  label: string;
  order: number;
}[] = [
  { value: "planning", label: "Planning", order: 1 },
  { value: "design", label: "Design", order: 2 },
  { value: "frontend", label: "Frontend", order: 3 },
  { value: "backend", label: "Backend", order: 4 },
  { value: "testing", label: "Testing", order: 5 },
  { value: "deployment", label: "Deployment", order: 6 },
  { value: "maintenance", label: "Maintenance", order: 7 },
];

export const DELIVERY_STATUSES: {
  value: DeliveryStatus;
  label: string;
  color: string;
  borderColor: string;
}[] = [
  {
    value: "not_started",
    label: "Not Started",
    color: "gray",
    borderColor: "border-l-gray-300",
  },
  {
    value: "on_track",
    label: "On Track",
    color: "emerald",
    borderColor: "border-l-emerald-500",
  },
  {
    value: "at_risk",
    label: "At Risk",
    color: "amber",
    borderColor: "border-l-amber-500",
  },
  {
    value: "delayed",
    label: "Delayed",
    color: "red",
    borderColor: "border-l-red-500",
  },
  {
    value: "delivered",
    label: "Delivered",
    color: "blue",
    borderColor: "border-l-blue-500",
  },
];

// ============================================
// Seat Constants
// ============================================

export const SEAT_GRID_COLUMNS = {
  desktop: 5,
  tablet: 3,
  mobile: 2,
  small: 1,
} as const;

// ============================================
// Roles & Permissions
// ============================================

export const LEADER_ROLES = ["team_leader", "co_leader"] as const;
export const ADMIN_ROLES = ["super_admin", "admin"] as const;

// ============================================
// Pagination
// ============================================

export const DEFAULT_PAGE_SIZE = 12;
export const MEMBERS_PAGE_SIZE = 20;

// ============================================
// Validation
// ============================================

export const PHOTO_MAX_SIZE = 2 * 1024 * 1024; // 2MB
export const PHOTO_ACCEPTED_TYPES = ["image/jpeg", "image/png", "image/webp"];
export const PROJECT_NAME_MAX_LENGTH = 100;
export const DESCRIPTION_MAX_LENGTH = 500;

// ============================================
// Legal Pages
// ============================================

export const LEGAL_PAGE_STATUSES: {
  value: LegalPageStatus;
  label: string;
  color: string;
}[] = [
  { value: "published", label: "Published", color: "emerald" },
  { value: "draft", label: "Draft", color: "gray" },
  { value: "archived", label: "Archived", color: "slate" },
];

export const LEGAL_PAGE_TITLE_MAX_LENGTH = 100;
export const LEGAL_PAGE_SLUG_PATTERN = "^[a-z0-9]+(?:-[a-z0-9]+)*$";

// ============================================
// User Management
// ============================================

export const USER_ROLES: { value: UserRole; label: string; description: string }[] = [
  { value: "super_admin", label: "Super Admin", description: "Full platform access and billing control" },
  { value: "admin", label: "Admin", description: "Manage users, settings, and team resources" },
  { value: "manager", label: "Manager", description: "Manage own team and member allocation" },
  { value: "team_leader", label: "Team Leader", description: "Allocate seats and manage project delivery" },
  { value: "co_leader", label: "Co-Leader", description: "Deputy team leader with same permissions" },
  { value: "employee", label: "Employee", description: "Standard self-service member access" },
];

export const MANAGED_USER_STATUSES: {
  value: ManagedUserStatus;
  label: string;
  color: string;
}[] = [
  { value: "active", label: "Active", color: "emerald" },
  { value: "suspended", label: "Suspended", color: "red" },
  { value: "deleted", label: "Deleted", color: "slate" },
];

// ============================================
// Subscription
// ============================================

export const SUBSCRIPTION_STATUSES: {
  value: SubscriptionStatus;
  label: string;
  color: string;
}[] = [
  { value: "trialing", label: "Trial", color: "blue" },
  { value: "active", label: "Active", color: "emerald" },
  { value: "past_due", label: "Past due", color: "amber" },
  { value: "cancelled", label: "Cancelled", color: "slate" },
  { value: "expired", label: "Expired", color: "rose" },
  { value: "free", label: "Free", color: "gray" },
];

export const SUBSCRIPTION_PLANS: {
  value: SubscriptionPlan;
  label: string;
  priceMonthly: number;
}[] = [
  { value: "trial", label: "7-day trial", priceMonthly: 0 },
  { value: "monthly", label: "Monthly · $17", priceMonthly: 17 },
  { value: "yearly", label: "Yearly · $170", priceMonthly: 14 },
  { value: "lifetime", label: "Lifetime · $299", priceMonthly: 0 },
  { value: "free", label: "Free", priceMonthly: 0 },
];

// ============================================
// Health Profile (PauseKit)
// ============================================

export const MENOPAUSE_TYPES: { value: MenopauseType; label: string }[] = [
  { value: "medical", label: "Medical menopause" },
  { value: "surgical", label: "Surgical menopause" },
  { value: "poi", label: "Premature ovarian insufficiency" },
  { value: "treatment_induced", label: "Treatment-induced" },
  { value: "natural_early", label: "Natural early" },
  { value: "perimenopause", label: "Perimenopause" },
  { value: "unknown", label: "Not specified" },
];

export const HRT_STATUSES: { value: HrtStatus; label: string }[] = [
  { value: "on_hrt", label: "On HRT" },
  { value: "considering", label: "Considering HRT" },
  { value: "not_on_hrt", label: "Not on HRT" },
  { value: "declined", label: "Declined HRT" },
];

export const ENGAGEMENT_LEVELS: {
  value: EngagementLevel;
  label: string;
  color: string;
}[] = [
  { value: "high", label: "High", color: "emerald" },
  { value: "medium", label: "Medium", color: "blue" },
  { value: "low", label: "Low", color: "amber" },
  { value: "at_risk", label: "At risk", color: "rose" },
  { value: "dormant", label: "Dormant", color: "slate" },
];


// ============================================
// Medicine Catalog (PauseKit)
// ============================================

export const MEDICINE_CATEGORIES: {
  value: MedicineCategory;
  label: string;
  description: string;
}[] = [
  { value: "hrt", label: "HRT", description: "Hormone replacement therapy" },
  { value: "vaginal_estrogen", label: "Vaginal estrogen", description: "Local estrogen for vaginal symptoms" },
  { value: "ssri_snri", label: "SSRI / SNRI", description: "Antidepressants, often off-label for hot flashes" },
  { value: "non_hormonal_rx", label: "Non-hormonal Rx", description: "Gabapentin, clonidine, oxybutynin, fezolinetant" },
  { value: "supplement", label: "Supplement", description: "Vitamins and minerals (vit D, calcium, magnesium, omega-3)" },
  { value: "herbal", label: "Herbal", description: "Black cohosh, soy isoflavones, red clover" },
  { value: "sleep_aid", label: "Sleep aid", description: "Melatonin, prescription sleep medications" },
  { value: "cancer_treatment", label: "Cancer treatment", description: "Tamoxifen, aromatase inhibitors (often cause menopause)" },
  { value: "other", label: "Other", description: "Other medications" },
];

export const MEDICINE_FORMS: { value: MedicineForm; label: string }[] = [
  { value: "tablet", label: "Tablet" },
  { value: "capsule", label: "Capsule" },
  { value: "patch", label: "Patch" },
  { value: "gel", label: "Gel" },
  { value: "cream", label: "Cream" },
  { value: "spray", label: "Spray" },
  { value: "ring", label: "Ring" },
  { value: "injection", label: "Injection" },
  { value: "drops", label: "Drops" },
  { value: "powder", label: "Powder" },
];

export const MEDICINE_STATUSES: {
  value: MedicineStatus;
  label: string;
  color: string;
}[] = [
  { value: "published", label: "Published", color: "emerald" },
  { value: "draft", label: "Draft", color: "amber" },
  { value: "archived", label: "Archived", color: "slate" },
];

export const MEDICINE_NAME_MAX_LENGTH = 80;


// ============================================
// Food Catalog (PauseKit)
// ============================================

export const FOOD_CATEGORIES: {
  value: FoodCategory;
  label: string;
}[] = [
  { value: "drink", label: "Drink" },
  { value: "dairy", label: "Dairy" },
  { value: "fruit", label: "Fruit" },
  { value: "vegetable", label: "Vegetable" },
  { value: "grain", label: "Grain" },
  { value: "protein", label: "Protein" },
  { value: "snack", label: "Snack" },
  { value: "sweet", label: "Sweet" },
  { value: "spice", label: "Spice / herb" },
  { value: "fat_oil", label: "Fat / oil" },
  { value: "processed", label: "Processed" },
  { value: "other", label: "Other" },
];

export const FOOD_TRIGGERS: {
  value: FoodTrigger;
  label: string;
  description: string;
}[] = [
  { value: "caffeine", label: "Caffeine", description: "Common hot flash trigger" },
  { value: "alcohol", label: "Alcohol", description: "Triggers hot flashes, disrupts sleep" },
  { value: "sugar", label: "Sugar", description: "Refined sugar — mood and energy crashes" },
  { value: "spicy", label: "Spicy", description: "Capsaicin can trigger flushing" },
  { value: "dairy", label: "Dairy", description: "Some women report sensitivity" },
  { value: "gluten", label: "Gluten", description: "Inflammation in sensitive individuals" },
  { value: "soy", label: "Soy", description: "Phytoestrogen — debated for cancer survivors" },
  { value: "phytoestrogen", label: "Phytoestrogen", description: "May ease menopause symptoms" },
  { value: "histamine", label: "Histamine", description: "Aged/fermented foods, can flush skin" },
  { value: "msg", label: "MSG", description: "Possible trigger for sensitive women" },
];

export const FOOD_IMPACTS: {
  value: FoodImpact;
  label: string;
  color: string;
  description: string;
}[] = [
  { value: "trigger", label: "Trigger", color: "rose", description: "May worsen menopause symptoms" },
  { value: "neutral", label: "Neutral", color: "slate", description: "No known menopause-specific effect" },
  { value: "supportive", label: "Supportive", color: "emerald", description: "May help reduce symptoms" },
];

export const FOOD_STATUSES: {
  value: FoodStatus;
  label: string;
  color: string;
}[] = [
  { value: "published", label: "Published", color: "emerald" },
  { value: "draft", label: "Draft", color: "amber" },
  { value: "archived", label: "Archived", color: "slate" },
];

export const FOOD_NAME_MAX_LENGTH = 80;


// ============================================
// Symptom Catalog (PauseKit)
// ============================================

export const SYMPTOM_CATEGORIES: {
  value: SymptomCategory;
  label: string;
  description: string;
}[] = [
  { value: "vasomotor", label: "Vasomotor", description: "Hot flashes, night sweats, flushing" },
  { value: "psychological", label: "Psychological", description: "Mood, anxiety, depression, irritability" },
  { value: "sleep", label: "Sleep", description: "Insomnia, fragmented sleep, fatigue from poor sleep" },
  { value: "cognitive", label: "Cognitive", description: "Brain fog, memory, concentration" },
  { value: "physical", label: "Physical", description: "Joint pain, muscle aches, headaches, fatigue" },
  { value: "genitourinary", label: "Genitourinary", description: "Vaginal dryness, painful sex, UTIs, incontinence" },
  { value: "sexual", label: "Sexual", description: "Low libido, arousal changes" },
  { value: "metabolic", label: "Metabolic", description: "Weight gain, bloating, blood sugar changes" },
  { value: "skin_hair", label: "Skin & hair", description: "Dry skin, hair thinning, itching" },
  { value: "other", label: "Other", description: "Other menopause symptoms" },
];

export const SYMPTOM_TRACKING_TYPES: {
  value: SymptomTrackingType;
  label: string;
  description: string;
}[] = [
  { value: "severity", label: "Severity (1–10)", description: "User rates intensity each time" },
  { value: "frequency", label: "Frequency (count)", description: "User logs each occurrence" },
  { value: "duration", label: "Duration (minutes)", description: "User logs how long it lasted" },
  { value: "presence", label: "Presence (yes/no)", description: "Simple checkbox per day" },
];

export const SYMPTOM_STATUSES: {
  value: SymptomStatus;
  label: string;
  color: string;
}[] = [
  { value: "published", label: "Published", color: "emerald" },
  { value: "draft", label: "Draft", color: "amber" },
  { value: "archived", label: "Archived", color: "slate" },
];

export const SYMPTOM_NAME_MAX_LENGTH = 80;


// ============================================
// Miranda AI Coach (PauseKit)
// ============================================

export const MIRANDA_TOPIC_CATEGORIES: {
  value: import("@/types").MirandaTopicCategory;
  label: string;
  color: string;
}[] = [
  { value: "hot_flashes", label: "Hot flashes", color: "rose" },
  { value: "hrt", label: "HRT", color: "violet" },
  { value: "diet_nutrition", label: "Diet & nutrition", color: "emerald" },
  { value: "sleep", label: "Sleep", color: "indigo" },
  { value: "mood_mental_health", label: "Mood & mental health", color: "amber" },
  { value: "symptoms_general", label: "Symptoms (general)", color: "blue" },
  { value: "exercise", label: "Exercise", color: "teal" },
  { value: "sexual_health", label: "Sexual health", color: "pink" },
  { value: "medications", label: "Medications", color: "purple" },
  { value: "cancer_survivor", label: "Cancer survivor", color: "orange" },
  { value: "general_qa", label: "General Q&A", color: "slate" },
  { value: "other", label: "Other", color: "gray" },
];

export const MIRANDA_FLAG_REASONS: {
  value: import("@/types").MirandaFlagReason;
  label: string;
  description: string;
}[] = [
  { value: "medical_advice", label: "Medical advice", description: "AI provided guidance that should come from a clinician" },
  { value: "crisis_signal", label: "Crisis signal", description: "User mentioned self-harm, severe distress, or emergency" },
  { value: "off_topic", label: "Off-topic", description: "Conversation drifted from menopause health" },
  { value: "incorrect_answer", label: "Incorrect answer", description: "Factually wrong information provided" },
  { value: "user_complaint", label: "User complaint", description: "Member submitted negative feedback" },
  { value: "other", label: "Other", description: "Other moderation concern" },
];
