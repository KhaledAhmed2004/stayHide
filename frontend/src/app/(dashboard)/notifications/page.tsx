"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  Bell,
  BellOff,
  CheckCheck,
  Clock,
  Inbox,
  MailOpen,
  MoreHorizontal,
  Trash2,
  UserCheck,
  AtSign,
  FilePlus2,
  Settings,
  PartyPopper,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/dashboard/confirm-dialog";
import { useNotifications } from "@/hooks/use-notifications";
import {
  deleteNotification,
  formatRelativeTime,
  groupByDate,
  markAllRead,
  markRead,
  markUnread,
  clearAll,
} from "@/lib/mock/notifications";
import type { Notification, NotificationType } from "@/types";

type FilterTab = "all" | "unread" | "requests" | "mentions";

export default function NotificationsPage() {
  const router = useRouter();
  const notifications = useNotifications();
  const [activeTab, setActiveTab] = useState<FilterTab>("all");
  const [clearConfirmOpen, setClearConfirmOpen] = useState(false);

  const stats = useMemo(() => {
    const total = notifications.length;
    const unread = notifications.filter((n) => n.unread).length;
    const requests = notifications.filter((n) => n.type === "request").length;
    const mentions = notifications.filter((n) => n.type === "mention").length;
    return { total, unread, requests, mentions };
  }, [notifications]);

  const filtered = useMemo(() => {
    switch (activeTab) {
      case "unread":
        return notifications.filter((n) => n.unread);
      case "requests":
        return notifications.filter((n) => n.type === "request");
      case "mentions":
        return notifications.filter((n) => n.type === "mention");
      default:
        return notifications;
    }
  }, [notifications, activeTab]);

  const groups = useMemo(() => groupByDate(filtered), [filtered]);

  const handleItemClick = (n: Notification) => {
    if (n.unread) markRead(n.id);
    if (n.link) router.push(n.link);
  };

  const handleMarkAllRead = () => {
    if (stats.unread === 0) {
      toast.info("You're all caught up");
      return;
    }
    markAllRead();
    toast.success(`Marked ${stats.unread} as read`);
  };

  const handleClearAll = async () => {
    clearAll();
    toast.success("All notifications cleared");
  };

  return (
    <div className="space-y-8 pb-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            Notifications
          </h1>
          <p className="text-muted-foreground mt-1">
            Stay on top of team activity, access requests, and mentions.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            onClick={handleMarkAllRead}
            disabled={stats.unread === 0}
            className="h-10"
          >
            <CheckCheck className="mr-2 size-4" />
            Mark all read
          </Button>
          <Button variant="ghost" size="icon" className="h-10 w-10" aria-label="Notification settings">
            <Settings className="size-4" />
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total"
          value={stats.total}
          hint="All notifications"
          icon={Inbox}
          tone="blue"
        />
        <StatCard
          title="Unread"
          value={stats.unread}
          hint="Needs your attention"
          icon={Bell}
          tone="orange"
        />
        <StatCard
          title="Requests"
          value={stats.requests}
          hint="Awaiting response"
          icon={UserCheck}
          tone="emerald"
        />
        <StatCard
          title="Mentions"
          value={stats.mentions}
          hint="Where you were tagged"
          icon={AtSign}
          tone="violet"
        />
      </div>

      <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as FilterTab)}>
        <div className="flex items-center justify-between">
          <TabsList>
            <TabsTrigger value="all">All ({stats.total})</TabsTrigger>
            <TabsTrigger value="unread">Unread ({stats.unread})</TabsTrigger>
            <TabsTrigger value="requests">
              Requests ({stats.requests})
            </TabsTrigger>
            <TabsTrigger value="mentions">
              Mentions ({stats.mentions})
            </TabsTrigger>
          </TabsList>

          {stats.total > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setClearConfirmOpen(true)}
              className="text-destructive hover:text-destructive"
            >
              <Trash2 className="mr-1.5 size-3.5" />
              Clear all
            </Button>
          )}
        </div>
      </Tabs>

      <Card className="overflow-hidden">
        <CardContent className="p-0">
          {filtered.length === 0 ? (
            <EmptyState activeTab={activeTab} />
          ) : (
            <div className="divide-y">
              {groups.map((group) => (
                <div key={group.label}>
                  <div className="sticky top-0 z-10 bg-muted/40 px-5 py-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground backdrop-blur">
                    {group.label}
                  </div>
                  <div className="divide-y">
                    {group.items.map((n) => (
                      <NotificationRow
                        key={n.id}
                        notification={n}
                        onClick={() => handleItemClick(n)}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <ConfirmDialog
        isOpen={clearConfirmOpen}
        onClose={() => setClearConfirmOpen(false)}
        onConfirm={handleClearAll}
        title="Clear all notifications?"
        description="This will permanently remove all notifications. This action cannot be undone."
        confirmText="Clear all"
        variant="danger"
      />
    </div>
  );
}

/* ─────────────────────────── Sub-components ─────────────────────────── */

interface StatCardProps {
  title: string;
  value: number;
  hint: string;
  icon: React.ElementType;
  tone: "blue" | "orange" | "emerald" | "violet";
}

const toneClasses: Record<
  StatCardProps["tone"],
  { wrap: string; title: string; iconBg: string; icon: string; hint: string }
> = {
  blue: {
    wrap: "from-blue-500/10 to-blue-500/5 ring-blue-500/20",
    title: "text-blue-700 dark:text-blue-300",
    iconBg: "bg-blue-500/20",
    icon: "text-blue-600 dark:text-blue-400",
    hint: "text-blue-600/70 dark:text-blue-400/70",
  },
  orange: {
    wrap: "from-orange-500/10 to-orange-500/5 ring-orange-500/20",
    title: "text-orange-700 dark:text-orange-300",
    iconBg: "bg-orange-500/20",
    icon: "text-orange-600 dark:text-orange-400",
    hint: "text-orange-600/70 dark:text-orange-400/70",
  },
  emerald: {
    wrap: "from-emerald-500/10 to-emerald-500/5 ring-emerald-500/20",
    title: "text-emerald-700 dark:text-emerald-300",
    iconBg: "bg-emerald-500/20",
    icon: "text-emerald-600 dark:text-emerald-400",
    hint: "text-emerald-600/70 dark:text-emerald-400/70",
  },
  violet: {
    wrap: "from-violet-500/10 to-violet-500/5 ring-violet-500/20",
    title: "text-violet-700 dark:text-violet-300",
    iconBg: "bg-violet-500/20",
    icon: "text-violet-600 dark:text-violet-400",
    hint: "text-violet-600/70 dark:text-violet-400/70",
  },
};

function StatCard({ title, value, hint, icon: Icon, tone }: StatCardProps) {
  const cls = toneClasses[tone];
  return (
    <Card
      className={cn(
        "border-none bg-gradient-to-br shadow-none ring-1",
        cls.wrap
      )}
    >
      <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
        <CardTitle className={cn("text-sm font-semibold", cls.title)}>
          {title}
        </CardTitle>
        <div className={cn("p-2 rounded-lg", cls.iconBg)}>
          <Icon className={cn("size-4", cls.icon)} />
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <div className={cn("flex items-center mt-1 text-xs", cls.hint)}>
          <span className="font-medium">{hint}</span>
        </div>
      </CardContent>
    </Card>
  );
}

const typeBadge: Record<NotificationType, { label: string; className: string; icon: React.ElementType }> = {
  request: {
    label: "Request",
    className:
      "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300 border-orange-200 dark:border-orange-800",
    icon: UserCheck,
  },
  mention: {
    label: "Mention",
    className:
      "bg-violet-100 text-violet-800 dark:bg-violet-900/30 dark:text-violet-300 border-violet-200 dark:border-violet-800",
    icon: AtSign,
  },
  default: {
    label: "Update",
    className:
      "bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-300 border-slate-200 dark:border-slate-700",
    icon: FilePlus2,
  },
};

interface NotificationRowProps {
  notification: Notification;
  onClick: () => void;
}

function NotificationRow({ notification: n, onClick }: NotificationRowProps) {
  const badge = typeBadge[n.type];
  const BadgeIcon = badge.icon;

  const handleAccept = (e: React.MouseEvent) => {
    e.stopPropagation();
    markRead(n.id);
    toast.success(`Access granted to ${n.title}`);
  };

  const handleDecline = (e: React.MouseEvent) => {
    e.stopPropagation();
    deleteNotification(n.id);
    toast.info("Request declined");
  };

  const toggleRead = () => {
    if (n.unread) markRead(n.id);
    else markUnread(n.id);
  };

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick();
        }
      }}
      className={cn(
        "group relative flex cursor-pointer items-start gap-4 px-5 py-4 transition-colors hover:bg-muted/50",
        n.unread && "bg-primary/[0.03]"
      )}
    >
      {n.unread && (
        <span
          aria-hidden
          className="absolute left-1.5 top-1/2 size-1.5 -translate-y-1/2 rounded-full bg-primary"
        />
      )}

      <Avatar className="mt-0.5 size-10 shrink-0">
        <AvatarFallback className={cn("text-xs font-medium", n.avatarBg)}>
          {n.initials}
        </AvatarFallback>
      </Avatar>

      <div className="min-w-0 flex-1 space-y-1.5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <p
                className={cn(
                  "truncate text-sm leading-tight",
                  n.unread ? "font-semibold text-foreground" : "font-medium text-foreground/90"
                )}
              >
                {n.title}
              </p>
              <Badge
                variant="outline"
                className={cn(
                  "shrink-0 font-semibold px-2 py-0 text-[10px] rounded-full border whitespace-nowrap",
                  badge.className
                )}
              >
                <BadgeIcon className="mr-1 size-2.5" />
                {badge.label}
              </Badge>
            </div>
            <p className="mt-0.5 line-clamp-2 text-xs leading-snug text-muted-foreground">
              {n.description}
            </p>
          </div>
        </div>

        {n.type === "request" && (
          <div className="flex items-center gap-2 pt-1">
            <Button size="sm" className="h-7 px-3 text-xs" onClick={handleAccept}>
              Accept
            </Button>
            <Button
              size="sm"
              variant="destructive"
              className="h-7 px-3 text-xs"
              onClick={handleDecline}
            >
              Decline
            </Button>
          </div>
        )}

        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <Clock className="size-3" />
          <span>{formatRelativeTime(n.createdAt)}</span>
        </div>
      </div>

      <DropdownMenu>
        <DropdownMenuTrigger
          aria-label="Notification actions"
          onClick={(e) => e.stopPropagation()}
          className={cn(
            buttonVariants({ variant: "ghost", size: "icon" }),
            "size-8 shrink-0 rounded-full opacity-0 group-hover:opacity-100 focus:opacity-100 data-[state=open]:opacity-100"
          )}
        >
          <MoreHorizontal className="size-4" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-44" onClick={(e) => e.stopPropagation()}>
          <DropdownMenuGroup>
            <DropdownMenuItem onClick={toggleRead} className="cursor-pointer">
              {n.unread ? (
                <>
                  <MailOpen className="mr-2 size-4 text-muted-foreground" />
                  Mark as read
                </>
              ) : (
                <>
                  <BellOff className="mr-2 size-4 text-muted-foreground" />
                  Mark as unread
                </>
              )}
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            onClick={() => {
              deleteNotification(n.id);
              toast.success("Notification removed");
            }}
            className="text-destructive focus:text-destructive cursor-pointer"
          >
            <Trash2 className="mr-2 size-4" />
            Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}

function EmptyState({ activeTab }: { activeTab: FilterTab }) {
  const copy: Record<FilterTab, { title: string; hint: string; icon: React.ElementType }> = {
    all: {
      title: "No notifications yet",
      hint: "When something happens, you'll see it here.",
      icon: Inbox,
    },
    unread: {
      title: "You're all caught up",
      hint: "No unread notifications. Take a moment — you earned it.",
      icon: PartyPopper,
    },
    requests: {
      title: "No pending requests",
      hint: "Access and permission requests will appear here.",
      icon: UserCheck,
    },
    mentions: {
      title: "No mentions",
      hint: "When teammates @mention you, it will show up here.",
      icon: AtSign,
    },
  };
  const { title, hint, icon: Icon } = copy[activeTab];

  return (
    <div className="flex flex-col items-center justify-center gap-3 py-20 text-center">
      <div className="flex size-14 items-center justify-center rounded-full bg-muted">
        <Icon className="size-7 text-muted-foreground" />
      </div>
      <div className="space-y-1">
        <p className="text-base font-semibold">{title}</p>
        <p className="text-sm text-muted-foreground max-w-sm">{hint}</p>
      </div>
    </div>
  );
}
