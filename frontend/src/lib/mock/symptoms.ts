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
    category: "vasomotor",
    description: "Sudden feeling of heat, often with sweating and flushing. Most common menopause symptom — affects up to 80% of women.",
    trackingType: "frequency",
    commonTriggers: [],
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
    category: "vasomotor",
    description: "Hot flashes that wake you from sleep, often soaking pajamas and sheets. Major cause of sleep disruption.",
    trackingType: "frequency",
    commonTriggers: [],
    prevalence: 70,
    status: "published",
    totalUserLogs: 982,
    averageSeverity: 7.2,
    createdDaysAgo: 228,
    updatedDaysAgo: 10,
  },

  // ── COGNITIVE ──
  {
    id: "sym_008",
    name: "Brain fog",
    category: "cognitive",
    description: "Difficulty thinking clearly, slow processing, mental fatigue. Estrogen plays a key role in cognition.",
    trackingType: "severity",
    commonTriggers: [],
    prevalence: 60,
    status: "published",
    totalUserLogs: 587,
    averageSeverity: 5.6,
    createdDaysAgo: 222,
    updatedDaysAgo: 14,
  },

  // ── PHYSICAL ──
  {
    id: "sym_014",
    name: "Joint pain",
    category: "physical",
    description: "Aching in joints — knees, hips, hands. Estrogen has anti-inflammatory effects on joints.",
    trackingType: "severity",
    commonTriggers: [],
    prevalence: 55,
    status: "published",
    totalUserLogs: 467,
    averageSeverity: 5.5,
    createdDaysAgo: 208,
    updatedDaysAgo: 24,
  },
  {
    id: "sym_013",
    name: "Fatigue",
    category: "physical",
    description: "Persistent tiredness despite rest. Often driven by poor sleep and hormonal shifts.",
    trackingType: "severity",
    commonTriggers: [],
    prevalence: 70,
    status: "published",
    totalUserLogs: 892,
    averageSeverity: 6.0,
    createdDaysAgo: 222,
    updatedDaysAgo: 14,
  },

  // ── PSYCHOLOGICAL ──
  {
    id: "sym_005",
    name: "Anxiety",
    category: "psychological",
    description: "New or worsening anxiety. Hormone shifts directly affect serotonin and GABA pathways.",
    trackingType: "severity",
    commonTriggers: [],
    prevalence: 50,
    status: "published",
    totalUserLogs: 534,
    averageSeverity: 5.8,
    createdDaysAgo: 218,
    updatedDaysAgo: 22,
  },
  {
    id: "sym_004",
    name: "Mood swings",
    category: "psychological",
    description: "Rapid shifts in mood — irritability, sadness, anger — often without clear trigger.",
    trackingType: "severity",
    commonTriggers: [],
    prevalence: 65,
    status: "published",
    totalUserLogs: 678,
    averageSeverity: 5.4,
    createdDaysAgo: 220,
    updatedDaysAgo: 18,
  },

  // ── SLEEP ──
  {
    id: "sym_011",
    name: "Sleep",
    category: "sleep",
    description: "Difficulty falling asleep or staying asleep. Often compounded by night sweats.",
    trackingType: "severity",
    commonTriggers: [],
    prevalence: 60,
    status: "published",
    totalUserLogs: 745,
    averageSeverity: 6.4,
    createdDaysAgo: 225,
    updatedDaysAgo: 16,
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
