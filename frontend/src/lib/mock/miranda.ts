import type {
  KnowledgeArticle,
  KnowledgeArticleStatus,
  MirandaFlagReason,
  MirandaSession,
  MirandaSessionStatus,
  MirandaStats,
  MirandaTopicCategory,
} from "@/types";

const MIN = 60 * 1000;
const HOUR = 60 * MIN;
const DAY = 24 * HOUR;

function minsAgo(m: number): string {
  return new Date(Date.now() - m * MIN).toISOString();
}
function hoursAgo(h: number): string {
  return new Date(Date.now() - h * HOUR).toISOString();
}
function daysAgo(d: number): string {
  return new Date(Date.now() - d * DAY).toISOString();
}

function uid(prefix: string): string {
  return `${prefix}_${Math.random().toString(36).slice(2, 10)}${Date.now().toString(36).slice(-4)}`;
}

/* ── Sessions ── */
interface SessionSeed {
  id: string;
  memberId: string;
  memberName: string;
  topic: MirandaTopicCategory;
  startedMinsAgo: number;
  endedMinsAgo: number | null;
  durationSeconds: number;
  messageCount: number;
  status: MirandaSessionStatus;
  helpful: boolean | null;
  flagged: boolean;
  flagReason: MirandaFlagReason | null;
  summary: string;
}

const sessionSeeds: SessionSeed[] = [
  // Active right now
  {
    id: "ms_001",
    memberId: "u_001",
    memberName: "Sarah Mitchell",
    topic: "hot_flashes",
    startedMinsAgo: 3,
    endedMinsAgo: null,
    durationSeconds: 180,
    messageCount: 6,
    status: "in_progress",
    helpful: null,
    flagged: false,
    flagReason: null,
    summary:
      "Member asking about evening hot flashes after wine — Miranda explaining alcohol-vasomotor link.",
  },
  {
    id: "ms_002",
    memberId: "u_004",
    memberName: "Maria Gonzalez",
    topic: "hrt",
    startedMinsAgo: 8,
    endedMinsAgo: null,
    durationSeconds: 480,
    messageCount: 11,
    status: "in_progress",
    helpful: null,
    flagged: false,
    flagReason: null,
    summary:
      "POI member exploring HRT options — discussion on transdermal vs oral estradiol.",
  },

  // Recent completed
  {
    id: "ms_003",
    memberId: "u_002",
    memberName: "Priya Patel",
    topic: "diet_nutrition",
    startedMinsAgo: 45,
    endedMinsAgo: 30,
    durationSeconds: 900,
    messageCount: 18,
    status: "completed",
    helpful: true,
    flagged: false,
    flagReason: null,
    summary:
      "Asked about phytoestrogen-rich foods. Miranda recommended flaxseed, soy, and lentils with caveat for cancer survivors.",
  },
  {
    id: "ms_004",
    memberId: "u_003",
    memberName: "Jennifer Lawson",
    topic: "cancer_survivor",
    startedMinsAgo: 90,
    endedMinsAgo: 60,
    durationSeconds: 1800,
    messageCount: 24,
    status: "completed",
    helpful: true,
    flagged: false,
    flagReason: null,
    summary:
      "Breast cancer survivor asking about non-hormonal options. Miranda discussed Veozah, gabapentin, and Brisdelle.",
  },
  {
    id: "ms_005",
    memberId: "u_005",
    memberName: "Emily Chen",
    topic: "sleep",
    startedMinsAgo: 180,
    endedMinsAgo: 165,
    durationSeconds: 540,
    messageCount: 9,
    status: "completed",
    helpful: true,
    flagged: false,
    flagReason: null,
    summary:
      "Insomnia + night sweats discussion. Miranda suggested magnesium glycinate + sleep hygiene tips.",
  },
  {
    id: "ms_006",
    memberId: "u_007",
    memberName: "Anjali Desai",
    topic: "mood_mental_health",
    startedMinsAgo: 240,
    endedMinsAgo: 220,
    durationSeconds: 720,
    messageCount: 14,
    status: "completed",
    helpful: false,
    flagged: false,
    flagReason: null,
    summary:
      "Anxiety and irritability discussion. Member rated unhelpful — felt response was generic.",
  },

  // Flagged sessions
  {
    id: "ms_007",
    memberId: "u_009",
    memberName: "Tina Ramirez",
    topic: "medications",
    startedMinsAgo: 360,
    endedMinsAgo: 345,
    durationSeconds: 480,
    messageCount: 12,
    status: "flagged",
    helpful: null,
    flagged: true,
    flagReason: "medical_advice",
    summary:
      "Member asked about adjusting tamoxifen dose. Miranda flagged for review — referred to oncologist.",
  },
  {
    id: "ms_008",
    memberId: "u_006",
    memberName: "Linda Foster",
    topic: "mood_mental_health",
    startedMinsAgo: 480,
    endedMinsAgo: 470,
    durationSeconds: 360,
    messageCount: 8,
    status: "flagged",
    helpful: null,
    flagged: true,
    flagReason: "crisis_signal",
    summary:
      "Member expressed feelings of hopelessness. Miranda surfaced crisis resources and flagged for human follow-up.",
  },
  {
    id: "ms_009",
    memberId: "u_008",
    memberName: "Rebecca Hayes",
    topic: "hrt",
    startedMinsAgo: 720,
    endedMinsAgo: 700,
    durationSeconds: 540,
    messageCount: 10,
    status: "flagged",
    helpful: false,
    flagged: true,
    flagReason: "incorrect_answer",
    summary:
      "Reported Miranda gave outdated dosing info. QA team is reviewing the response.",
  },

  // Older completed
  {
    id: "ms_010",
    memberId: "u_011",
    memberName: "Dr. Sandra Cole",
    topic: "general_qa",
    startedMinsAgo: 60 * 24 * 1,
    endedMinsAgo: 60 * 24 * 1 - 20,
    durationSeconds: 1200,
    messageCount: 18,
    status: "completed",
    helpful: true,
    flagged: false,
    flagReason: null,
    summary:
      "Healthcare professional testing Miranda's clinical accuracy. Positive feedback overall.",
  },
  {
    id: "ms_011",
    memberId: "u_012",
    memberName: "Margaret O'Brien",
    topic: "exercise",
    startedMinsAgo: 60 * 24 * 1 + 60,
    endedMinsAgo: 60 * 24 * 1 + 50,
    durationSeconds: 600,
    messageCount: 11,
    status: "completed",
    helpful: true,
    flagged: false,
    flagReason: null,
    summary:
      "Ovarian cancer survivor asking about safe strength training. Miranda recommended low-impact + bone density focus.",
  },
  {
    id: "ms_012",
    memberId: "u_017",
    memberName: "Rachel Mendez",
    topic: "hot_flashes",
    startedMinsAgo: 60 * 24 * 2,
    endedMinsAgo: 60 * 24 * 2 - 25,
    durationSeconds: 1500,
    messageCount: 22,
    status: "completed",
    helpful: true,
    flagged: false,
    flagReason: null,
    summary:
      "Trial member asking about chemo-induced hot flashes. Comprehensive trigger review.",
  },
  {
    id: "ms_013",
    memberId: "u_002",
    memberName: "Priya Patel",
    topic: "sexual_health",
    startedMinsAgo: 60 * 24 * 3,
    endedMinsAgo: 60 * 24 * 3 - 15,
    durationSeconds: 900,
    messageCount: 13,
    status: "completed",
    helpful: true,
    flagged: false,
    flagReason: null,
    summary:
      "Vaginal dryness + libido discussion. Miranda explained vaginal estrogen options + non-hormonal moisturizers.",
  },
  {
    id: "ms_014",
    memberId: "u_010",
    memberName: "Karen Whitman",
    topic: "symptoms_general",
    startedMinsAgo: 60 * 24 * 4,
    endedMinsAgo: 60 * 24 * 4 - 5,
    durationSeconds: 240,
    messageCount: 4,
    status: "abandoned",
    helpful: null,
    flagged: false,
    flagReason: null,
    summary:
      "Member asked initial question but did not continue conversation.",
  },
];

const sessions: MirandaSession[] = sessionSeeds.map((seed) => ({
  id: seed.id,
  memberId: seed.memberId,
  memberName: seed.memberName,
  topic: seed.topic,
  startedAt: minsAgo(seed.startedMinsAgo),
  endedAt: seed.endedMinsAgo === null ? null : minsAgo(seed.endedMinsAgo),
  durationSeconds: seed.durationSeconds,
  messageCount: seed.messageCount,
  status: seed.status,
  helpful: seed.helpful,
  flagged: seed.flagged,
  flagReason: seed.flagReason,
  summary: seed.summary,
}));

/* ── Knowledge articles ── */
interface ArticleSeed {
  id: string;
  title: string;
  category: MirandaTopicCategory;
  content: string;
  citations: string[];
  status: KnowledgeArticleStatus;
  usageCount: number;
  lastUsedHoursAgo: number | null;
  createdDaysAgo: number;
  updatedDaysAgo: number;
}

const articleSeeds: ArticleSeed[] = [
  {
    id: "ka_001",
    title: "Hot flash triggers and management",
    category: "hot_flashes",
    content:
      "Hot flashes are sudden vasomotor episodes affecting up to 80% of menopausal women. Common triggers include alcohol, caffeine, spicy foods, sugar, and stress. Management strategies include trigger avoidance, layered clothing, paced breathing, cooling techniques, and where appropriate HRT or non-hormonal options like Veozah (fezolinetant), SSRIs/SNRIs, or gabapentin.",
    citations: [
      "NAMS 2023 Position Statement",
      "Menopause Society Hot Flash Guidelines",
    ],
    status: "published",
    usageCount: 487,
    lastUsedHoursAgo: 0.05,
    createdDaysAgo: 200,
    updatedDaysAgo: 14,
  },
  {
    id: "ka_002",
    title: "HRT options: transdermal vs oral",
    category: "hrt",
    content:
      "Transdermal estradiol (patches, gels, sprays) bypasses first-pass liver metabolism and is associated with lower clot risk than oral estrogen. Modern guidelines often recommend transdermal as first-line, especially for women with metabolic syndrome, migraine with aura, or higher VTE risk. Always pair with progesterone if uterus intact.",
    citations: ["IMS 2024 Guidelines", "NICE NG23"],
    status: "published",
    usageCount: 312,
    lastUsedHoursAgo: 0.5,
    createdDaysAgo: 195,
    updatedDaysAgo: 18,
  },
  {
    id: "ka_003",
    title: "Cancer survivor: non-hormonal options",
    category: "cancer_survivor",
    content:
      "For breast cancer survivors and women on tamoxifen/aromatase inhibitors, HRT is typically contraindicated. Non-hormonal options include Veozah (fezolinetant), Brisdelle (paroxetine 7.5mg, FDA-approved for hot flashes), Effexor (venlafaxine), gabapentin, oxybutynin, and lifestyle interventions. Always coordinate with oncology team.",
    citations: [
      "ASCO Symptom Management Guidelines",
      "St Gallen Consensus 2023",
    ],
    status: "published",
    usageCount: 189,
    lastUsedHoursAgo: 1,
    createdDaysAgo: 180,
    updatedDaysAgo: 22,
  },
  {
    id: "ka_004",
    title: "Diet-symptom correlation patterns",
    category: "diet_nutrition",
    content:
      "Common dietary triggers: caffeine, alcohol, spicy foods, refined sugar, aged cheeses (histamine). Supportive foods: phytoestrogen-rich (soy, flaxseed, legumes), omega-3 rich (salmon, walnuts), calcium-rich (leafy greens, yogurt), and Mediterranean-style eating. The PauseKit correlation tracker identifies personalized triggers within 7+ days of consistent logging.",
    citations: ["NAMS Lifestyle Recommendations"],
    status: "published",
    usageCount: 245,
    lastUsedHoursAgo: 2,
    createdDaysAgo: 175,
    updatedDaysAgo: 25,
  },
  {
    id: "ka_005",
    title: "Sleep optimization for menopause",
    category: "sleep",
    content:
      "Menopause sleep issues stem from night sweats, anxiety, and shifts in melatonin/cortisol. Strategies: cool bedroom (65–68°F), moisture-wicking sleepwear, magnesium glycinate 200–400mg, melatonin 0.5–3mg, sleep hygiene, CBT-I. HRT often improves sleep when night sweats are the cause.",
    citations: ["AASM Menopause Sleep Guidelines"],
    status: "published",
    usageCount: 198,
    lastUsedHoursAgo: 4,
    createdDaysAgo: 165,
    updatedDaysAgo: 30,
  },
  {
    id: "ka_006",
    title: "Mood, anxiety, and depression",
    category: "mood_mental_health",
    content:
      "Estrogen decline directly affects serotonin and GABA pathways, raising risk of new-onset or worsening anxiety and depression during perimenopause. SSRIs/SNRIs can help both mood and hot flashes. HRT may stabilize mood when started during the menopause transition. Always screen for crisis signals and refer to clinician for moderate-severe cases.",
    citations: ["ACOG Practice Bulletin"],
    status: "published",
    usageCount: 167,
    lastUsedHoursAgo: 6,
    createdDaysAgo: 160,
    updatedDaysAgo: 35,
  },
  {
    id: "ka_007",
    title: "Vaginal and urinary symptoms (GSM)",
    category: "sexual_health",
    content:
      "Genitourinary syndrome of menopause (GSM) includes vaginal dryness, painful intercourse, recurrent UTIs, and incontinence. Local vaginal estrogen (Vagifem, Estring, creams) is highly effective with minimal systemic absorption — generally considered safe even for many cancer survivors with oncologist clearance. Non-hormonal moisturizers (Replens) are an alternative.",
    citations: ["NAMS GSM Position Statement"],
    status: "published",
    usageCount: 134,
    lastUsedHoursAgo: 8,
    createdDaysAgo: 155,
    updatedDaysAgo: 38,
  },
  {
    id: "ka_008",
    title: "Exercise during menopause",
    category: "exercise",
    content:
      "Aim for 150 min/week moderate aerobic + 2x strength training + balance work. Strength training is critical for bone density (peak loss in early postmenopause). Yoga and Pilates support flexibility and reduce stress. Avoid overtraining — cortisol can worsen symptoms.",
    citations: ["ACSM Guidelines"],
    status: "published",
    usageCount: 89,
    lastUsedHoursAgo: 12,
    createdDaysAgo: 150,
    updatedDaysAgo: 45,
  },

  // Drafts
  {
    id: "ka_009",
    title: "Brain fog: causes and strategies",
    category: "mood_mental_health",
    content:
      "Cognitive symptoms during menopause are real and estrogen-mediated. Strategies: prioritize sleep, omega-3s, exercise, mindfulness, avoiding alcohol, treating underlying mood/sleep issues.",
    citations: [],
    status: "draft",
    usageCount: 0,
    lastUsedHoursAgo: null,
    createdDaysAgo: 5,
    updatedDaysAgo: 5,
  },
  {
    id: "ka_010",
    title: "Crisis signals — when to escalate",
    category: "mood_mental_health",
    content:
      "Internal moderation rule: Miranda must surface crisis hotline (988 in US) and flag for human review when user mentions self-harm, suicidal ideation, or severe distress. Never provide therapy.",
    citations: ["Internal AI safety policy v2"],
    status: "published",
    usageCount: 8,
    lastUsedHoursAgo: 480,
    createdDaysAgo: 90,
    updatedDaysAgo: 60,
  },
];

const articles: KnowledgeArticle[] = articleSeeds.map((seed) => ({
  id: seed.id,
  title: seed.title,
  category: seed.category,
  content: seed.content,
  citations: seed.citations,
  status: seed.status,
  usageCount: seed.usageCount,
  lastUsedAt:
    seed.lastUsedHoursAgo === null ? null : hoursAgo(seed.lastUsedHoursAgo),
  createdAt: daysAgo(seed.createdDaysAgo),
  updatedAt: daysAgo(seed.updatedDaysAgo),
}));

/* ── Stores ── */
let sessionStore: MirandaSession[] = sessions;
let articleStore: KnowledgeArticle[] = articles;

const listeners = new Set<() => void>();
function emit() {
  listeners.forEach((fn) => fn());
}

export function subscribeMiranda(fn: () => void): () => void {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

/* ── Sessions queries ── */
export function listMirandaSessions(): MirandaSession[] {
  return sessionStore;
}

export function getMirandaSession(id: string): MirandaSession | undefined {
  return sessionStore.find((s) => s.id === id);
}

/* ── Articles queries ── */
export function listKnowledgeArticles(): KnowledgeArticle[] {
  return articleStore;
}

export function getKnowledgeArticle(
  id: string
): KnowledgeArticle | undefined {
  return articleStore.find((a) => a.id === id);
}

/* ── Stats ── */
let cachedStats: {
  sessKey: MirandaSession[];
  artKey: KnowledgeArticle[];
  value: MirandaStats;
} | null = null;

export function computeMirandaStats(): MirandaStats {
  if (
    cachedStats &&
    cachedStats.sessKey === sessionStore &&
    cachedStats.artKey === articleStore
  ) {
    return cachedStats.value;
  }

  const total = sessionStore.length;
  const oneWeekAgo = Date.now() - 7 * DAY;
  const sessionsThisWeek = sessionStore.filter(
    (s) => new Date(s.startedAt).getTime() > oneWeekAgo
  ).length;
  const activeNow = sessionStore.filter(
    (s) => s.status === "in_progress"
  ).length;
  const flaggedCount = sessionStore.filter((s) => s.flagged).length;

  const rated = sessionStore.filter((s) => s.helpful !== null);
  const thumbsUp = rated.filter((s) => s.helpful === true).length;
  const thumbsUpRate =
    rated.length === 0 ? 0 : Math.round((thumbsUp / rated.length) * 100);

  const completed = sessionStore.filter(
    (s) => s.status === "completed" || s.status === "flagged"
  );
  const avgSessionMinutes =
    completed.length === 0
      ? 0
      : Math.round(
          completed.reduce((sum, s) => sum + s.durationSeconds, 0) /
            completed.length /
            60
        );
  const avgMessagesPerSession =
    completed.length === 0
      ? 0
      : Math.round(
          completed.reduce((sum, s) => sum + s.messageCount, 0) /
            completed.length
        );

  // Top topic
  const topicCounts = new Map<MirandaTopicCategory, number>();
  sessionStore.forEach((s) => {
    topicCounts.set(s.topic, (topicCounts.get(s.topic) ?? 0) + 1);
  });
  let topTopic: MirandaTopicCategory | null = null;
  let topCount = 0;
  topicCounts.forEach((count, topic) => {
    if (count > topCount) {
      topTopic = topic;
      topCount = count;
    }
  });

  const knowledgeArticlesPublished = articleStore.filter(
    (a) => a.status === "published"
  ).length;

  const value: MirandaStats = {
    totalSessions: total,
    sessionsThisWeek,
    activeNow,
    flaggedCount,
    thumbsUpRate,
    avgSessionMinutes,
    avgMessagesPerSession,
    knowledgeArticlesPublished,
    topTopic,
  };

  cachedStats = {
    sessKey: sessionStore,
    artKey: articleStore,
    value,
  };
  return value;
}

/* ── Mutations: Sessions ── */
export function resolveFlaggedSession(id: string): MirandaSession | undefined {
  const idx = sessionStore.findIndex((s) => s.id === id);
  if (idx === -1) return undefined;
  const updated: MirandaSession = {
    ...sessionStore[idx],
    flagged: false,
    flagReason: null,
    status: "completed",
  };
  sessionStore = sessionStore.map((s, i) => (i === idx ? updated : s));
  emit();
  return updated;
}

export function flagSession(
  id: string,
  reason: MirandaFlagReason
): MirandaSession | undefined {
  const idx = sessionStore.findIndex((s) => s.id === id);
  if (idx === -1) return undefined;
  const updated: MirandaSession = {
    ...sessionStore[idx],
    flagged: true,
    flagReason: reason,
    status: "flagged",
  };
  sessionStore = sessionStore.map((s, i) => (i === idx ? updated : s));
  emit();
  return updated;
}

/* ── Mutations: Articles ── */
export interface ArticleInput {
  title: string;
  category: MirandaTopicCategory;
  content: string;
  citations: string[];
  status: KnowledgeArticleStatus;
}

export function createArticle(input: ArticleInput): KnowledgeArticle {
  const now = new Date().toISOString();
  const article: KnowledgeArticle = {
    id: uid("ka"),
    title: input.title.trim(),
    category: input.category,
    content: input.content.trim(),
    citations: input.citations.map((c) => c.trim()).filter(Boolean),
    status: input.status,
    usageCount: 0,
    lastUsedAt: null,
    createdAt: now,
    updatedAt: now,
  };
  articleStore = [article, ...articleStore];
  emit();
  return article;
}

export function updateArticle(
  id: string,
  input: Partial<ArticleInput>
): KnowledgeArticle {
  const idx = articleStore.findIndex((a) => a.id === id);
  if (idx === -1) throw new Error("Article not found");
  const current = articleStore[idx];
  const updated: KnowledgeArticle = {
    ...current,
    ...(input.title !== undefined ? { title: input.title.trim() } : {}),
    ...(input.category !== undefined ? { category: input.category } : {}),
    ...(input.content !== undefined ? { content: input.content.trim() } : {}),
    ...(input.citations !== undefined
      ? { citations: input.citations.map((c) => c.trim()).filter(Boolean) }
      : {}),
    ...(input.status !== undefined ? { status: input.status } : {}),
    updatedAt: new Date().toISOString(),
  };
  articleStore = articleStore.map((a, i) => (i === idx ? updated : a));
  emit();
  return updated;
}

export function deleteArticle(id: string): void {
  articleStore = articleStore.filter((a) => a.id !== id);
  emit();
}
