"use client";

import { useMemo, useState } from "react";
import { toast } from "sonner";
import {
  Activity,
  Archive,
  ArchiveRestore,
  Copy,
  Download,
  Flame,
  MoreHorizontal,
  Pencil,
  Plus,
  Search,
  Sparkles,
  Trash2,
  TrendingUp,
  Users,
  X,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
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
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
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
import { SymptomFormModal } from "@/components/symptoms/symptom-form-modal";
import { SYMPTOM_CATEGORIES, SYMPTOM_TRACKING_TYPES } from "@/constants";
import { useSymptomStats, useSymptoms } from "@/hooks/use-symptoms";
import {
  archiveSymptom,
  deleteManySymptoms,
  deleteSymptom,
  duplicateSymptom,
  publishSymptom,
} from "@/lib/mock/symptoms";
import { cn } from "@/lib/utils";
import type {
  Symptom,
  SymptomCategory,
  SymptomStatus,
  SymptomTrackingType,
} from "@/types";

type StatusFilter = "all" | SymptomStatus;
type CategoryFilter = "all" | SymptomCategory;
type TrackingFilter = "all" | SymptomTrackingType;

const PAGE_SIZE = 12;

const CATEGORY_LABELS: Record<SymptomCategory, string> = {
  vasomotor: "Vasomotor",
  psychological: "Psychological",
  sleep: "Sleep",
  cognitive: "Cognitive",
  physical: "Physical",
  genitourinary: "Genitourinary",
  sexual: "Sexual",
  metabolic: "Metabolic",
  skin_hair: "Skin & hair",
  other: "Other",
};

const CATEGORY_COLORS: Record<SymptomCategory, string> = {
  vasomotor:
    "bg-rose-100 text-rose-800 dark:bg-rose-900/30 dark:text-rose-300",
  psychological:
    "bg-violet-100 text-violet-800 dark:bg-violet-900/30 dark:text-violet-300",
  sleep:
    "bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-300",
  cognitive:
    "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300",
  physical:
    "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300",
  genitourinary:
    "bg-pink-100 text-pink-800 dark:bg-pink-900/30 dark:text-pink-300",
  sexual: "bg-fuchsia-100 text-fuchsia-800 dark:bg-fuchsia-900/30 dark:text-fuchsia-300",
  metabolic:
    "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300",
  skin_hair:
    "bg-teal-100 text-teal-800 dark:bg-teal-900/30 dark:text-teal-300",
  other: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300",
};

const STATUS_STYLES: Record<SymptomStatus, string> = {
  published:
    "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300",
  draft:
    "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300",
  archived:
    "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-400",
};

const STATUS_LABELS: Record<SymptomStatus, string> = {
  published: "Published",
  draft: "Draft",
  archived: "Archived",
};

const TRACKING_LABELS: Record<SymptomTrackingType, string> = {
  severity: "Severity",
  frequency: "Frequency",
  duration: "Duration",
  presence: "Presence",
};

export default function SymptomsPage() {
  const symptoms = useSymptoms();
  const stats = useSymptomStats();

  const [search, setSearch] = useState("");
  const [statusTab, setStatusTab] = useState<StatusFilter>("all");
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>("all");
  const [trackingFilter, setTrackingFilter] = useState<TrackingFilter>("all");
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [page, setPage] = useState(1);

  const [formOpen, setFormOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<Symptom | undefined>();
  const [deleteTarget, setDeleteTarget] = useState<Symptom | null>(null);
  const [bulkDeleteOpen, setBulkDeleteOpen] = useState(false);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return symptoms.filter((s) => {
      if (statusTab !== "all" && s.status !== statusTab) return false;
      if (categoryFilter !== "all" && s.category !== categoryFilter) return false;
      if (trackingFilter !== "all" && s.trackingType !== trackingFilter)
        return false;
      if (!q) return true;
      return (
        s.name.toLowerCase().includes(q) ||
        s.aliases.some((a) => a.toLowerCase().includes(q)) ||
        s.description.toLowerCase().includes(q) ||
        s.relatedConditions.some((c) => c.toLowerCase().includes(q))
      );
    });
  }, [symptoms, search, statusTab, categoryFilter, trackingFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageStart = (currentPage - 1) * PAGE_SIZE;
  const paged = filtered.slice(pageStart, pageStart + PAGE_SIZE);

  const allOnPageSelected =
    paged.length > 0 && paged.every((s) => selected.has(s.id));
  const someOnPageSelected = paged.some((s) => selected.has(s.id));

  const hasFilters =
    search.trim() !== "" ||
    statusTab !== "all" ||
    categoryFilter !== "all" ||
    trackingFilter !== "all";

  const resetFilters = () => {
    setSearch("");
    setStatusTab("all");
    setCategoryFilter("all");
    setTrackingFilter("all");
    setPage(1);
  };

  const toggleRow = (id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleAllOnPage = () => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (allOnPageSelected) {
        paged.forEach((s) => next.delete(s.id));
      } else {
        paged.forEach((s) => next.add(s.id));
      }
      return next;
    });
  };

  const openCreate = () => {
    setEditTarget(undefined);
    setFormOpen(true);
  };

  const openEdit = (s: Symptom) => {
    setEditTarget(s);
    setFormOpen(true);
  };

  const handleDuplicate = (s: Symptom) => {
    const copy = duplicateSymptom(s.id);
    if (copy) toast.success(`Duplicated as "${copy.name}"`);
  };

  const handleTogglePublish = (s: Symptom) => {
    if (s.status === "published") {
      archiveSymptom(s.id);
      toast.success(`${s.name} archived`);
    } else {
      publishSymptom(s.id);
      toast.success(`${s.name} published`);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    deleteSymptom(deleteTarget.id);
    setSelected((prev) => {
      const next = new Set(prev);
      next.delete(deleteTarget.id);
      return next;
    });
    toast.success(`${deleteTarget.name} removed`);
  };

  const handleBulkDelete = async () => {
    const ids = Array.from(selected);
    const n = deleteManySymptoms(ids);
    setSelected(new Set());
    toast.success(`${n} symptom${n === 1 ? "" : "s"} removed`);
  };

  const handleExport = () => {
    const rows = [
      [
        "Name",
        "Category",
        "Tracking",
        "Prevalence %",
        "Common triggers",
        "Status",
        "User logs",
        "Avg severity",
      ],
      ...filtered.map((s) => [
        s.name,
        CATEGORY_LABELS[s.category],
        TRACKING_LABELS[s.trackingType],
        String(s.prevalence),
        s.commonTriggers.join("; "),
        s.status,
        String(s.totalUserLogs),
        s.averageSeverity?.toFixed(1) ?? "",
      ]),
    ];
    const csv = rows
      .map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(","))
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `symptoms-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success(`Exported ${filtered.length} symptoms`);
  };

  return (
    <div className="space-y-8 pb-10">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            Symptom catalog
          </h1>
          <p className="text-muted-foreground mt-1">
            Symptoms members can track. Trigger links power the diet-symptom
            correlation engine.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            onClick={handleExport}
            className="h-10"
            disabled={filtered.length === 0}
          >
            <Download className="mr-2 size-4" />
            Export CSV
          </Button>
          <Button onClick={openCreate} className="h-10">
            <Plus className="mr-2 size-4" />
            Add symptom
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total in catalog"
          value={stats.total}
          hint={`${stats.published} published · ${stats.draft} draft`}
          icon={Activity}
          tone="blue"
        />
        <StatCard
          title="Total user logs"
          value={stats.totalLogs}
          hint="Symptom entries across all members"
          icon={TrendingUp}
          tone="violet"
        />
        <StatCard
          title="High prevalence"
          value={stats.highPrevalenceCount}
          hint="Affecting 60%+ of menopausal women"
          icon={Flame}
          tone="rose"
        />
        <StatCard
          title="Engagement"
          value={
            stats.total > 0
              ? Math.round(stats.totalLogs / stats.total)
              : 0
          }
          hint="Avg logs per symptom"
          icon={Users}
          tone="emerald"
        />
      </div>

      {/* Tabs + filters */}
      <div className="flex flex-col gap-4">
        <Tabs
          value={statusTab}
          onValueChange={(v) => {
            setStatusTab(v as StatusFilter);
            setPage(1);
          }}
        >
          <TabsList>
            <TabsTrigger value="all">All ({stats.total})</TabsTrigger>
            <TabsTrigger value="published">
              Published ({stats.published})
            </TabsTrigger>
            <TabsTrigger value="draft">Draft ({stats.draft})</TabsTrigger>
            <TabsTrigger value="archived">
              Archived ({stats.archived})
            </TabsTrigger>
          </TabsList>
        </Tabs>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:flex-wrap">
          <div className="relative flex-1 min-w-64">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search name, alias, related conditions..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              className="h-10 pl-9"
            />
          </div>
          <Select
            value={categoryFilter}
            onValueChange={(v) => {
              setCategoryFilter((v ?? "all") as CategoryFilter);
              setPage(1);
            }}
          >
            <SelectTrigger className="h-10 w-full sm:w-44">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All categories</SelectItem>
              {SYMPTOM_CATEGORIES.map((c) => (
                <SelectItem key={c.value} value={c.value}>
                  {c.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select
            value={trackingFilter}
            onValueChange={(v) => {
              setTrackingFilter((v ?? "all") as TrackingFilter);
              setPage(1);
            }}
          >
            <SelectTrigger className="h-10 w-full sm:w-40">
              <SelectValue placeholder="Tracking" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All tracking</SelectItem>
              {SYMPTOM_TRACKING_TYPES.map((t) => (
                <SelectItem key={t.value} value={t.value}>
                  {TRACKING_LABELS[t.value]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {hasFilters && (
            <Button variant="ghost" onClick={resetFilters} className="h-10">
              <X className="mr-2 size-4" />
              Clear
            </Button>
          )}
        </div>
      </div>

      {/* Bulk actions */}
      {selected.size > 0 && (
        <div className="flex flex-col gap-2 rounded-lg border border-primary/30 bg-primary/5 px-4 py-2.5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm font-medium">
            <span className="font-semibold">{selected.size}</span> symptom
            {selected.size === 1 ? "" : "s"} selected
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              className="text-destructive hover:bg-destructive/10 hover:text-destructive"
              onClick={() => setBulkDeleteOpen(true)}
            >
              <Trash2 className="mr-1.5 size-3.5" />
              Delete
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSelected(new Set())}
            >
              Clear
            </Button>
          </div>
        </div>
      )}

      {/* Table */}
      <Card className="overflow-hidden">
        <CardContent className="p-0">
          {paged.length === 0 ? (
            <EmptyState
              hasFilters={hasFilters}
              onClear={resetFilters}
              onCreate={openCreate}
            />
          ) : (
            <Table>
              <TableHeader className="bg-muted/30">
                <TableRow className="hover:bg-transparent">
                  <TableHead className="w-10 pl-4">
                    <Checkbox
                      checked={allOnPageSelected}
                      indeterminate={!allOnPageSelected && someOnPageSelected}
                      onCheckedChange={toggleAllOnPage}
                      aria-label="Select all on page"
                    />
                  </TableHead>
                  <TableHead>Symptom</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Tracking</TableHead>
                  <TableHead>Prevalence</TableHead>
                  <TableHead>Avg severity</TableHead>
                  <TableHead>User logs</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="w-10" />
                </TableRow>
              </TableHeader>
              <TableBody>
                {paged.map((s) => (
                  <SymptomRow
                    key={s.id}
                    symptom={s}
                    selected={selected.has(s.id)}
                    onSelect={() => toggleRow(s.id)}
                    onClick={() => openEdit(s)}
                    onEdit={() => openEdit(s)}
                    onDuplicate={() => handleDuplicate(s)}
                    onTogglePublish={() => handleTogglePublish(s)}
                    onDelete={() => setDeleteTarget(s)}
                  />
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>

        {filtered.length > 0 && (
          <div className="flex flex-col gap-3 border-t px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-muted-foreground">
              Showing{" "}
              <span className="font-medium text-foreground">
                {pageStart + 1}
              </span>
              –
              <span className="font-medium text-foreground">
                {Math.min(pageStart + PAGE_SIZE, filtered.length)}
              </span>{" "}
              of{" "}
              <span className="font-medium text-foreground">
                {filtered.length}
              </span>
            </p>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="h-8"
              >
                Previous
              </Button>
              <span className="text-xs text-muted-foreground">
                Page {currentPage} of {totalPages}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="h-8"
              >
                Next
              </Button>
            </div>
          </div>
        )}
      </Card>

      {/* Modals */}
      <SymptomFormModal
        open={formOpen}
        onOpenChange={setFormOpen}
        symptom={editTarget}
      />
      <ConfirmDialog
        isOpen={deleteTarget !== null}
        onClose={() => setDeleteTarget(null)}
        title="Delete this symptom?"
        description={
          deleteTarget
            ? `${deleteTarget.name} will be removed from the catalog. Existing user logs are preserved, but this symptom will no longer appear in the tracker.`
            : ""
        }
        confirmText="Delete symptom"
        variant="danger"
        onConfirm={handleConfirmDelete}
      />
      <ConfirmDialog
        isOpen={bulkDeleteOpen}
        onClose={() => setBulkDeleteOpen(false)}
        title={`Delete ${selected.size} symptom${selected.size === 1 ? "" : "s"}?`}
        description="The selected symptoms will be removed from the catalog. This cannot be undone."
        confirmText="Delete all"
        variant="danger"
        onConfirm={handleBulkDelete}
      />
    </div>
  );
}

function SymptomRow({
  symptom,
  selected,
  onSelect,
  onClick,
  onEdit,
  onDuplicate,
  onTogglePublish,
  onDelete,
}: {
  symptom: Symptom;
  selected: boolean;
  onSelect: () => void;
  onClick: () => void;
  onEdit: () => void;
  onDuplicate: () => void;
  onTogglePublish: () => void;
  onDelete: () => void;
}) {
  return (
    <TableRow
      data-state={selected ? "selected" : undefined}
      onClick={onClick}
      className={cn(
        "cursor-pointer hover:bg-muted/40 transition-colors",
        symptom.status === "archived" && "opacity-60"
      )}
    >
      <TableCell className="pl-4" onClick={(e) => e.stopPropagation()}>
        <Checkbox
          checked={selected}
          onCheckedChange={onSelect}
          aria-label={`Select ${symptom.name}`}
        />
      </TableCell>
      <TableCell className="max-w-md">
        <div className="flex items-start gap-2.5 min-w-0">
          <div className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground">
            <Activity className="size-3.5" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold">{symptom.name}</p>
            {symptom.aliases.length > 0 && (
              <p className="truncate text-xs text-muted-foreground">
                aka: {symptom.aliases.slice(0, 2).join(", ")}
                {symptom.aliases.length > 2 && ` +${symptom.aliases.length - 2}`}
              </p>
            )}
            {symptom.commonTriggers.length > 0 && (
              <div className="mt-1 flex flex-wrap gap-1">
                {symptom.commonTriggers.slice(0, 3).map((t) => (
                  <span
                    key={t}
                    className="rounded bg-rose-500/10 px-1.5 py-px text-[10px] font-medium text-rose-700 dark:text-rose-400"
                  >
                    {t}
                  </span>
                ))}
                {symptom.commonTriggers.length > 3 && (
                  <span className="text-[10px] text-muted-foreground">
                    +{symptom.commonTriggers.length - 3}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      </TableCell>
      <TableCell>
        <Badge
          variant="outline"
          className={cn(
            "text-[10px] font-bold",
            CATEGORY_COLORS[symptom.category]
          )}
        >
          {CATEGORY_LABELS[symptom.category]}
        </Badge>
      </TableCell>
      <TableCell>
        <span className="text-sm">{TRACKING_LABELS[symptom.trackingType]}</span>
      </TableCell>
      <TableCell>
        <PrevalenceBar value={symptom.prevalence} />
      </TableCell>
      <TableCell>
        {symptom.averageSeverity === null ? (
          <span className="text-xs text-muted-foreground">—</span>
        ) : (
          <span
            className={cn(
              "text-sm font-semibold tabular-nums",
              symptom.averageSeverity >= 7
                ? "text-rose-600 dark:text-rose-400"
                : symptom.averageSeverity >= 5
                ? "text-amber-600 dark:text-amber-400"
                : "text-emerald-600 dark:text-emerald-400"
            )}
          >
            {symptom.averageSeverity.toFixed(1)}
          </span>
        )}
      </TableCell>
      <TableCell>
        <span
          className={cn(
            "text-sm font-semibold tabular-nums",
            symptom.totalUserLogs === 0 && "text-muted-foreground"
          )}
        >
          {symptom.totalUserLogs.toLocaleString()}
        </span>
      </TableCell>
      <TableCell>
        <Badge
          variant="outline"
          className={cn("text-[10px] font-bold", STATUS_STYLES[symptom.status])}
        >
          {STATUS_LABELS[symptom.status]}
        </Badge>
      </TableCell>
      <TableCell onClick={(e) => e.stopPropagation()}>
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button variant="ghost" size="sm" className="size-8 p-0">
                <MoreHorizontal className="size-4" />
              </Button>
            }
          />
          <DropdownMenuContent align="end">
            <DropdownMenuGroup>
              <DropdownMenuItem onClick={onEdit}>
                <Pencil className="mr-2 size-3.5" />
                Edit
              </DropdownMenuItem>
              <DropdownMenuItem onClick={onDuplicate}>
                <Copy className="mr-2 size-3.5" />
                Duplicate
              </DropdownMenuItem>
              <DropdownMenuItem onClick={onTogglePublish}>
                {symptom.status === "published" ? (
                  <>
                    <Archive className="mr-2 size-3.5" />
                    Archive
                  </>
                ) : (
                  <>
                    <ArchiveRestore className="mr-2 size-3.5" />
                    Publish
                  </>
                )}
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={onDelete}
              className="text-destructive focus:bg-destructive/10 focus:text-destructive"
            >
              <Trash2 className="mr-2 size-3.5" />
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </TableCell>
    </TableRow>
  );
}

function PrevalenceBar({ value }: { value: number }) {
  const tone =
    value >= 60
      ? "bg-rose-500"
      : value >= 40
      ? "bg-amber-500"
      : value >= 20
      ? "bg-blue-500"
      : "bg-slate-400";
  return (
    <div className="flex items-center gap-2">
      <div className="relative h-1.5 w-16 overflow-hidden rounded-full bg-muted">
        <div
          className={cn("absolute inset-y-0 left-0 rounded-full", tone)}
          style={{ width: `${value}%` }}
        />
      </div>
      <span className="text-xs font-medium tabular-nums text-muted-foreground">
        {value}%
      </span>
    </div>
  );
}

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
  tone: "blue" | "emerald" | "rose" | "violet";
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
        <div className="text-2xl font-bold tracking-tight">
          {typeof value === "number" ? value.toLocaleString() : value}
        </div>
        <div className={cn("flex items-center mt-1 text-xs", t.hint)}>
          <span className="font-medium">{hint}</span>
        </div>
      </CardContent>
    </Card>
  );
}

function EmptyState({
  hasFilters,
  onClear,
  onCreate,
}: {
  hasFilters: boolean;
  onClear: () => void;
  onCreate: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-20 text-center">
      <div className="flex size-14 items-center justify-center rounded-full bg-muted">
        <Sparkles className="size-7 text-muted-foreground" />
      </div>
      <div className="space-y-1">
        <p className="text-base font-semibold">
          {hasFilters
            ? "No symptoms match your filters"
            : "No symptoms in the catalog"}
        </p>
        <p className="text-sm text-muted-foreground max-w-sm">
          {hasFilters
            ? "Adjust filters or search to find symptoms."
            : "Add symptoms that members can track in their daily logger."}
        </p>
      </div>
      <div className="flex items-center gap-2">
        {hasFilters && (
          <Button variant="outline" onClick={onClear}>
            Clear filters
          </Button>
        )}
        <Button onClick={onCreate}>
          <Plus className="mr-1.5 size-3.5" />
          Add symptom
        </Button>
      </div>
    </div>
  );
}
