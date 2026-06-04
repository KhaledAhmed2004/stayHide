"use client";

import { useSyncExternalStore } from "react";
import { listUsers, subscribeUsers } from "@/lib/mock/users";
import type { ManagedUser } from "@/types";

function getSnapshot(): ManagedUser[] {
  return listUsers();
}

export function useUsers(): ManagedUser[] {
  return useSyncExternalStore(subscribeUsers, getSnapshot, getSnapshot);
}
