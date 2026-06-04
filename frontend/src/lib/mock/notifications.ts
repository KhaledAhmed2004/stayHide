import type { Notification } from "@/types";

const HOUR = 60 * 60 * 1000;
const DAY = 24 * HOUR;

function hoursAgo(h: number): string {
  return new Date(Date.now() - h * HOUR).toISOString();
}

function daysAgo(d: number): string {
  return new Date(Date.now() - d * DAY).toISOString();
}

const seed: Notification[] = [
  {
    id: "n_001",
    type: "request",
    title: "Nadia Islam",
    description: "Requesting access permission to E-commerce Redesign project",
    initials: "NI",
    avatarBg: "bg-orange-500/15 text-orange-600 dark:text-orange-400",
    createdAt: hoursAgo(2),
    unread: true,
    link: "/members",
  },
  {
    id: "n_002",
    type: "default",
    title: "New project assigned",
    description: "E-commerce Redesign has been assigned to your team",
    initials: "EC",
    avatarBg: "bg-blue-500/15 text-blue-600 dark:text-blue-400",
    createdAt: hoursAgo(5),
    unread: true,
    link: "/projects",
  },
  {
    id: "n_003",
    type: "mention",
    title: "Rafiq Ahmed mentioned you",
    description: "Added you to API Integration project group discussion",
    initials: "RA",
    avatarBg: "bg-violet-500/15 text-violet-600 dark:text-violet-400",
    createdAt: hoursAgo(8),
    unread: true,
    link: "/projects",
  },
  {
    id: "n_004",
    type: "default",
    title: "Congratulations Team! 🎉",
    description: "Won the monthly best delivery badge",
    initials: "CT",
    avatarBg: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
    createdAt: daysAgo(1),
    unread: false,
  },
  {
    id: "n_005",
    type: "default",
    title: "Sprint review completed",
    description:
      "All tasks for Sprint 14 have been reviewed and approved by the team lead",
    initials: "SP",
    avatarBg: "bg-cyan-500/15 text-cyan-600 dark:text-cyan-400",
    createdAt: daysAgo(1),
    unread: false,
    link: "/projects",
  },
  {
    id: "n_006",
    type: "mention",
    title: "Tanvir Hasan commented",
    description:
      "Great work on the wireframes, let's discuss tomorrow morning",
    initials: "TH",
    avatarBg: "bg-pink-500/15 text-pink-600 dark:text-pink-400",
    createdAt: daysAgo(2),
    unread: false,
    link: "/projects",
  },
  {
    id: "n_007",
    type: "default",
    title: "Deadline reminder",
    description: "Mobile App Dashboard project deadline is in 2 days",
    initials: "DL",
    avatarBg: "bg-red-500/15 text-red-600 dark:text-red-400",
    createdAt: daysAgo(3),
    unread: false,
    link: "/projects",
  },
  {
    id: "n_008",
    type: "default",
    title: "New member joined",
    description: "Sarah Khan joined the Design team as Senior UI Designer",
    initials: "SK",
    avatarBg: "bg-indigo-500/15 text-indigo-600 dark:text-indigo-400",
    createdAt: daysAgo(5),
    unread: false,
    link: "/members",
  },
  {
    id: "n_009",
    type: "default",
    title: "Backup completed",
    description: "Weekly database backup finished successfully (4.2 GB)",
    initials: "BK",
    avatarBg: "bg-slate-500/15 text-slate-600 dark:text-slate-400",
    createdAt: daysAgo(8),
    unread: false,
  },
];

let store: Notification[] = [...seed].sort(
  (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
);
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((fn) => fn());
}

export function subscribeNotifications(fn: () => void): () => void {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

export function listNotifications(): Notification[] {
  return store;
}

export function unreadCount(): number {
  return store.filter((n) => n.unread).length;
}

export function markRead(id: string): void {
  store = store.map((n) => (n.id === id ? { ...n, unread: false } : n));
  emit();
}

export function markUnread(id: string): void {
  store = store.map((n) => (n.id === id ? { ...n, unread: true } : n));
  emit();
}

export function markAllRead(): void {
  store = store.map((n) => ({ ...n, unread: false }));
  emit();
}

export function deleteNotification(id: string): void {
  store = store.filter((n) => n.id !== id);
  emit();
}

export function clearAll(): void {
  store = [];
  emit();
}

export interface GroupedNotifications {
  label: string;
  items: Notification[];
}

export function groupByDate(items: Notification[]): GroupedNotifications[] {
  const now = Date.now();
  const startOfDay = new Date();
  startOfDay.setHours(0, 0, 0, 0);
  const todayStart = startOfDay.getTime();
  const yesterdayStart = todayStart - DAY;
  const weekStart = todayStart - 6 * DAY;

  const today: Notification[] = [];
  const yesterday: Notification[] = [];
  const thisWeek: Notification[] = [];
  const older: Notification[] = [];

  for (const n of items) {
    const t = new Date(n.createdAt).getTime();
    if (t >= todayStart) today.push(n);
    else if (t >= yesterdayStart) yesterday.push(n);
    else if (t >= weekStart) thisWeek.push(n);
    else older.push(n);
  }

  const groups: GroupedNotifications[] = [];
  if (today.length) groups.push({ label: "Today", items: today });
  if (yesterday.length) groups.push({ label: "Yesterday", items: yesterday });
  if (thisWeek.length) groups.push({ label: "This week", items: thisWeek });
  if (older.length) groups.push({ label: "Older", items: older });
  return groups;
}

export function formatRelativeTime(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const min = Math.floor(diff / 60000);
  const hr = Math.floor(min / 60);
  const day = Math.floor(hr / 24);
  if (min < 1) return "Just now";
  if (min < 60) return `${min}m ago`;
  if (hr < 24) return `${hr}h ago`;
  if (day < 7) return `${day}d ago`;
  const week = Math.floor(day / 7);
  if (week < 4) return `${week}w ago`;
  return `${Math.floor(day / 30)}mo ago`;
}
