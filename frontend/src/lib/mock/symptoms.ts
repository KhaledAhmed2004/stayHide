import type {
  Symptom,
  SymptomCategory,
  SymptomStats,
  SymptomStatus,
  SymptomTrackingType,
  FoodTrigger,
} from "@/types";

const DAY = 24 * 60 * 60 * 1000;

function daysAgo(d: number): string {
  return new Date(Date.now() - d * DAY).toISOString();
}

function uid(): string {
  return `sym_${Math.random().toString(36).slice(2, 10)}${Date.now().toString(36).slice(-4)}`;
}

interface SymptomSeed {
  id: string;
  name: string;
  aliases?: string[];
  category: SymptomCategory;
  description: string;
  trackingType: SymptomTrackingType;
  commonTriggers: FoodTrigger[];
  relatedConditions?: string[];
  prevalence: number;
  status: SymptomStatus;
  totalUserLogs: number;
  averageSeverity: number | null;
  createdDaysAgo: number;
  updatedDaysAgo: number;
}

const seedData: SymptomSeed[] = [
  // ── VASOMOTOR ──
  {
    id: "sym_001",
    name: "Hot flashes",
    aliases: ["hot flush", "vasomotor symptoms"],
    category: "vasomotor",
    description:
      "Sudden feeling of heat, often with sweating and flushing. Most common menopause symptom — affects up to 80% of women.",
    trackingType: "frequency",
    commonTriggers: ["caffeine", "alcohol", "spicy", "sugar"],
    relatedConditions: ["Night sweats", "Anxiety", "Heart palpitations"],
    prevalence: 80,
    status: "published",
    totalUserLogs: 1240,
    averageSeverity: 6.8,
    createdDaysAgo: 230,
    updatedDaysAgo: 12,
  },
  {
    id: "sym_002",
    name: "Night sweats",
    aliases: ["nocturnal hot flashes", "sleep sweats"],
    category: "vasomotor",
    description:
      "Hot flashes that wake you from sleep, often soaking pajamas and sheets. Major cause of sleep disruption.",
    trackingType: "frequency",
    commonTriggers: ["alcohol", "spicy", "caffeine"],
    relatedConditions: ["Insomnia", "Hot flashes", "Fatigue"],
    prevalence: 70,
    status: "published",
    totalUserLogs: 982,
    averageSeverity: 7.2,
    createdDaysAgo: 228,
    updatedDaysAgo: 10,
  },
  {
    id: "sym_003",
    name: "Flushing",
    aliases: ["facial flushing", "skin flushing"],
    category: "vasomotor",
    description:
      "Visible reddening of the skin, especially face and chest. Often precedes or accompanies hot flashes.",
    trackingType: "presence",
    commonTriggers: ["alcohol", "spicy", "histamine"],
    prevalence: 55,
    status: "published",
    totalUserLogs: 412,
    averageSeverity: 4.5,
    createdDaysAgo: 215,
    updatedDaysAgo: 30,
  },

  // ── PSYCHOLOGICAL ──
  {
    id: "sym_004",
    name: "Mood swings",
    aliases: ["emotional changes", "mood instability"],
    category: "psychological",
    description:
      "Rapid shifts in mood — irritability, sadness, anger — often without clear trigger.",
    trackingType: "severity",
    commonTriggers: ["sugar", "caffeine", "alcohol"],
    relatedConditions: ["Anxiety", "Depression", "Brain fog"],
    prevalence: 65,
    status: "published",
    totalUserLogs: 678,
    averageSeverity: 5.4,
    createdDaysAgo: 220,
    updatedDaysAgo: 18,
  },
  {
    id: "sym_005",
    name: "Anxiety",
    aliases: ["nervousness", "worry"],
    category: "psychological",
    description:
      "New or worsening anxiety. Hormone shifts directly affect serotonin and GABA pathways.",
    trackingType: "severity",
    commonTriggers: ["caffeine", "sugar", "alcohol"],
    relatedConditions: ["Panic attacks", "Heart palpitations", "Insomnia"],
    prevalence: 50,
    status: "published",
    totalUserLogs: 534,
    averageSeverity: 5.8,
    createdDaysAgo: 218,
    updatedDaysAgo: 22,
  },
  {
    id: "sym_006",
    name: "Depression",
    aliases: ["low mood", "sadness"],
    category: "psychological",
    description:
      "Persistent low mood, loss of interest, and feelings of hopelessness. Higher risk during perimenopause.",
    trackingType: "severity",
    commonTriggers: ["sugar", "alcohol"],
    relatedConditions: ["Anxiety", "Sleep issues", "Fatigue"],
    prevalence: 40,
    status: "published",
    totalUserLogs: 298,
    averageSeverity: 6.2,
    createdDaysAgo: 200,
    updatedDaysAgo: 28,
  },
  {
    id: "sym_007",
    name: "Irritability",
    category: "psychological",
    description: "Short fuse, easily frustrated. Often linked to sleep loss.",
    trackingType: "severity",
    commonTriggers: ["caffeine", "sugar"],
    prevalence: 58,
    status: "published",
    totalUserLogs: 412,
    averageSeverity: 5.1,
    createdDaysAgo: 195,
    updatedDaysAgo: 35,
  },

  // ── COGNITIVE ──
  {
    id: "sym_008",
    name: "Brain fog",
    aliases: ["mental fog", "cognitive cloudiness"],
    category: "cognitive",
    description:
      "Difficulty thinking clearly, slow processing, mental fatigue. Estrogen plays a key role in cognition.",
    trackingType: "severity",
    commonTriggers: ["sugar", "alcohol", "gluten"],
    relatedConditions: ["Memory issues", "Fatigue", "Sleep loss"],
    prevalence: 60,
    status: "published",
    totalUserLogs: 587,
    averageSeverity: 5.6,
    createdDaysAgo: 222,
    updatedDaysAgo: 14,
  },
  {
    id: "sym_009",
    name: "Memory lapses",
    aliases: ["forgetfulness", "memory issues"],
    category: "cognitive",
    description:
      "Forgetting names, words, why you walked into a room. Usually short-term memory.",
    trackingType: "frequency",
    commonTriggers: ["alcohol"],
    relatedConditions: ["Brain fog", "Sleep loss"],
    prevalence: 45,
    status: "published",
    totalUserLogs: 312,
    averageSeverity: 4.2,
    createdDaysAgo: 210,
    updatedDaysAgo: 25,
  },
  {
    id: "sym_010",
    name: "Difficulty concentrating",
    aliases: ["focus issues", "attention problems"],
    category: "cognitive",
    description:
      "Trouble sustaining focus on tasks, especially complex ones.",
    trackingType: "severity",
    commonTriggers: ["sugar", "caffeine"],
    prevalence: 50,
    status: "published",
    totalUserLogs: 287,
    averageSeverity: 5.0,
    createdDaysAgo: 205,
    updatedDaysAgo: 32,
  },

  // ── SLEEP ──
  {
    id: "sym_011",
    name: "Insomnia",
    aliases: ["sleeplessness", "trouble sleeping"],
    category: "sleep",
    description:
      "Difficulty falling asleep or staying asleep. Often compounded by night sweats.",
    trackingType: "severity",
    commonTriggers: ["caffeine", "alcohol", "sugar"],
    relatedConditions: ["Night sweats", "Anxiety", "Fatigue"],
    prevalence: 60,
    status: "published",
    totalUserLogs: 745,
    averageSeverity: 6.4,
    createdDaysAgo: 225,
    updatedDaysAgo: 16,
  },
  {
    id: "sym_012",
    name: "Fragmented sleep",
    aliases: ["waking up", "broken sleep"],
    category: "sleep",
    description:
      "Waking multiple times during the night. Common cause: night sweats and bladder changes.",
    trackingType: "frequency",
    commonTriggers: ["alcohol", "caffeine"],
    prevalence: 65,
    status: "published",
    totalUserLogs: 524,
    averageSeverity: 5.8,
    createdDaysAgo: 218,
    updatedDaysAgo: 20,
  },

  // ── PHYSICAL ──
  {
    id: "sym_013",
    name: "Fatigue",
    aliases: ["exhaustion", "low energy", "tiredness"],
    category: "physical",
    description:
      "Persistent tiredness despite rest. Often driven by poor sleep and hormonal shifts.",
    trackingType: "severity",
    commonTriggers: ["sugar", "alcohol"],
    relatedConditions: ["Insomnia", "Brain fog", "Depression"],
    prevalence: 70,
    status: "published",
    totalUserLogs: 892,
    averageSeverity: 6.0,
    createdDaysAgo: 222,
    updatedDaysAgo: 14,
  },
  {
    id: "sym_014",
    name: "Joint pain",
    aliases: ["arthralgia", "achy joints"],
    category: "physical",
    description:
      "Aching in joints — knees, hips, hands. Estrogen has anti-inflammatory effects on joints.",
    trackingType: "severity",
    commonTriggers: ["sugar", "gluten"],
    relatedConditions: ["Muscle aches", "Stiffness"],
    prevalence: 55,
    status: "published",
    totalUserLogs: 467,
    averageSeverity: 5.5,
    createdDaysAgo: 208,
    updatedDaysAgo: 24,
  },
  {
    id: "sym_015",
    name: "Headaches",
    aliases: ["headache", "migraine"],
    category: "physical",
    description:
      "Tension or migraine headaches. Hormonal fluctuations can trigger or worsen these.",
    trackingType: "severity",
    commonTriggers: ["caffeine", "alcohol", "histamine", "msg"],
    relatedConditions: ["Mood swings", "Sleep loss"],
    prevalence: 35,
    status: "published",
    totalUserLogs: 312,
    averageSeverity: 6.5,
    createdDaysAgo: 200,
    updatedDaysAgo: 28,
  },
  {
    id: "sym_016",
    name: "Heart palpitations",
    aliases: ["racing heart", "irregular heartbeat"],
    category: "physical",
    description:
      "Sensation of rapid, fluttering, or pounding heartbeat. Usually benign but always worth checking with a doctor.",
    trackingType: "frequency",
    commonTriggers: ["caffeine", "alcohol", "sugar"],
    relatedConditions: ["Anxiety", "Hot flashes"],
    prevalence: 30,
    status: "published",
    totalUserLogs: 167,
    averageSeverity: 5.2,
    createdDaysAgo: 195,
    updatedDaysAgo: 38,
  },
  {
    id: "sym_017",
    name: "Muscle aches",
    aliases: ["muscle pain", "myalgia"],
    category: "physical",
    description: "Diffuse muscle soreness, often worse in the morning.",
    trackingType: "severity",
    commonTriggers: ["sugar"],
    prevalence: 40,
    status: "published",
    totalUserLogs: 234,
    averageSeverity: 4.8,
    createdDaysAgo: 192,
    updatedDaysAgo: 40,
  },

  // ── GENITOURINARY ──
  {
    id: "sym_018",
    name: "Vaginal dryness",
    aliases: ["vulvovaginal atrophy", "GSM"],
    category: "genitourinary",
    description:
      "Reduced lubrication, irritation, and discomfort. Part of genitourinary syndrome of menopause.",
    trackingType: "severity",
    commonTriggers: [],
    relatedConditions: ["Painful sex", "UTIs", "Itching"],
    prevalence: 50,
    status: "published",
    totalUserLogs: 312,
    averageSeverity: 5.6,
    createdDaysAgo: 215,
    updatedDaysAgo: 22,
  },
  {
    id: "sym_019",
    name: "Painful intercourse",
    aliases: ["dyspareunia", "painful sex"],
    category: "genitourinary",
    description:
      "Pain during or after sexual activity. Often linked to vaginal dryness.",
    trackingType: "severity",
    commonTriggers: [],
    relatedConditions: ["Vaginal dryness", "Low libido"],
    prevalence: 35,
    status: "published",
    totalUserLogs: 156,
    averageSeverity: 6.2,
    createdDaysAgo: 200,
    updatedDaysAgo: 30,
  },
  {
    id: "sym_020",
    name: "Recurrent UTIs",
    aliases: ["urinary tract infections", "bladder infections"],
    category: "genitourinary",
    description:
      "More frequent urinary tract infections. Estrogen loss affects vaginal microbiome and urethral tissue.",
    trackingType: "frequency",
    commonTriggers: [],
    prevalence: 25,
    status: "published",
    totalUserLogs: 89,
    averageSeverity: 7.0,
    createdDaysAgo: 185,
    updatedDaysAgo: 35,
  },
  {
    id: "sym_021",
    name: "Urinary incontinence",
    aliases: ["bladder leakage", "stress incontinence"],
    category: "genitourinary",
    description:
      "Involuntary urine leakage with cough, laugh, or exercise. Pelvic floor changes are key.",
    trackingType: "frequency",
    commonTriggers: ["caffeine"],
    prevalence: 30,
    status: "published",
    totalUserLogs: 124,
    averageSeverity: 5.8,
    createdDaysAgo: 178,
    updatedDaysAgo: 42,
  },

  // ── SEXUAL ──
  {
    id: "sym_022",
    name: "Low libido",
    aliases: ["reduced sex drive", "low desire"],
    category: "sexual",
    description:
      "Decreased interest in sex. Multifactorial — hormonal, physical, emotional.",
    trackingType: "severity",
    commonTriggers: [],
    relatedConditions: ["Vaginal dryness", "Painful sex", "Mood changes"],
    prevalence: 40,
    status: "published",
    totalUserLogs: 198,
    averageSeverity: 5.4,
    createdDaysAgo: 195,
    updatedDaysAgo: 32,
  },

  // ── METABOLIC ──
  {
    id: "sym_023",
    name: "Weight gain",
    aliases: ["belly fat", "weight changes"],
    category: "metabolic",
    description:
      "Especially around the midsection. Metabolism slows and fat distribution shifts.",
    trackingType: "presence",
    commonTriggers: ["sugar", "alcohol"],
    prevalence: 60,
    status: "published",
    totalUserLogs: 412,
    averageSeverity: 5.0,
    createdDaysAgo: 205,
    updatedDaysAgo: 26,
  },
  {
    id: "sym_024",
    name: "Bloating",
    aliases: ["abdominal bloating", "gas"],
    category: "metabolic",
    description: "Feeling of fullness and abdominal distension.",
    trackingType: "frequency",
    commonTriggers: ["dairy", "gluten", "soy", "sugar"],
    prevalence: 45,
    status: "published",
    totalUserLogs: 245,
    averageSeverity: 4.6,
    createdDaysAgo: 195,
    updatedDaysAgo: 35,
  },

  // ── SKIN & HAIR ──
  {
    id: "sym_025",
    name: "Dry skin",
    aliases: ["skin dryness", "itchy skin"],
    category: "skin_hair",
    description:
      "Loss of skin elasticity and moisture. Estrogen affects collagen and hydration.",
    trackingType: "severity",
    commonTriggers: [],
    prevalence: 50,
    status: "published",
    totalUserLogs: 289,
    averageSeverity: 4.0,
    createdDaysAgo: 205,
    updatedDaysAgo: 28,
  },
  {
    id: "sym_026",
    name: "Hair thinning",
    aliases: ["hair loss", "thinning hair"],
    category: "skin_hair",
    description:
      "Diffuse thinning, especially at the crown. Androgen-to-estrogen ratio shifts.",
    trackingType: "presence",
    commonTriggers: [],
    prevalence: 35,
    status: "published",
    totalUserLogs: 156,
    averageSeverity: 5.5,
    createdDaysAgo: 195,
    updatedDaysAgo: 38,
  },
  {
    id: "sym_027",
    name: "Itching",
    aliases: ["pruritus", "skin itch"],
    category: "skin_hair",
    description:
      "Generalized or formication (crawling sensation). Estrogen affects skin barrier function.",
    trackingType: "severity",
    commonTriggers: ["histamine"],
    prevalence: 25,
    status: "published",
    totalUserLogs: 89,
    averageSeverity: 4.5,
    createdDaysAgo: 180,
    updatedDaysAgo: 50,
  },

  // ── DRAFT entries ──
  {
    id: "sym_028",
    name: "Tinnitus",
    aliases: ["ringing in ears", "ear ringing"],
    category: "other",
    description:
      "Ringing or buzzing in the ears. Some women report onset around menopause.",
    trackingType: "presence",
    commonTriggers: ["caffeine", "alcohol"],
    prevalence: 15,
    status: "draft",
    totalUserLogs: 0,
    averageSeverity: null,
    createdDaysAgo: 14,
    updatedDaysAgo: 14,
  },
  {
    id: "sym_029",
    name: "Burning mouth",
    aliases: ["burning tongue", "oral discomfort"],
    category: "other",
    description:
      "Burning sensation in mouth or tongue. More common in postmenopausal women.",
    trackingType: "presence",
    commonTriggers: ["spicy"],
    prevalence: 8,
    status: "draft",
    totalUserLogs: 0,
    averageSeverity: null,
    createdDaysAgo: 10,
    updatedDaysAgo: 10,
  },
];

function buildSymptom(seed: SymptomSeed): Symptom {
  return {
    id: seed.id,
    name: seed.name,
    aliases: seed.aliases ?? [],
    category: seed.category,
    description: seed.description,
    trackingType: seed.trackingType,
    commonTriggers: seed.commonTriggers,
    relatedConditions: seed.relatedConditions ?? [],
    prevalence: seed.prevalence,
    status: seed.status,
    totalUserLogs: seed.totalUserLogs,
    averageSeverity: seed.averageSeverity,
    createdAt: daysAgo(seed.createdDaysAgo),
    updatedAt: daysAgo(seed.updatedDaysAgo),
  };
}

let store: Symptom[] = seedData.map(buildSymptom);

const listeners = new Set<() => void>();
function emit() {
  listeners.forEach((fn) => fn());
}

export function subscribeSymptoms(fn: () => void): () => void {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

/* ── queries ── */
export function listSymptoms(): Symptom[] {
  return store;
}

export function getSymptom(id: string): Symptom | undefined {
  return store.find((s) => s.id === id);
}

let cachedStats: { key: Symptom[]; value: SymptomStats } | null = null;

export function computeSymptomStats(): SymptomStats {
  if (cachedStats && cachedStats.key === store) return cachedStats.value;

  const total = store.length;
  const published = store.filter((s) => s.status === "published").length;
  const draft = store.filter((s) => s.status === "draft").length;
  const archived = store.filter((s) => s.status === "archived").length;
  const totalLogs = store.reduce((sum, s) => sum + s.totalUserLogs, 0);
  const highPrevalenceCount = store.filter((s) => s.prevalence >= 60).length;

  const value: SymptomStats = {
    total,
    published,
    draft,
    archived,
    totalLogs,
    highPrevalenceCount,
  };
  cachedStats = { key: store, value };
  return value;
}

/* ── mutations ── */
export interface SymptomInput {
  name: string;
  aliases: string[];
  category: SymptomCategory;
  description: string;
  trackingType: SymptomTrackingType;
  commonTriggers: FoodTrigger[];
  relatedConditions: string[];
  prevalence: number;
  status: SymptomStatus;
}

export function createSymptom(input: SymptomInput): Symptom {
  const now = new Date().toISOString();
  const symptom: Symptom = {
    id: uid(),
    name: input.name.trim(),
    aliases: input.aliases.map((a) => a.trim()).filter(Boolean),
    category: input.category,
    description: input.description.trim(),
    trackingType: input.trackingType,
    commonTriggers: input.commonTriggers,
    relatedConditions: input.relatedConditions
      .map((c) => c.trim())
      .filter(Boolean),
    prevalence: Math.max(0, Math.min(100, input.prevalence)),
    status: input.status,
    totalUserLogs: 0,
    averageSeverity: null,
    createdAt: now,
    updatedAt: now,
  };
  store = [symptom, ...store];
  emit();
  return symptom;
}

export function updateSymptom(
  id: string,
  input: Partial<SymptomInput>
): Symptom {
  const idx = store.findIndex((s) => s.id === id);
  if (idx === -1) throw new Error("Symptom not found");
  const current = store[idx];
  const updated: Symptom = {
    ...current,
    ...(input.name !== undefined ? { name: input.name.trim() } : {}),
    ...(input.aliases !== undefined
      ? { aliases: input.aliases.map((a) => a.trim()).filter(Boolean) }
      : {}),
    ...(input.category !== undefined ? { category: input.category } : {}),
    ...(input.description !== undefined
      ? { description: input.description.trim() }
      : {}),
    ...(input.trackingType !== undefined
      ? { trackingType: input.trackingType }
      : {}),
    ...(input.commonTriggers !== undefined
      ? { commonTriggers: input.commonTriggers }
      : {}),
    ...(input.relatedConditions !== undefined
      ? {
          relatedConditions: input.relatedConditions
            .map((c) => c.trim())
            .filter(Boolean),
        }
      : {}),
    ...(input.prevalence !== undefined
      ? { prevalence: Math.max(0, Math.min(100, input.prevalence)) }
      : {}),
    ...(input.status !== undefined ? { status: input.status } : {}),
    updatedAt: new Date().toISOString(),
  };
  store = store.map((s, i) => (i === idx ? updated : s));
  emit();
  return updated;
}

export function archiveSymptom(id: string): Symptom | undefined {
  return updateSymptom(id, { status: "archived" });
}

export function publishSymptom(id: string): Symptom | undefined {
  return updateSymptom(id, { status: "published" });
}

export function duplicateSymptom(id: string): Symptom | undefined {
  const original = getSymptom(id);
  if (!original) return undefined;
  return createSymptom({
    name: `${original.name} (Copy)`,
    aliases: [...original.aliases],
    category: original.category,
    description: original.description,
    trackingType: original.trackingType,
    commonTriggers: [...original.commonTriggers],
    relatedConditions: [...original.relatedConditions],
    prevalence: original.prevalence,
    status: "draft",
  });
}

export function deleteSymptom(id: string): void {
  store = store.filter((s) => s.id !== id);
  emit();
}

export function deleteManySymptoms(ids: string[]): number {
  const set = new Set(ids);
  const before = store.length;
  store = store.filter((s) => !set.has(s.id));
  emit();
  return before - store.length;
}
