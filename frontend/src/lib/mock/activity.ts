export type ActivityType =
  | "user_joined"
  | "project_completed"
  | "deployment"
  | "commit"
  | "comment"
  | "document"
  | "security";

export interface Activity {
  id: string;
  type: ActivityType;
  actor: { name: string; initials: string; color: string };
  action: string;
  target: string;
  createdAt: string;
}

function minutesAgo(m: number): string {
  return new Date(Date.now() - m * 60 * 1000).toISOString();
}

function hoursAgo(h: number): string {
  return minutesAgo(h * 60);
}

function daysAgo(d: number): string {
  return hoursAgo(d * 24);
}

export const activitiesMock: Activity[] = [
  {
    id: "a_001",
    type: "deployment",
    actor: { name: "Rafiq Ahmed", initials: "RA", color: "bg-violet-500/15 text-violet-600 dark:text-violet-400" },
    action: "deployed",
    target: "E-commerce Redesign to production",
    createdAt: minutesAgo(12),
  },
  {
    id: "a_002",
    type: "user_joined",
    actor: { name: "Eva Martinez", initials: "EM", color: "bg-blue-500/15 text-blue-600 dark:text-blue-400" },
    action: "joined",
    target: "the Engineering team",
    createdAt: minutesAgo(38),
  },
  {
    id: "a_003",
    type: "project_completed",
    actor: { name: "Carol Williams", initials: "CW", color: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400" },
    action: "completed",
    target: "Dashboard Analytics project",
    createdAt: hoursAgo(2),
  },
  {
    id: "a_004",
    type: "comment",
    actor: { name: "Tanvir Hasan", initials: "TH", color: "bg-pink-500/15 text-pink-600 dark:text-pink-400" },
    action: "commented on",
    target: "API Integration specification",
    createdAt: hoursAgo(3),
  },
  {
    id: "a_005",
    type: "commit",
    actor: { name: "Noah Kim", initials: "NK", color: "bg-indigo-500/15 text-indigo-600 dark:text-indigo-400" },
    action: "pushed 5 commits to",
    target: "feature/payment-flow",
    createdAt: hoursAgo(5),
  },
  {
    id: "a_006",
    type: "document",
    actor: { name: "Maya Patel", initials: "MP", color: "bg-cyan-500/15 text-cyan-600 dark:text-cyan-400" },
    action: "updated",
    target: "Privacy Policy",
    createdAt: hoursAgo(8),
  },
  {
    id: "a_007",
    type: "security",
    actor: { name: "Alice Johnson", initials: "AJ", color: "bg-red-500/15 text-red-600 dark:text-red-400" },
    action: "rotated",
    target: "production API keys",
    createdAt: hoursAgo(12),
  },
  {
    id: "a_008",
    type: "user_joined",
    actor: { name: "Sarah Khan", initials: "SK", color: "bg-orange-500/15 text-orange-600 dark:text-orange-400" },
    action: "joined",
    target: "the Design team",
    createdAt: hoursAgo(20),
  },
  {
    id: "a_009",
    type: "deployment",
    actor: { name: "Rafiq Ahmed", initials: "RA", color: "bg-violet-500/15 text-violet-600 dark:text-violet-400" },
    action: "deployed",
    target: "Landing Page to staging",
    createdAt: daysAgo(1),
  },
  {
    id: "a_010",
    type: "commit",
    actor: { name: "Eva Martinez", initials: "EM", color: "bg-blue-500/15 text-blue-600 dark:text-blue-400" },
    action: "pushed 2 commits to",
    target: "bugfix/header-layout",
    createdAt: daysAgo(1),
  },
  {
    id: "a_011",
    type: "security",
    actor: { name: "Alice Johnson", initials: "AJ", color: "bg-red-500/15 text-red-600 dark:text-red-400" },
    action: "enabled",
    target: "2FA for all admin accounts",
    createdAt: daysAgo(2),
  },
  {
    id: "a_012",
    type: "project_completed",
    actor: { name: "Carol Williams", initials: "CW", color: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400" },
    action: "completed",
    target: "Mobile App V2.0",
    createdAt: daysAgo(3),
  },
  {
    id: "a_013",
    type: "comment",
    actor: { name: "Maya Patel", initials: "MP", color: "bg-cyan-500/15 text-cyan-600 dark:text-cyan-400" },
    action: "commented on",
    target: "User Onboarding flow",
    createdAt: daysAgo(3),
  },
  {
    id: "a_014",
    type: "document",
    actor: { name: "Tanvir Hasan", initials: "TH", color: "bg-pink-500/15 text-pink-600 dark:text-pink-400" },
    action: "created",
    target: "Q3 Marketing Strategy",
    createdAt: daysAgo(4),
  }
];

export function getRecentActivities(limit?: number) {
  return limit ? activitiesMock.slice(0, limit) : activitiesMock;
}
