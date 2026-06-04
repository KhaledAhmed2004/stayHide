import type {
  Food,
  FoodCategory,
  FoodImpact,
  FoodStats,
  FoodStatus,
  FoodTrigger,
} from "@/types";

const DAY = 24 * 60 * 60 * 1000;

function daysAgo(d: number): string {
  return new Date(Date.now() - d * DAY).toISOString();
}

function uid(): string {
  return `food_${Math.random().toString(36).slice(2, 10)}${Date.now().toString(36).slice(-4)}`;
}

interface FoodSeed {
  id: string;
  name: string;
  aliases?: string[];
  category: FoodCategory;
  triggers: FoodTrigger[];
  impact: FoodImpact;
  description: string;
  servingNote?: string;
  status: FoodStatus;
  totalUserLogs: number;
  createdDaysAgo: number;
  updatedDaysAgo: number;
}

const seedData: FoodSeed[] = [
  // ── DRINKS ── (mostly triggers)
  {
    id: "food_001",
    name: "Coffee",
    aliases: ["espresso", "cappuccino", "latte"],
    category: "drink",
    triggers: ["caffeine"],
    impact: "trigger",
    description:
      "Caffeine commonly triggers hot flashes, sleep disruption, and anxiety in menopausal women.",
    servingNote: "1 cup (240ml)",
    status: "published",
    totalUserLogs: 412,
    createdDaysAgo: 220,
    updatedDaysAgo: 14,
  },
  {
    id: "food_002",
    name: "Black tea",
    aliases: ["english breakfast", "earl grey"],
    category: "drink",
    triggers: ["caffeine"],
    impact: "trigger",
    description: "Less caffeine than coffee, but still a common trigger for some.",
    servingNote: "1 cup (240ml)",
    status: "published",
    totalUserLogs: 187,
    createdDaysAgo: 215,
    updatedDaysAgo: 22,
  },
  {
    id: "food_003",
    name: "Green tea",
    category: "drink",
    triggers: ["caffeine"],
    impact: "neutral",
    description:
      "Lower caffeine than black tea. Catechins may have mild benefits but caffeine still affects sensitive women.",
    servingNote: "1 cup",
    status: "published",
    totalUserLogs: 98,
    createdDaysAgo: 200,
    updatedDaysAgo: 30,
  },
  {
    id: "food_004",
    name: "Red wine",
    aliases: ["wine", "merlot", "cabernet"],
    category: "drink",
    triggers: ["alcohol", "histamine", "sugar"],
    impact: "trigger",
    description:
      "Alcohol and histamine make red wine a top trigger for hot flashes and night sweats.",
    servingNote: "5 oz (150ml)",
    status: "published",
    totalUserLogs: 245,
    createdDaysAgo: 218,
    updatedDaysAgo: 18,
  },
  {
    id: "food_005",
    name: "Beer",
    category: "drink",
    triggers: ["alcohol", "gluten", "sugar"],
    impact: "trigger",
    description:
      "Alcohol disrupts sleep and triggers vasomotor symptoms. Gluten in regular beer.",
    servingNote: "12 oz (355ml)",
    status: "published",
    totalUserLogs: 89,
    createdDaysAgo: 210,
    updatedDaysAgo: 35,
  },
  {
    id: "food_006",
    name: "Soy milk",
    aliases: ["soya milk"],
    category: "drink",
    triggers: ["soy", "phytoestrogen"],
    impact: "supportive",
    description:
      "Phytoestrogens may help with hot flashes. Cancer survivors should consult their oncologist.",
    servingNote: "1 cup (240ml)",
    status: "published",
    totalUserLogs: 134,
    createdDaysAgo: 195,
    updatedDaysAgo: 25,
  },

  // ── PROTEIN ──
  {
    id: "food_007",
    name: "Tofu",
    category: "protein",
    triggers: ["soy", "phytoestrogen"],
    impact: "supportive",
    description:
      "Rich in isoflavones (phytoestrogens). Soy foods may reduce hot flashes for some women.",
    servingNote: "1/2 cup",
    status: "published",
    totalUserLogs: 156,
    createdDaysAgo: 190,
    updatedDaysAgo: 20,
  },
  {
    id: "food_008",
    name: "Edamame",
    category: "protein",
    triggers: ["soy", "phytoestrogen"],
    impact: "supportive",
    description: "Whole soybeans — protein, fiber, and phytoestrogens.",
    servingNote: "1/2 cup shelled",
    status: "published",
    totalUserLogs: 78,
    createdDaysAgo: 180,
    updatedDaysAgo: 28,
  },
  {
    id: "food_009",
    name: "Salmon",
    aliases: ["wild salmon"],
    category: "protein",
    triggers: [],
    impact: "supportive",
    description:
      "Rich in omega-3s — supports mood, joint health, and heart during menopause.",
    servingNote: "3.5 oz (100g)",
    status: "published",
    totalUserLogs: 198,
    createdDaysAgo: 200,
    updatedDaysAgo: 16,
  },
  {
    id: "food_010",
    name: "Chicken breast",
    category: "protein",
    triggers: [],
    impact: "neutral",
    description: "Lean protein — supports muscle maintenance.",
    servingNote: "4 oz (113g)",
    status: "published",
    totalUserLogs: 287,
    createdDaysAgo: 220,
    updatedDaysAgo: 40,
  },
  {
    id: "food_011",
    name: "Eggs",
    category: "protein",
    triggers: [],
    impact: "neutral",
    description: "High-quality protein, vitamin D, and choline.",
    servingNote: "1 large egg",
    status: "published",
    totalUserLogs: 312,
    createdDaysAgo: 225,
    updatedDaysAgo: 38,
  },

  // ── SWEETS / SUGAR ──
  {
    id: "food_012",
    name: "Dark chocolate",
    aliases: ["chocolate"],
    category: "sweet",
    triggers: ["caffeine", "sugar"],
    impact: "trigger",
    description:
      "Contains caffeine and theobromine. Small amounts may be fine; large amounts trigger hot flashes.",
    servingNote: "1 oz (28g)",
    status: "published",
    totalUserLogs: 167,
    createdDaysAgo: 198,
    updatedDaysAgo: 30,
  },
  {
    id: "food_013",
    name: "Refined sugar / candy",
    aliases: ["candy", "sweets", "lollies"],
    category: "sweet",
    triggers: ["sugar"],
    impact: "trigger",
    description:
      "Blood sugar spikes can worsen mood swings, energy crashes, and trigger hot flashes.",
    servingNote: "1 piece / 1 oz",
    status: "published",
    totalUserLogs: 122,
    createdDaysAgo: 188,
    updatedDaysAgo: 33,
  },
  {
    id: "food_014",
    name: "Soda",
    aliases: ["soft drink", "cola", "pepsi", "coke"],
    category: "drink",
    triggers: ["sugar", "caffeine"],
    impact: "trigger",
    description:
      "Sugar and often caffeine. Diet versions still affect blood sugar regulation for some.",
    servingNote: "12 oz (355ml)",
    status: "published",
    totalUserLogs: 95,
    createdDaysAgo: 175,
    updatedDaysAgo: 41,
  },

  // ── SPICES ──
  {
    id: "food_015",
    name: "Hot peppers",
    aliases: ["chili", "jalapeño", "habanero", "cayenne"],
    category: "spice",
    triggers: ["spicy"],
    impact: "trigger",
    description:
      "Capsaicin raises body temperature and is a well-known hot flash trigger.",
    servingNote: "any amount",
    status: "published",
    totalUserLogs: 84,
    createdDaysAgo: 170,
    updatedDaysAgo: 45,
  },
  {
    id: "food_016",
    name: "Curry",
    aliases: ["spicy curry", "indian curry"],
    category: "spice",
    triggers: ["spicy"],
    impact: "trigger",
    description: "Spicy preparations can trigger flushing and night sweats.",
    servingNote: "1 cup",
    status: "published",
    totalUserLogs: 67,
    createdDaysAgo: 165,
    updatedDaysAgo: 50,
  },

  // ── DAIRY ──
  {
    id: "food_017",
    name: "Greek yogurt",
    aliases: ["yogurt"],
    category: "dairy",
    triggers: ["dairy"],
    impact: "supportive",
    description:
      "Calcium and probiotics support bone health and gut. Dairy may bother some — track to find out.",
    servingNote: "1 cup (245g)",
    status: "published",
    totalUserLogs: 178,
    createdDaysAgo: 195,
    updatedDaysAgo: 24,
  },
  {
    id: "food_018",
    name: "Aged cheese",
    aliases: ["parmesan", "cheddar", "blue cheese"],
    category: "dairy",
    triggers: ["dairy", "histamine"],
    impact: "trigger",
    description:
      "Aged cheeses contain histamine and tyramine — can trigger flushing and migraines.",
    servingNote: "1 oz (28g)",
    status: "published",
    totalUserLogs: 52,
    createdDaysAgo: 160,
    updatedDaysAgo: 55,
  },

  // ── GRAINS ──
  {
    id: "food_019",
    name: "Whole grain oats",
    aliases: ["oatmeal", "rolled oats"],
    category: "grain",
    triggers: ["gluten"],
    impact: "supportive",
    description:
      "Fiber, lignans, and slow-release carbs — stabilizes blood sugar and supports digestion.",
    servingNote: "1/2 cup dry",
    status: "published",
    totalUserLogs: 234,
    createdDaysAgo: 210,
    updatedDaysAgo: 22,
  },
  {
    id: "food_020",
    name: "Flaxseed",
    aliases: ["ground flax", "linseed"],
    category: "grain",
    triggers: ["phytoestrogen"],
    impact: "supportive",
    description:
      "Lignans (phytoestrogens) and omega-3s. Often added to yogurt or smoothies.",
    servingNote: "1 tbsp ground",
    status: "published",
    totalUserLogs: 89,
    createdDaysAgo: 185,
    updatedDaysAgo: 27,
  },
  {
    id: "food_021",
    name: "Brown rice",
    category: "grain",
    triggers: [],
    impact: "neutral",
    description: "Complex carb with fiber. Steady energy.",
    servingNote: "1/2 cup cooked",
    status: "published",
    totalUserLogs: 156,
    createdDaysAgo: 200,
    updatedDaysAgo: 33,
  },
  {
    id: "food_022",
    name: "White bread",
    category: "grain",
    triggers: ["gluten", "sugar"],
    impact: "trigger",
    description:
      "Refined carbs spike blood sugar. May worsen mood swings and brain fog.",
    servingNote: "1 slice",
    status: "published",
    totalUserLogs: 102,
    createdDaysAgo: 180,
    updatedDaysAgo: 50,
  },

  // ── FRUITS / VEGETABLES ──
  {
    id: "food_023",
    name: "Berries",
    aliases: ["blueberries", "strawberries", "raspberries"],
    category: "fruit",
    triggers: [],
    impact: "supportive",
    description: "Antioxidants support brain health and reduce inflammation.",
    servingNote: "1 cup",
    status: "published",
    totalUserLogs: 198,
    createdDaysAgo: 205,
    updatedDaysAgo: 19,
  },
  {
    id: "food_024",
    name: "Leafy greens",
    aliases: ["spinach", "kale", "arugula"],
    category: "vegetable",
    triggers: [],
    impact: "supportive",
    description:
      "Calcium, iron, magnesium, and folate — bone health and energy.",
    servingNote: "2 cups raw",
    status: "published",
    totalUserLogs: 211,
    createdDaysAgo: 215,
    updatedDaysAgo: 17,
  },
  {
    id: "food_025",
    name: "Avocado",
    category: "fruit",
    triggers: [],
    impact: "supportive",
    description:
      "Healthy fats, potassium, and fiber. Helps with heart health and satiety.",
    servingNote: "1/2 medium",
    status: "published",
    totalUserLogs: 167,
    createdDaysAgo: 192,
    updatedDaysAgo: 25,
  },

  // ── FATS / NUTS ──
  {
    id: "food_026",
    name: "Walnuts",
    category: "fat_oil",
    triggers: [],
    impact: "supportive",
    description:
      "Plant-based omega-3s (ALA), magnesium, and phytoestrogens.",
    servingNote: "1 oz (about 14 halves)",
    status: "published",
    totalUserLogs: 78,
    createdDaysAgo: 180,
    updatedDaysAgo: 35,
  },
  {
    id: "food_027",
    name: "Olive oil",
    aliases: ["extra virgin olive oil", "evoo"],
    category: "fat_oil",
    triggers: [],
    impact: "supportive",
    description:
      "Mediterranean diet staple — anti-inflammatory polyphenols.",
    servingNote: "1 tbsp",
    status: "published",
    totalUserLogs: 145,
    createdDaysAgo: 200,
    updatedDaysAgo: 28,
  },

  // ── PROCESSED ──
  {
    id: "food_028",
    name: "Processed meats",
    aliases: ["bacon", "sausage", "deli meat", "hot dogs"],
    category: "processed",
    triggers: ["histamine", "msg"],
    impact: "trigger",
    description:
      "High sodium, nitrates, and additives. Linked to inflammation and cardiovascular risk.",
    servingNote: "2 slices / 1 link",
    status: "published",
    totalUserLogs: 64,
    createdDaysAgo: 165,
    updatedDaysAgo: 60,
  },

  // ── DRAFT / NEW ENTRIES ──
  {
    id: "food_029",
    name: "Kombucha",
    category: "drink",
    triggers: ["histamine", "caffeine"],
    impact: "neutral",
    description:
      "Fermented tea — small caffeine + histamine. Probiotic benefits but can be a trigger.",
    servingNote: "8 oz (240ml)",
    status: "draft",
    totalUserLogs: 0,
    createdDaysAgo: 12,
    updatedDaysAgo: 12,
  },
  {
    id: "food_030",
    name: "Bone broth",
    category: "drink",
    triggers: ["histamine"],
    impact: "neutral",
    description:
      "Collagen and minerals. May help with joint health but high in histamine.",
    servingNote: "1 cup",
    status: "draft",
    totalUserLogs: 0,
    createdDaysAgo: 8,
    updatedDaysAgo: 8,
  },
];

function buildFood(seed: FoodSeed): Food {
  return {
    id: seed.id,
    name: seed.name,
    aliases: seed.aliases ?? [],
    category: seed.category,
    triggers: seed.triggers,
    impact: seed.impact,
    description: seed.description,
    servingNote: seed.servingNote ?? null,
    status: seed.status,
    totalUserLogs: seed.totalUserLogs,
    createdAt: daysAgo(seed.createdDaysAgo),
    updatedAt: daysAgo(seed.updatedDaysAgo),
  };
}

let store: Food[] = seedData.map(buildFood);

const listeners = new Set<() => void>();
function emit() {
  listeners.forEach((fn) => fn());
}

export function subscribeFoods(fn: () => void): () => void {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

/* ── queries ── */
export function listFoods(): Food[] {
  return store;
}

export function getFood(id: string): Food | undefined {
  return store.find((f) => f.id === id);
}

let cachedStats: { key: Food[]; value: FoodStats } | null = null;

export function computeFoodStats(): FoodStats {
  if (cachedStats && cachedStats.key === store) return cachedStats.value;

  const total = store.length;
  const published = store.filter((f) => f.status === "published").length;
  const draft = store.filter((f) => f.status === "draft").length;
  const archived = store.filter((f) => f.status === "archived").length;
  const totalLogs = store.reduce((sum, f) => sum + f.totalUserLogs, 0);
  const triggerCount = store.filter((f) => f.impact === "trigger").length;
  const supportiveCount = store.filter((f) => f.impact === "supportive").length;

  const value: FoodStats = {
    total,
    published,
    draft,
    archived,
    totalLogs,
    triggerCount,
    supportiveCount,
  };
  cachedStats = { key: store, value };
  return value;
}

/* ── mutations ── */
export interface FoodInput {
  name: string;
  aliases: string[];
  category: FoodCategory;
  triggers: FoodTrigger[];
  impact: FoodImpact;
  description: string;
  servingNote: string | null;
  status: FoodStatus;
}

export function createFood(input: FoodInput): Food {
  const now = new Date().toISOString();
  const food: Food = {
    id: uid(),
    name: input.name.trim(),
    aliases: input.aliases.map((a) => a.trim()).filter(Boolean),
    category: input.category,
    triggers: input.triggers,
    impact: input.impact,
    description: input.description.trim(),
    servingNote: input.servingNote?.trim() || null,
    status: input.status,
    totalUserLogs: 0,
    createdAt: now,
    updatedAt: now,
  };
  store = [food, ...store];
  emit();
  return food;
}

export function updateFood(id: string, input: Partial<FoodInput>): Food {
  const idx = store.findIndex((f) => f.id === id);
  if (idx === -1) throw new Error("Food not found");
  const current = store[idx];
  const updated: Food = {
    ...current,
    ...(input.name !== undefined ? { name: input.name.trim() } : {}),
    ...(input.aliases !== undefined
      ? { aliases: input.aliases.map((a) => a.trim()).filter(Boolean) }
      : {}),
    ...(input.category !== undefined ? { category: input.category } : {}),
    ...(input.triggers !== undefined ? { triggers: input.triggers } : {}),
    ...(input.impact !== undefined ? { impact: input.impact } : {}),
    ...(input.description !== undefined
      ? { description: input.description.trim() }
      : {}),
    ...(input.servingNote !== undefined
      ? { servingNote: input.servingNote?.trim() || null }
      : {}),
    ...(input.status !== undefined ? { status: input.status } : {}),
    updatedAt: new Date().toISOString(),
  };
  store = store.map((f, i) => (i === idx ? updated : f));
  emit();
  return updated;
}

export function archiveFood(id: string): Food | undefined {
  return updateFood(id, { status: "archived" });
}

export function publishFood(id: string): Food | undefined {
  return updateFood(id, { status: "published" });
}

export function duplicateFood(id: string): Food | undefined {
  const original = getFood(id);
  if (!original) return undefined;
  return createFood({
    name: `${original.name} (Copy)`,
    aliases: [...original.aliases],
    category: original.category,
    triggers: [...original.triggers],
    impact: original.impact,
    description: original.description,
    servingNote: original.servingNote,
    status: "draft",
  });
}

export function deleteFood(id: string): void {
  store = store.filter((f) => f.id !== id);
  emit();
}

export function deleteManyFoods(ids: string[]): number {
  const set = new Set(ids);
  const before = store.length;
  store = store.filter((f) => !set.has(f.id));
  emit();
  return before - store.length;
}
