"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  UserPlus,
  MessageSquare,
  Activity as ActivityIcon,
  RefreshCcw
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { adminService, type RecentActivity } from "@/services/admin.service";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";

const typeConfig: Record<
  string,
  { icon: React.ElementType; tint: string }
> = {
  REGISTRATION: {
    icon: UserPlus,
    tint: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  },
  SUBSCRIPTION: {
    icon: CheckCircle2,
    tint: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  },
  SUPPORT_TICKET: {
    icon: MessageSquare,
    tint: "bg-pink-500/10 text-pink-600 dark:text-pink-400",
  },
  default: {
    icon: ActivityIcon,
    tint: "bg-slate-500/10 text-slate-600 dark:text-slate-400",
  }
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
  const [activities, setActivities] = useState<RecentActivity[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchActivities = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await adminService.getRecentActivities();
      if (response.success) {
        // limit to 8 in the card
        setActivities(response.data.slice(0, 8));
      } else {
        setError(response.message || "Failed to fetch activities");
      }
    } catch (err) {
      setError("An error occurred while fetching activities");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchActivities();
  }, []);

  return (
    <Card className="h-full flex flex-col">
      <CardHeader className="flex flex-row items-start justify-between space-y-0">
        <div>
          <CardTitle>Recent Activity</CardTitle>
          <CardDescription>
            Latest actions across projects, deployments, and the team
          </CardDescription>
        </div>
        <Link
          href="/activity"
          className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
        >
          View all
          <ArrowRight className="size-3.5" />
        </Link>
      </CardHeader>
      <CardContent className="p-0 flex-1 overflow-hidden">
        <ScrollArea className="h-full max-h-[360px]">
          {loading ? (
            <div className="p-6 space-y-4">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="flex items-center gap-4">
                  <Skeleton className="size-9 rounded-full" />
                  <div className="space-y-2 flex-1">
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-3 w-1/4" />
                  </div>
                </div>
              ))}
            </div>
          ) : error ? (
            <div className="flex flex-col items-center justify-center p-8 text-center gap-3">
              <p className="text-sm text-destructive">{error}</p>
              <Button variant="outline" size="sm" onClick={fetchActivities}>
                <RefreshCcw className="mr-2 size-3" /> Retry
              </Button>
            </div>
          ) : activities.length === 0 ? (
            <div className="p-8 text-center text-sm text-muted-foreground">
              No recent activities found.
            </div>
          ) : (
            <ul className="relative divide-y">
              {activities.map((a) => {
                const config = typeConfig[a.type] || typeConfig.default;
                const Icon = config.icon;
                
                return (
                  <li
                    key={a.id}
                    className="flex items-start gap-4 px-6 py-3.5 transition-colors hover:bg-muted/40"
                  >
                    <div className="relative shrink-0">
                      <Avatar className="size-9 border">
                        {a.image ? (
                           <AvatarImage src={a.image} alt={a.type} />
                        ) : null}
                        <AvatarFallback
                          className="text-xs font-semibold bg-primary/10 text-primary"
                        >
                          {a.type.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div
                        className={cn(
                          "absolute -bottom-1 -right-1 flex size-5 items-center justify-center rounded-full ring-2 ring-background",
                          config.tint
                        )}
                      >
                        <Icon className="size-3" />
                      </div>
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-sm leading-snug text-foreground">
                        {a.title}
                      </p>
                      <div className="mt-0.5 flex items-center gap-2 text-xs text-muted-foreground">
                        <span>{formatRelative(a.timestamp)}</span>
                        <span>•</span>
                        <span className="capitalize">{a.type.toLowerCase().replace('_', ' ')}</span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
