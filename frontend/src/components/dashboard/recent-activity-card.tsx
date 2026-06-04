"use client";

import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  FileText,
  GitBranch,
  MessageSquare,
  Rocket,
  Shield,
  UserPlus,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

type ActivityType =
  | "user_joined"
  | "project_completed"
  | "deployment"
  | "commit"
  | "comment"
  | "document"
  | "security";

interface Activity {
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

const activities: Activity[] = [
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
];

const typeConfig: Record<
  ActivityType,
  { icon: React.ElementType; tint: string }
> = {
  user_joined: {
    icon: UserPlus,
    tint: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  },
  project_completed: {
    icon: CheckCircle2,
    tint: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  },
  deployment: {
    icon: Rocket,
    tint: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
  },
  commit: {
    icon: GitBranch,
    tint: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400",
  },
  comment: {
    icon: MessageSquare,
    tint: "bg-pink-500/10 text-pink-600 dark:text-pink-400",
  },
  document: {
    icon: FileText,
    tint: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400",
  },
  security: {
    icon: Shield,
    tint: "bg-red-500/10 text-red-600 dark:text-red-400",
  },
};

function formatRelative(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const min = Math.floor(diff / 60000);
  const hr = Math.floor(min / 60);
  const day = Math.floor(hr / 24);
  if (min < 1) return "Just now";
  if (min < 60) return `${min}m ago`;
  if (hr < 24) return `${hr}h ago`;
  return `${day}d ago`;
}

export function RecentActivityCard() {
  return (
    <Card className="col-span-1 lg:col-span-7">
      <CardHeader className="flex flex-row items-start justify-between space-y-0">
        <div>
          <CardTitle>Recent Activity</CardTitle>
          <CardDescription>
            Latest actions across projects, deployments, and the team
          </CardDescription>
        </div>
        <Link
          href="/notifications"
          className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
        >
          View all
          <ArrowRight className="size-3.5" />
        </Link>
      </CardHeader>
      <CardContent className="p-0">
        <ScrollArea className="[&_[data-slot=scroll-area-viewport]]:max-h-[360px]">
          <ul className="relative divide-y">
            {activities.map((a) => {
              const { icon: Icon, tint } = typeConfig[a.type];
              return (
                <li
                  key={a.id}
                  className="flex items-start gap-4 px-6 py-3.5 transition-colors hover:bg-muted/40"
                >
                  <div className="relative shrink-0">
                    <Avatar className="size-9 border">
                      <AvatarFallback
                        className={cn("text-xs font-semibold", a.actor.color)}
                      >
                        {a.actor.initials}
                      </AvatarFallback>
                    </Avatar>
                    <div
                      className={cn(
                        "absolute -bottom-1 -right-1 flex size-5 items-center justify-center rounded-full ring-2 ring-background",
                        tint
                      )}
                    >
                      <Icon className="size-3" />
                    </div>
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-sm leading-snug">
                      <span className="font-semibold">{a.actor.name}</span>{" "}
                      <span className="text-muted-foreground">{a.action}</span>{" "}
                      <span className="font-medium">{a.target}</span>
                    </p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {formatRelative(a.createdAt)}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
