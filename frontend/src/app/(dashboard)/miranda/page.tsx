"use client";

import { useMemo, useState } from "react";
import { toast } from "sonner";
import {
  Activity,
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  Flag,
  MessageSquare,
  MoreHorizontal,
  Pencil,
  Plus,
  Search,
  Sparkles,
  ThumbsUp,
  Trash2,
  X,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ConfirmDialog } from "@/components/dashboard/confirm-dialog";
import { ArticleFormModal } from "@/components/miranda/article-form-modal";
import {
  MIRANDA_FLAG_REASONS,
  MIRANDA_TOPIC_CATEGORIES,
} from "@/constants";
import {
  useKnowledgeArticles,
  useMirandaSessions,
  useMirandaStats,
} from "@/hooks/use-miranda";
import {
  deleteArticle,
  resolveFlaggedSession,
} from "@/lib/mock/miranda";
import { cn } from "@/lib/utils";
import type {
  KnowledgeArticle,
  MirandaFlagReason,
  MirandaSession,
  MirandaTopicCategory,
} from "@/types";

const TOPIC_LABELS: Record<MirandaTopicCategory, string> =
  MIRANDA_TOPIC_CATEGORIES.reduce(
    (acc, t) => ({ ...acc, [t.value]: t.label }),
    {} as Record<MirandaTopicCategory, string>
  );

const FLAG_LABELS: Record<MirandaFlagReason, string> =
  MIRANDA_FLAG_REASONS.reduce(
    (acc, f) => ({ ...acc, [f.value]: f.label }),
    {} as Record<MirandaFlagReason, string>
  );

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((p) => p[0])
    .filter(Boolean)
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

function relativeTime(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const min = Math.floor(diff / 60_000);
  const hr = Math.floor(min / 60);
  const day = Math.floor(hr / 24);
  if (min < 1) return "Just now";
  if (min < 60) return `${min}m ago`;
  if (hr < 24) return `${hr}h ago`;
  if (day < 30) return `${day}d ago`;
  return `${Math.floor(day / 30)}mo ago`;
}

function formatDuration(seconds: number): string {
  if (seconds < 60) return `${seconds}s`;
  return `${Math.round(seconds / 60)}m`;
}

export default function MirandaPage() {
  const stats = useMirandaStats();

  return (
    <div className="space-y-8 pb-10">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="inline-flex items-center gap-2 text-3xl font-bold tracking-tight">
            <Sparkles className="size-7 text-primary" />
            Miranda AI Coach
          </h1>
          <p className="text-muted-foreground mt-1">
            Monitor AI conversations, manage knowledge base, and review flagged
            sessions.
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Sessions this week"
          value={stats.sessionsThisWeek}
          hint={`${stats.totalSessions} total · ${stats.activeNow} active now`}
          icon={MessageSquare}
          tone="violet"
        />
        <StatCard
          title="Helpful rate"
          value={`${stats.thumbsUpRate}%`}
          hint={`Based on ${stats.totalSessions} rated sessions`}
          icon={ThumbsUp}
          tone={
            stats.thumbsUpRate >= 80
              ? "emerald"
              : stats.thumbsUpRate >= 60
              ? "amber"
              : "rose"
          }
        />
        <StatCard
          title="Flagged for review"
          value={stats.flaggedCount}
          hint={
            stats.flaggedCount > 0 ? "Needs admin attention" : "All clear"
          }
          icon={Flag}
          tone={stats.flaggedCount > 0 ? "rose" : "emerald"}
        />
        <StatCard
          title="Knowledge articles"
          value={stats.knowledgeArticlesPublished}
          hint={`Avg session: ${stats.avgSessionMinutes}m · ${stats.avgMessagesPerSession} msgs`}
          icon={BookOpen}
          tone="blue"
        />
      </div>

      <Tabs defaultValue="sessions" className="space-y-5">
        <TabsList>
          <TabsTrigger value="sessions">Sessions</TabsTrigger>
          <TabsTrigger value="flagged">
            Flagged ({stats.flaggedCount})
          </TabsTrigger>
          <TabsTrigger value="knowledge">Knowledge base</TabsTrigger>
        </TabsList>

        <TabsContent value="sessions" className="space-y-4">
          <SessionsTab />
        </TabsContent>

        <TabsContent value="flagged" className="space-y-4">
          <FlaggedTab />
        </TabsContent>

        <TabsContent value="knowledge" className="space-y-4">
          <KnowledgeTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}

/* ── Sessions Tab ── */
function SessionsTab() {
  const sessions = useMirandaSessions();
  const [search, setSearch] = useState("");
  const [topicFilter, setTopicFilter] = useState<
    "all" | MirandaTopicCategory
  >("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return sessions
      .filter((s) => {
        if (topicFilter !== "all" && s.topic !== topicFilter) return false;
        if (statusFilter !== "all" && s.status !== statusFilter) return false;
        if (!q) return true;
        return (
          s.memberName.toLowerCase().includes(q) ||
          s.summary.toLowerCase().includes(q)
        );
      })
      .sort(
        (a, b) =>
          new Date(b.startedAt).getTime() - new Date(a.startedAt).getTime()
      );
  }, [sessions, search, topicFilter, statusFilter]);

  return (
    <>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search member or summary..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-10 pl-9"
          />
        </div>
        <Select
          value={topicFilter}
          onValueChange={(v) => {
            setTopicFilter((v ?? "all") as "all" | MirandaTopicCategory);
          }}
        >
          <SelectTrigger className="h-10 w-full sm:w-48">
            <SelectValue placeholder="Topic" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All topics</SelectItem>
            {MIRANDA_TOPIC_CATEGORIES.map((t) => (
              <SelectItem key={t.value} value={t.value}>
                {t.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select
          value={statusFilter}
          onValueChange={(v) => setStatusFilter(v ?? "all")}
        >
          <SelectTrigger className="h-10 w-full sm:w-40">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All status</SelectItem>
            <SelectItem value="in_progress">In progress</SelectItem>
            <SelectItem value="completed">Completed</SelectItem>
            <SelectItem value="flagged">Flagged</SelectItem>
            <SelectItem value="abandoned">Abandoned</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Card className="overflow-hidden">
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-muted/30">
              <TableRow className="hover:bg-transparent">
                <TableHead>Member</TableHead>
                <TableHead>Topic</TableHead>
                <TableHead>Summary</TableHead>
                <TableHead>Duration</TableHead>
                <TableHead>Feedback</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Started</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((s) => (
                <SessionRow key={s.id} session={s} />
              ))}
            </TableBody>
          </Table>
          {filtered.length === 0 && (
            <div className="flex flex-col items-center gap-2 py-16 text-center">
              <MessageSquare className="size-7 text-muted-foreground" />
              <p className="text-sm font-medium">No sessions match filters</p>
            </div>
          )}
        </CardContent>
      </Card>
    </>
  );
}

function SessionRow({ session }: { session: MirandaSession }) {
  const isLive = session.status === "in_progress";
  return (
    <TableRow className="hover:bg-muted/40">
      <TableCell>
        <div className="flex items-center gap-2.5 min-w-0">
          <Avatar className="size-8 border">
            <AvatarFallback className="bg-muted text-[10px] font-semibold text-muted-foreground">
              {getInitials(session.memberName)}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">
              {session.memberName}
            </p>
            <p className="text-[11px] text-muted-foreground">
              {session.messageCount} messages
            </p>
          </div>
        </div>
      </TableCell>
      <TableCell>
        <Badge variant="outline" className="text-[10px] font-bold">
          {TOPIC_LABELS[session.topic]}
        </Badge>
      </TableCell>
      <TableCell className="max-w-md">
        <p className="line-clamp-2 text-xs text-muted-foreground leading-relaxed">
          {session.summary}
        </p>
      </TableCell>
      <TableCell className="text-sm text-muted-foreground">
        {formatDuration(session.durationSeconds)}
      </TableCell>
      <TableCell>
        {session.helpful === true ? (
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
            <ThumbsUp className="size-3" />
            Helpful
          </span>
        ) : session.helpful === false ? (
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-rose-700 dark:text-rose-400">
            👎 Unhelpful
          </span>
        ) : (
          <span className="text-xs text-muted-foreground">—</span>
        )}
      </TableCell>
      <TableCell>
        <span
          className={cn(
            "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase",
            isLive
              ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400"
              : session.status === "flagged"
              ? "bg-rose-500/15 text-rose-700 dark:text-rose-400"
              : session.status === "abandoned"
              ? "bg-slate-500/15 text-slate-700 dark:text-slate-400"
              : "bg-blue-500/15 text-blue-700 dark:text-blue-400"
          )}
        >
          {isLive && (
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
              <span className="relative inline-flex size-1.5 rounded-full bg-emerald-500" />
            </span>
          )}
          {session.status.replace("_", " ")}
        </span>
      </TableCell>
      <TableCell className="text-sm text-muted-foreground">
        {relativeTime(session.startedAt)}
      </TableCell>
    </TableRow>
  );
}

/* ── Flagged Tab ── */
function FlaggedTab() {
  const sessions = useMirandaSessions();
  const flagged = sessions.filter((s) => s.flagged);

  if (flagged.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center gap-3 py-16 text-center">
          <div className="flex size-12 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
            <CheckCircle2 className="size-6" />
          </div>
          <div>
            <p className="text-base font-semibold">No flagged sessions</p>
            <p className="mt-0.5 text-sm text-muted-foreground">
              All Miranda conversations look healthy.
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-3">
      {flagged.map((s) => (
        <FlaggedCard key={s.id} session={s} />
      ))}
    </div>
  );
}

function FlaggedCard({ session }: { session: MirandaSession }) {
  const handleResolve = () => {
    resolveFlaggedSession(session.id);
    toast.success("Session marked as resolved");
  };

  const reasonColor =
    session.flagReason === "crisis_signal"
      ? "border-rose-500/50 bg-rose-50/50 dark:bg-rose-950/20"
      : session.flagReason === "medical_advice"
      ? "border-amber-500/50 bg-amber-50/50 dark:bg-amber-950/20"
      : "border-border";

  return (
    <Card className={cn("overflow-hidden", reasonColor)}>
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-rose-500/15 px-2 py-0.5 text-[10px] font-bold uppercase text-rose-700 dark:text-rose-400">
                <Flag className="size-3" />
                {session.flagReason
                  ? FLAG_LABELS[session.flagReason]
                  : "Flagged"}
              </span>
              <Badge variant="outline" className="text-[10px] font-bold">
                {TOPIC_LABELS[session.topic]}
              </Badge>
            </div>
            <div className="mt-2 flex items-center gap-2">
              <Avatar className="size-7 border">
                <AvatarFallback className="bg-muted text-[9px] font-semibold text-muted-foreground">
                  {getInitials(session.memberName)}
                </AvatarFallback>
              </Avatar>
              <p className="text-sm font-semibold">{session.memberName}</p>
              <span className="text-xs text-muted-foreground">
                · {relativeTime(session.startedAt)}
              </span>
              <span className="text-xs text-muted-foreground">
                · {formatDuration(session.durationSeconds)}
              </span>
              <span className="text-xs text-muted-foreground">
                · {session.messageCount} messages
              </span>
            </div>
            <p className="mt-3 text-sm text-foreground/90 leading-relaxed">
              {session.summary}
            </p>
          </div>
          <Button size="sm" variant="outline" onClick={handleResolve}>
            <CheckCircle2 className="mr-1.5 size-3.5" />
            Mark resolved
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

/* ── Knowledge Tab ── */
function KnowledgeTab() {
  const articles = useKnowledgeArticles();
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<
    "all" | MirandaTopicCategory
  >("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const [formOpen, setFormOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<KnowledgeArticle | undefined>();
  const [deleteTarget, setDeleteTarget] = useState<KnowledgeArticle | null>(
    null
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return articles.filter((a) => {
      if (categoryFilter !== "all" && a.category !== categoryFilter)
        return false;
      if (statusFilter !== "all" && a.status !== statusFilter) return false;
      if (!q) return true;
      return (
        a.title.toLowerCase().includes(q) ||
        a.content.toLowerCase().includes(q)
      );
    });
  }, [articles, search, categoryFilter, statusFilter]);

  const openCreate = () => {
    setEditTarget(undefined);
    setFormOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    deleteArticle(deleteTarget.id);
    toast.success("Article deleted");
  };

  return (
    <>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search articles..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-10 pl-9"
          />
        </div>
        <Select
          value={categoryFilter}
          onValueChange={(v) => {
            setCategoryFilter((v ?? "all") as "all" | MirandaTopicCategory);
          }}
        >
          <SelectTrigger className="h-10 w-full sm:w-48">
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All categories</SelectItem>
            {MIRANDA_TOPIC_CATEGORIES.map((c) => (
              <SelectItem key={c.value} value={c.value}>
                {c.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select
          value={statusFilter}
          onValueChange={(v) => setStatusFilter(v ?? "all")}
        >
          <SelectTrigger className="h-10 w-full sm:w-36">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All status</SelectItem>
            <SelectItem value="published">Published</SelectItem>
            <SelectItem value="draft">Draft</SelectItem>
            <SelectItem value="archived">Archived</SelectItem>
          </SelectContent>
        </Select>
        <Button onClick={openCreate} className="h-10">
          <Plus className="mr-2 size-4" />
          New article
        </Button>
      </div>

      <Card className="overflow-hidden">
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-muted/30">
              <TableRow className="hover:bg-transparent">
                <TableHead>Article</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Used by Miranda</TableHead>
                <TableHead>Last referenced</TableHead>
                <TableHead className="w-10" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((a) => (
                <TableRow
                  key={a.id}
                  className="cursor-pointer hover:bg-muted/40"
                  onClick={() => {
                    setEditTarget(a);
                    setFormOpen(true);
                  }}
                >
                  <TableCell className="max-w-md">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold">
                        {a.title}
                      </p>
                      <p className="line-clamp-1 text-xs text-muted-foreground">
                        {a.content}
                      </p>
                      {a.citations.length > 0 && (
                        <p className="mt-0.5 truncate text-[10px] text-muted-foreground">
                          📚 {a.citations.slice(0, 2).join(", ")}
                          {a.citations.length > 2 &&
                            ` +${a.citations.length - 2}`}
                        </p>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="text-[10px] font-bold">
                      {TOPIC_LABELS[a.category]}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <span
                      className={cn(
                        "rounded-full px-2 py-0.5 text-[10px] font-bold uppercase",
                        a.status === "published"
                          ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400"
                          : a.status === "draft"
                          ? "bg-amber-500/15 text-amber-700 dark:text-amber-400"
                          : "bg-slate-500/15 text-slate-700 dark:text-slate-400"
                      )}
                    >
                      {a.status}
                    </span>
                  </TableCell>
                  <TableCell>
                    <span className="text-sm font-semibold tabular-nums">
                      {a.usageCount.toLocaleString()}
                    </span>
                    <span className="ml-1 text-xs text-muted-foreground">
                      times
                    </span>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {a.lastUsedAt ? relativeTime(a.lastUsedAt) : "Never"}
                  </TableCell>
                  <TableCell onClick={(e) => e.stopPropagation()}>
                    <DropdownMenu>
                      <DropdownMenuTrigger
                        render={
                          <Button
                            variant="ghost"
                            size="sm"
                            className="size-8 p-0"
                          >
                            <MoreHorizontal className="size-4" />
                          </Button>
                        }
                      />
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem
                          onClick={() => {
                            setEditTarget(a);
                            setFormOpen(true);
                          }}
                        >
                          <Pencil className="mr-2 size-3.5" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => setDeleteTarget(a)}
                          className="text-destructive focus:bg-destructive/10 focus:text-destructive"
                        >
                          <Trash2 className="mr-2 size-3.5" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          {filtered.length === 0 && (
            <div className="flex flex-col items-center gap-2 py-16 text-center">
              <BookOpen className="size-7 text-muted-foreground" />
              <p className="text-sm font-medium">No articles match filters</p>
            </div>
          )}
        </CardContent>
      </Card>

      <ArticleFormModal
        open={formOpen}
        onOpenChange={setFormOpen}
        article={editTarget}
      />
      <ConfirmDialog
        isOpen={deleteTarget !== null}
        onClose={() => setDeleteTarget(null)}
        title="Delete this article?"
        description={
          deleteTarget
            ? `"${deleteTarget.title}" will be removed. Miranda will no longer reference this article.`
            : ""
        }
        confirmText="Delete article"
        variant="danger"
        onConfirm={handleConfirmDelete}
      />
    </>
  );
}

/* ── Stat card ── */
function StatCard({
  title,
  value,
  hint,
  icon: Icon,
  tone,
}: {
  title: string;
  value: number | string;
  hint: string;
  icon: React.ElementType;
  tone: "blue" | "emerald" | "amber" | "rose" | "violet";
}) {
  const tones = {
    blue: {
      wrap: "from-blue-500/10 to-blue-500/5 ring-blue-500/20",
      title: "text-blue-700 dark:text-blue-300",
      iconBg: "bg-blue-500/20",
      icon: "text-blue-600 dark:text-blue-400",
      hint: "text-blue-600/70 dark:text-blue-400/70",
    },
    emerald: {
      wrap: "from-emerald-500/10 to-emerald-500/5 ring-emerald-500/20",
      title: "text-emerald-700 dark:text-emerald-300",
      iconBg: "bg-emerald-500/20",
      icon: "text-emerald-600 dark:text-emerald-400",
      hint: "text-emerald-600/70 dark:text-emerald-400/70",
    },
    amber: {
      wrap: "from-amber-500/10 to-amber-500/5 ring-amber-500/20",
      title: "text-amber-700 dark:text-amber-300",
      iconBg: "bg-amber-500/20",
      icon: "text-amber-600 dark:text-amber-400",
      hint: "text-amber-600/70 dark:text-amber-400/70",
    },
    rose: {
      wrap: "from-rose-500/10 to-rose-500/5 ring-rose-500/20",
      title: "text-rose-700 dark:text-rose-300",
      iconBg: "bg-rose-500/20",
      icon: "text-rose-600 dark:text-rose-400",
      hint: "text-rose-600/70 dark:text-rose-400/70",
    },
    violet: {
      wrap: "from-violet-500/10 to-violet-500/5 ring-violet-500/20",
      title: "text-violet-700 dark:text-violet-300",
      iconBg: "bg-violet-500/20",
      icon: "text-violet-600 dark:text-violet-400",
      hint: "text-violet-600/70 dark:text-violet-400/70",
    },
  } as const;
  const t = tones[tone];

  return (
    <Card className={cn("border-none bg-linear-to-br shadow-none ring-1", t.wrap)}>
      <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
        <CardTitle
          className={cn(
            "text-xs font-semibold uppercase tracking-wide",
            t.title
          )}
        >
          {title}
        </CardTitle>
        <div className={cn("p-2 rounded-lg", t.iconBg)}>
          <Icon className={cn("size-4", t.icon)} />
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold tracking-tight">{value}</div>
        <div className={cn("flex items-center mt-1 text-xs", t.hint)}>
          <span className="font-medium">{hint}</span>
        </div>
      </CardContent>
    </Card>
  );
}
