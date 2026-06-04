"use client";

import { useSyncExternalStore } from "react";
import {
  listNotifications,
  subscribeNotifications,
} from "@/lib/mock/notifications";
import type { Notification } from "@/types";

function getSnapshot(): Notification[] {
  return listNotifications();
}

function getServerSnapshot(): Notification[] {
  return listNotifications();
}

export function useNotifications(): Notification[] {
  return useSyncExternalStore(
    subscribeNotifications,
    getSnapshot,
    getServerSnapshot
  );
}
