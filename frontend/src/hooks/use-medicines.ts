"use client";

import { useSyncExternalStore } from "react";
import {
  computeMedicineStats,
  getMedicine,
  listMedicines,
  subscribeMedicines,
} from "@/lib/mock/medicines";
import type { Medicine, MedicineStats } from "@/types";

export function useMedicines(): Medicine[] {
  return useSyncExternalStore(subscribeMedicines, listMedicines, listMedicines);
}

export function useMedicineStats(): MedicineStats {
  return useSyncExternalStore(
    subscribeMedicines,
    computeMedicineStats,
    computeMedicineStats
  );
}

export function useMedicine(id: string | null): Medicine | undefined {
  const safeId = id ?? "";
  return useSyncExternalStore(
    subscribeMedicines,
    () => (safeId ? getMedicine(safeId) : undefined),
    () => (safeId ? getMedicine(safeId) : undefined)
  );
}
