import type {
  Medicine,
  MedicineCategory,
  MedicineForm,
  MedicineStats,
  MedicineStatus,
} from "@/types";

const HOUR = 60 * 60 * 1000;
const DAY = 24 * HOUR;

function daysAgo(d: number): string {
  return new Date(Date.now() - d * DAY).toISOString();
}

function uid(): string {
  return `med_${Math.random().toString(36).slice(2, 10)}${Date.now().toString(36).slice(-4)}`;
}

interface MedicineSeed {
  id: string;
  brandName: string;
  genericName: string;
  category: MedicineCategory;
  form: MedicineForm;
  strengths: string[];
  prescriptionRequired: boolean;
  manufacturer: string | null;
  indications: string[];
  sideEffects: string[];
  description: string;
  status: MedicineStatus;
  totalUserLogs: number;
  createdDaysAgo: number;
  updatedDaysAgo: number;
}

const seedData: MedicineSeed[] = [
  // ── HRT ──
  {
    id: "med_001",
    brandName: "Estradot",
    genericName: "Estradiol",
    category: "hrt",
    form: "patch",
    strengths: ["25mcg", "37.5mcg", "50mcg", "75mcg", "100mcg"],
    prescriptionRequired: true,
    manufacturer: "Sandoz",
    indications: ["Hot flashes", "Night sweats", "Vaginal dryness", "Bone protection"],
    sideEffects: ["Skin irritation", "Headache", "Breast tenderness", "Nausea"],
    description:
      "Transdermal estradiol patch applied twice weekly. Bypasses liver metabolism — preferred option for many menopausal women.",
    status: "published",
    totalUserLogs: 124,
    createdDaysAgo: 180,
    updatedDaysAgo: 14,
  },
  {
    id: "med_002",
    brandName: "Estrogel",
    genericName: "Estradiol gel",
    category: "hrt",
    form: "gel",
    strengths: ["0.06% (1.25g)", "0.06% (2.5g)"],
    prescriptionRequired: true,
    manufacturer: "Besins Healthcare",
    indications: ["Hot flashes", "Night sweats", "Mood changes"],
    sideEffects: ["Skin redness", "Headache", "Breast tenderness"],
    description:
      "Pump-dispensed estradiol gel applied to arms daily. Dose-flexible alternative to patches.",
    status: "published",
    totalUserLogs: 87,
    createdDaysAgo: 165,
    updatedDaysAgo: 22,
  },
  {
    id: "med_003",
    brandName: "Utrogestan",
    genericName: "Micronized progesterone",
    category: "hrt",
    form: "capsule",
    strengths: ["100mg", "200mg"],
    prescriptionRequired: true,
    manufacturer: "Besins",
    indications: ["Combined HRT", "Sleep support", "Endometrial protection"],
    sideEffects: ["Drowsiness", "Dizziness", "Headache"],
    description:
      "Bioidentical progesterone taken at night. Required alongside estrogen for women with intact uterus.",
    status: "published",
    totalUserLogs: 152,
    createdDaysAgo: 200,
    updatedDaysAgo: 8,
  },
  {
    id: "med_004",
    brandName: "Premarin",
    genericName: "Conjugated equine estrogens",
    category: "hrt",
    form: "tablet",
    strengths: ["0.3mg", "0.45mg", "0.625mg", "0.9mg", "1.25mg"],
    prescriptionRequired: true,
    manufacturer: "Pfizer",
    indications: ["Hot flashes", "Vaginal atrophy", "Bone protection"],
    sideEffects: ["Bloating", "Breast tenderness", "Nausea", "Mood changes"],
    description:
      "Oral conjugated estrogens. Older formulation; modern guidelines often prefer transdermal estradiol due to lower clot risk.",
    status: "published",
    totalUserLogs: 41,
    createdDaysAgo: 220,
    updatedDaysAgo: 60,
  },

  // ── Vaginal estrogen ──
  {
    id: "med_005",
    brandName: "Vagifem",
    genericName: "Estradiol vaginal tablet",
    category: "vaginal_estrogen",
    form: "tablet",
    strengths: ["10mcg"],
    prescriptionRequired: true,
    manufacturer: "Novo Nordisk",
    indications: ["Vaginal dryness", "Painful intercourse", "Recurrent UTIs"],
    sideEffects: ["Mild irritation", "Discharge"],
    description:
      "Low-dose local estrogen tablet. Twice weekly after initial loading. Minimal systemic absorption.",
    status: "published",
    totalUserLogs: 96,
    createdDaysAgo: 150,
    updatedDaysAgo: 10,
  },
  {
    id: "med_006",
    brandName: "Estring",
    genericName: "Estradiol vaginal ring",
    category: "vaginal_estrogen",
    form: "ring",
    strengths: ["2mg (releases 7.5mcg/day)"],
    prescriptionRequired: true,
    manufacturer: "Pfizer",
    indications: ["Vaginal dryness", "Genitourinary syndrome of menopause"],
    sideEffects: ["Discharge", "Irritation"],
    description:
      "Soft silicone ring inserted vaginally, replaced every 90 days. Convenient for women preferring less frequent dosing.",
    status: "published",
    totalUserLogs: 38,
    createdDaysAgo: 130,
    updatedDaysAgo: 18,
  },

  // ── SSRI/SNRI (off-label for hot flashes) ──
  {
    id: "med_007",
    brandName: "Effexor XR",
    genericName: "Venlafaxine",
    category: "ssri_snri",
    form: "capsule",
    strengths: ["37.5mg", "75mg", "150mg"],
    prescriptionRequired: true,
    manufacturer: "Pfizer",
    indications: ["Hot flashes (off-label)", "Mood support", "Anxiety"],
    sideEffects: ["Nausea", "Insomnia", "Dry mouth", "Sexual dysfunction"],
    description:
      "SNRI commonly prescribed for vasomotor symptoms in cancer survivors who cannot use HRT. Start low and titrate.",
    status: "published",
    totalUserLogs: 64,
    createdDaysAgo: 175,
    updatedDaysAgo: 12,
  },
  {
    id: "med_008",
    brandName: "Brisdelle",
    genericName: "Paroxetine 7.5mg",
    category: "ssri_snri",
    form: "capsule",
    strengths: ["7.5mg"],
    prescriptionRequired: true,
    manufacturer: "Sebela Pharmaceuticals",
    indications: ["Hot flashes (FDA-approved non-hormonal option)"],
    sideEffects: ["Headache", "Fatigue", "Nausea"],
    description:
      "Only FDA-approved non-hormonal medication specifically for hot flashes. Lower dose than antidepressant paroxetine.",
    status: "published",
    totalUserLogs: 29,
    createdDaysAgo: 110,
    updatedDaysAgo: 9,
  },

  // ── Non-hormonal Rx ──
  {
    id: "med_009",
    brandName: "Veozah",
    genericName: "Fezolinetant",
    category: "non_hormonal_rx",
    form: "tablet",
    strengths: ["45mg"],
    prescriptionRequired: true,
    manufacturer: "Astellas Pharma",
    indications: ["Moderate to severe hot flashes (non-hormonal)"],
    sideEffects: ["Abdominal pain", "Diarrhea", "Insomnia", "Elevated liver enzymes"],
    description:
      "First-in-class neurokinin 3 receptor antagonist. FDA approved 2023 for hot flashes. Requires baseline liver tests.",
    status: "published",
    totalUserLogs: 18,
    createdDaysAgo: 60,
    updatedDaysAgo: 4,
  },
  {
    id: "med_010",
    brandName: "Neurontin",
    genericName: "Gabapentin",
    category: "non_hormonal_rx",
    form: "capsule",
    strengths: ["100mg", "300mg", "400mg", "600mg", "800mg"],
    prescriptionRequired: true,
    manufacturer: "Pfizer",
    indications: ["Night sweats (off-label)", "Sleep", "Restless legs"],
    sideEffects: ["Drowsiness", "Dizziness", "Weight gain"],
    description:
      "Often used for nighttime hot flashes due to sedating effect. Best taken before bed.",
    status: "published",
    totalUserLogs: 47,
    createdDaysAgo: 195,
    updatedDaysAgo: 30,
  },

  // ── Supplements ──
  {
    id: "med_011",
    brandName: "Vitamin D3",
    genericName: "Cholecalciferol",
    category: "supplement",
    form: "capsule",
    strengths: ["1000 IU", "2000 IU", "5000 IU"],
    prescriptionRequired: false,
    manufacturer: null,
    indications: ["Bone health", "Immune support", "Mood"],
    sideEffects: ["Rare at standard doses"],
    description:
      "Essential for calcium absorption and bone density. Many women in menopause are deficient.",
    status: "published",
    totalUserLogs: 218,
    createdDaysAgo: 240,
    updatedDaysAgo: 45,
  },
  {
    id: "med_012",
    brandName: "Calcium citrate",
    genericName: "Calcium citrate",
    category: "supplement",
    form: "tablet",
    strengths: ["315mg", "500mg", "630mg"],
    prescriptionRequired: false,
    manufacturer: null,
    indications: ["Bone density", "Osteoporosis prevention"],
    sideEffects: ["Constipation", "Bloating"],
    description:
      "Better absorbed than calcium carbonate, especially for women on PPIs or with low stomach acid.",
    status: "published",
    totalUserLogs: 145,
    createdDaysAgo: 235,
    updatedDaysAgo: 50,
  },
  {
    id: "med_013",
    brandName: "Omega-3 fish oil",
    genericName: "EPA + DHA",
    category: "supplement",
    form: "capsule",
    strengths: ["1000mg", "1200mg"],
    prescriptionRequired: false,
    manufacturer: null,
    indications: ["Mood", "Joint pain", "Heart health", "Dry eyes"],
    sideEffects: ["Fishy aftertaste", "Mild GI upset"],
    description:
      "May help with mood, joint pain, and cardiovascular health during menopause.",
    status: "published",
    totalUserLogs: 132,
    createdDaysAgo: 225,
    updatedDaysAgo: 38,
  },
  {
    id: "med_014",
    brandName: "Magnesium glycinate",
    genericName: "Magnesium glycinate",
    category: "supplement",
    form: "tablet",
    strengths: ["200mg", "400mg"],
    prescriptionRequired: false,
    manufacturer: null,
    indications: ["Sleep", "Muscle cramps", "Anxiety", "Migraine"],
    sideEffects: ["Loose stools at high doses"],
    description:
      "Glycinate form is well-tolerated and supports sleep, muscle relaxation, and anxiety.",
    status: "published",
    totalUserLogs: 178,
    createdDaysAgo: 220,
    updatedDaysAgo: 33,
  },

  // ── Herbal ──
  {
    id: "med_015",
    brandName: "Remifemin",
    genericName: "Black cohosh",
    category: "herbal",
    form: "tablet",
    strengths: ["20mg"],
    prescriptionRequired: false,
    manufacturer: "Enzymatic Therapy",
    indications: ["Hot flashes (mild)", "Mood swings"],
    sideEffects: ["GI upset", "Rare liver concerns"],
    description:
      "Traditional herbal remedy. Evidence is mixed; not recommended for cancer survivors without doctor approval.",
    status: "published",
    totalUserLogs: 33,
    createdDaysAgo: 190,
    updatedDaysAgo: 70,
  },
  {
    id: "med_016",
    brandName: "Estroven",
    genericName: "Soy isoflavones blend",
    category: "herbal",
    form: "capsule",
    strengths: ["Mixed blend"],
    prescriptionRequired: false,
    manufacturer: "Amerifit Brands",
    indications: ["Mild hot flashes", "Night sweats"],
    sideEffects: ["GI upset"],
    description:
      "OTC herbal blend. Caution for hormone-sensitive cancer history.",
    status: "draft",
    totalUserLogs: 0,
    createdDaysAgo: 25,
    updatedDaysAgo: 25,
  },

  // ── Sleep aid ──
  {
    id: "med_017",
    brandName: "Melatonin",
    genericName: "Melatonin",
    category: "sleep_aid",
    form: "tablet",
    strengths: ["0.5mg", "1mg", "3mg", "5mg", "10mg"],
    prescriptionRequired: false,
    manufacturer: null,
    indications: ["Sleep onset difficulty", "Jet lag"],
    sideEffects: ["Morning grogginess at high doses", "Vivid dreams"],
    description:
      "Lower doses (0.5–3mg) typically more effective. Take 30 min before bed.",
    status: "published",
    totalUserLogs: 91,
    createdDaysAgo: 210,
    updatedDaysAgo: 28,
  },

  // ── Cancer treatment (causes menopause) ──
  {
    id: "med_018",
    brandName: "Nolvadex",
    genericName: "Tamoxifen",
    category: "cancer_treatment",
    form: "tablet",
    strengths: ["10mg", "20mg"],
    prescriptionRequired: true,
    manufacturer: "AstraZeneca",
    indications: ["Hormone-receptor-positive breast cancer treatment/prevention"],
    sideEffects: [
      "Hot flashes",
      "Night sweats",
      "Vaginal dryness",
      "Mood changes",
      "Increased clot risk",
    ],
    description:
      "Selective estrogen receptor modulator. Causes menopause-like symptoms in many users. HRT contraindicated.",
    status: "published",
    totalUserLogs: 22,
    createdDaysAgo: 160,
    updatedDaysAgo: 18,
  },
  {
    id: "med_019",
    brandName: "Arimidex",
    genericName: "Anastrozole",
    category: "cancer_treatment",
    form: "tablet",
    strengths: ["1mg"],
    prescriptionRequired: true,
    manufacturer: "AstraZeneca",
    indications: ["Postmenopausal hormone-receptor-positive breast cancer"],
    sideEffects: [
      "Hot flashes",
      "Joint pain",
      "Bone loss",
      "Mood changes",
    ],
    description:
      "Aromatase inhibitor. Significantly reduces estrogen — bone density monitoring essential.",
    status: "published",
    totalUserLogs: 19,
    createdDaysAgo: 155,
    updatedDaysAgo: 21,
  },

  // ── Other ──
  {
    id: "med_020",
    brandName: "Replens",
    genericName: "Polycarbophil",
    category: "other",
    form: "gel",
    strengths: ["2.5g applicator"],
    prescriptionRequired: false,
    manufacturer: "Lil' Drug Store Products",
    indications: ["Vaginal dryness (non-hormonal)"],
    sideEffects: ["Mild irritation"],
    description:
      "Non-hormonal vaginal moisturizer. Safe for cancer survivors and those preferring no hormones.",
    status: "published",
    totalUserLogs: 76,
    createdDaysAgo: 140,
    updatedDaysAgo: 35,
  },
  {
    id: "med_021",
    brandName: "Oxybutynin",
    genericName: "Oxybutynin",
    category: "non_hormonal_rx",
    form: "tablet",
    strengths: ["2.5mg", "5mg"],
    prescriptionRequired: true,
    manufacturer: null,
    indications: ["Hot flashes (off-label)", "Overactive bladder"],
    sideEffects: ["Dry mouth", "Constipation", "Blurred vision"],
    description:
      "Anticholinergic agent shown to reduce hot flash frequency. Use with caution in older adults.",
    status: "draft",
    totalUserLogs: 0,
    createdDaysAgo: 18,
    updatedDaysAgo: 18,
  },
];

function buildMedicine(seed: MedicineSeed): Medicine {
  return {
    id: seed.id,
    brandName: seed.brandName,
    genericName: seed.genericName,
    category: seed.category,
    form: seed.form,
    strengths: seed.strengths,
    prescriptionRequired: seed.prescriptionRequired,
    manufacturer: seed.manufacturer,
    indications: seed.indications,
    sideEffects: seed.sideEffects,
    description: seed.description,
    status: seed.status,
    imageUrl: null,
    totalUserLogs: seed.totalUserLogs,
    createdAt: daysAgo(seed.createdDaysAgo),
    updatedAt: daysAgo(seed.updatedDaysAgo),
  };
}

let store: Medicine[] = seedData.map(buildMedicine);

const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((fn) => fn());
}

export function subscribeMedicines(fn: () => void): () => void {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

/* ── queries ── */
export function listMedicines(): Medicine[] {
  return store;
}

export function getMedicine(id: string): Medicine | undefined {
  return store.find((m) => m.id === id);
}

let cachedStats: { key: Medicine[]; value: MedicineStats } | null = null;

export function computeMedicineStats(): MedicineStats {
  if (cachedStats && cachedStats.key === store) return cachedStats.value;

  const total = store.length;
  const published = store.filter((m) => m.status === "published").length;
  const draft = store.filter((m) => m.status === "draft").length;
  const archived = store.filter((m) => m.status === "archived").length;
  const totalLogs = store.reduce((sum, m) => sum + m.totalUserLogs, 0);
  const rxCount = store.filter((m) => m.prescriptionRequired).length;
  const otcCount = total - rxCount;

  const value: MedicineStats = {
    total,
    published,
    draft,
    archived,
    totalLogs,
    rxCount,
    otcCount,
  };
  cachedStats = { key: store, value };
  return value;
}

/* ── mutations ── */
export interface MedicineInput {
  brandName: string;
  genericName: string;
  category: MedicineCategory;
  form: MedicineForm;
  strengths: string[];
  prescriptionRequired: boolean;
  manufacturer: string | null;
  indications: string[];
  sideEffects: string[];
  description: string;
  status: MedicineStatus;
}

export function createMedicine(input: MedicineInput): Medicine {
  const now = new Date().toISOString();
  const medicine: Medicine = {
    id: uid(),
    brandName: input.brandName.trim(),
    genericName: input.genericName.trim(),
    category: input.category,
    form: input.form,
    strengths: input.strengths.map((s) => s.trim()).filter(Boolean),
    prescriptionRequired: input.prescriptionRequired,
    manufacturer: input.manufacturer?.trim() || null,
    indications: input.indications.map((s) => s.trim()).filter(Boolean),
    sideEffects: input.sideEffects.map((s) => s.trim()).filter(Boolean),
    description: input.description.trim(),
    status: input.status,
    imageUrl: null,
    totalUserLogs: 0,
    createdAt: now,
    updatedAt: now,
  };
  store = [medicine, ...store];
  emit();
  return medicine;
}

export function updateMedicine(
  id: string,
  input: Partial<MedicineInput>
): Medicine {
  const idx = store.findIndex((m) => m.id === id);
  if (idx === -1) throw new Error("Medicine not found");
  const current = store[idx];
  const updated: Medicine = {
    ...current,
    ...(input.brandName !== undefined
      ? { brandName: input.brandName.trim() }
      : {}),
    ...(input.genericName !== undefined
      ? { genericName: input.genericName.trim() }
      : {}),
    ...(input.category !== undefined ? { category: input.category } : {}),
    ...(input.form !== undefined ? { form: input.form } : {}),
    ...(input.strengths !== undefined
      ? {
          strengths: input.strengths
            .map((s) => s.trim())
            .filter(Boolean),
        }
      : {}),
    ...(input.prescriptionRequired !== undefined
      ? { prescriptionRequired: input.prescriptionRequired }
      : {}),
    ...(input.manufacturer !== undefined
      ? { manufacturer: input.manufacturer?.trim() || null }
      : {}),
    ...(input.indications !== undefined
      ? {
          indications: input.indications
            .map((s) => s.trim())
            .filter(Boolean),
        }
      : {}),
    ...(input.sideEffects !== undefined
      ? {
          sideEffects: input.sideEffects
            .map((s) => s.trim())
            .filter(Boolean),
        }
      : {}),
    ...(input.description !== undefined
      ? { description: input.description.trim() }
      : {}),
    ...(input.status !== undefined ? { status: input.status } : {}),
    updatedAt: new Date().toISOString(),
  };
  store = store.map((m, i) => (i === idx ? updated : m));
  emit();
  return updated;
}

export function archiveMedicine(id: string): Medicine | undefined {
  return updateMedicine(id, { status: "archived" });
}

export function publishMedicine(id: string): Medicine | undefined {
  return updateMedicine(id, { status: "published" });
}

export function duplicateMedicine(id: string): Medicine | undefined {
  const original = getMedicine(id);
  if (!original) return undefined;
  return createMedicine({
    brandName: `${original.brandName} (Copy)`,
    genericName: original.genericName,
    category: original.category,
    form: original.form,
    strengths: [...original.strengths],
    prescriptionRequired: original.prescriptionRequired,
    manufacturer: original.manufacturer,
    indications: [...original.indications],
    sideEffects: [...original.sideEffects],
    description: original.description,
    status: "draft",
  });
}

export function deleteMedicine(id: string): void {
  store = store.filter((m) => m.id !== id);
  emit();
}

export function deleteManyMedicines(ids: string[]): number {
  const set = new Set(ids);
  const before = store.length;
  store = store.filter((m) => !set.has(m.id));
  emit();
  return before - store.length;
}
