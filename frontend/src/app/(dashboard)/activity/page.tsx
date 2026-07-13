"use client";

import { useEffect, useMemo, useState } from "react";
import { adminService, type RecentActivity } from "@/services/admin.service";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  CheckCircle2,
  FileText,
  GitBranch,
  MessageSquare,
  Rocket,
  Search,
  Shield,
  UserPlus,
  Activity as ActivityIcon,
  RefreshCcw,
  Download
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";

const typeConfig: Record<
  string,
  { icon: React.ElementType; tint: string; label: string }
> = {
  REGISTRATION: {
    icon: UserPlus,
    tint: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
    label: "Registration"
  },
  SUBSCRIPTION: {
    icon: CheckCircle2,
    tint: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    label: "Subscription"
  },
  SUPPORT_TICKET: {
    icon: MessageSquare,
    tint: "bg-pink-500/10 text-pink-600 dark:text-pink-400",
    label: "Support Ticket"
  },
  default: {
    icon: ActivityIcon,
    tint: "bg-slate-500/10 text-slate-600 dark:text-slate-400",
    label: "System Event"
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
  if (day === 1) return `Yesterday`;
  return `${day}d ago`;
}

export default function ActivityPage() {
  const [allActivities, setAllActivities] = useState<RecentActivity[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState<string>("all");

  const fetchActivities = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await adminService.getRecentActivities();
      if (response.success) {
        setAllActivities(response.data);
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

  const filteredActivities = useMemo(() => {
    return allActivities.filter((a) => {
      const matchesSearch = a.title.toLowerCase().includes(search.toLowerCase());
      const matchesType = filterType === "all" || a.type === filterType;
      
      return matchesSearch && matchesType;
    });
  }, [allActivities, search, filterType]);

  // Extract unique types from data for the filter dropdown
  const availableTypes = useMemo(() => {
    const types = new Set(allActivities.map(a => a.type));
    return Array.from(types);
  }, [allActivities]);

  return (
    <div className="space-y-8 pb-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground flex items-center gap-2">
            <ActivityIcon className="size-8 text-primary" />
            Activity Log
          </h1>
          <p className="text-muted-foreground mt-1">
            Monitor all recent actions and events across the workspace.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="gap-2">
            <Download className="size-3.5" />
            Export CSV
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b pb-4">
          <div>
            <CardTitle>History</CardTitle>
            <CardDescription>
              Showing {filteredActivities.length} result{filteredActivities.length !== 1 && "s"}
            </CardDescription>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search activities..."
                className="pl-8"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <Select value={filterType} onValueChange={(val) => setFilterType(val || "all")}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="Filter by type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Activity Types</SelectItem>
                {Object.keys(typeConfig).filter(k => k !== 'default').map((typeKey) => {
                  const config = typeConfig[typeKey];
                  return (
                    <SelectItem key={typeKey} value={typeKey}>
                      <span className="flex items-center gap-2">
                        <config.icon className="h-4 w-4" />
                        {config.label}
                      </span>
                    </SelectItem>
                  );
                })}
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          {loading ? (
            <div className="p-6 space-y-6">
              {Array.from({ length: 10 }).map((_, i) => (
                <div key={i} className="flex items-start gap-4">
                  <Skeleton className="size-10 rounded-full shrink-0" />
                  <div className="space-y-2 flex-1">
                    <Skeleton className="h-5 w-2/3" />
                    <Skeleton className="h-4 w-1/4" />
                  </div>
                </div>
              ))}
            </div>
          ) : error ? (
            <div className="flex flex-col items-center justify-center p-12 text-center gap-4">
              <div className="flex size-14 items-center justify-center rounded-full bg-destructive/10">
                <RefreshCcw className="size-6 text-destructive" />
              </div>
              <div className="space-y-1">
                <p className="text-base font-semibold text-destructive">Failed to load</p>
                <p className="text-sm text-muted-foreground">{error}</p>
              </div>
              <Button variant="outline" onClick={fetchActivities}>
                Try again
              </Button>
            </div>
          ) : filteredActivities.length > 0 ? (
            <ul className="divide-y">
              {filteredActivities.map((a) => {
                const config = typeConfig[a.type] || typeConfig.default;
                const Icon = config.icon;
                
                return (
                  <li
                    key={a.id}
                    className="flex items-start gap-4 p-4 transition-colors hover:bg-muted/40 sm:px-6 sm:py-5"
                  >
                    <div className="relative shrink-0">
                      <Avatar className="size-10 border">
                        {a.image ? (
                           <AvatarImage src={a.image} alt={a.type} />
                        ) : null}
                        <AvatarFallback
                          className="text-sm font-semibold bg-primary/10 text-primary"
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
                      <p className="text-sm sm:text-base leading-snug text-foreground">
                        {a.title}
                      </p>
                      <div className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
                        <span>{formatRelative(a.timestamp)}</span>
                        <span>•</span>
                        <span className="capitalize">{a.type.toLowerCase().replace('_', ' ')}</span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          ) : (
            <div className="flex flex-col items-center justify-center gap-3 py-20 text-center">
              <div className="flex size-14 items-center justify-center rounded-full bg-muted">
                <Search className="size-6 text-muted-foreground" />
              </div>
              <div className="space-y-1">
                <p className="text-base font-semibold">No results found</p>
                <p className="text-sm text-muted-foreground max-w-sm">
                  We couldn't find any activities matching your search criteria. Try adjusting your filters.
                </p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
