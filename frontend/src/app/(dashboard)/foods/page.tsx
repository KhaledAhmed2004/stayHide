"use client";

import { useMemo, useState } from "react";
import { toast } from "sonner";
import {
  Activity,
  Archive,
  ArchiveRestore,
  Copy,
  Download,
  Heart,
  MoreHorizontal,
  Pencil,
  Plus,
  Salad,
  Search,
  Trash2,
  TriangleAlert,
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
import { FoodFormModal } from "@/components/foods/food-form-modal";
import { FOOD_CATEGORIES, FOOD_TRIGGERS } from "@/constants";
import { useFoodStats, useFoods } from "@/hooks/use-foods";
import {
  archiveFood,
  deleteFood,
  deleteManyFoods,
  duplicateFood,
  publishFood,
} from "@/lib/mock/foods";
import { cn } from "@/lib/utils";
import type {
  Food,
  FoodCategory,
  FoodImpact,
  FoodStatus,
  FoodTrigger,
} from "@/types";

type StatusFilter = "all" | FoodStatus;
type CategoryFilter = "all" | FoodCategory;
type ImpactFilter = "all" | FoodImpact;
type TriggerFilter = "all" | FoodTrigger;

const PAGE_SIZE = 12;

const CATEGORY_LABELS: Record<FoodCategory, string> = {
  drink: "Drink",
  dairy: "Dairy",
  fruit: "Fruit",
  vegetable: "Vegetable",
  grain: "Grain",
  protein: "Protein",
  snack: "Snack",
  sweet: "Sweet",
  spice: "Spice",
  fat_oil: "Fat / oil",
  processed: "Processed",
  other: "Other",
};

const TRIGGER_LABELS: Record<FoodTrigger, string> = {
  caffeine: "Caffeine",
  alcohol: "Alcohol",
  sugar: "Sugar",
  spicy: "Spicy",
  dairy: "Dairy",
  gluten: "Gluten",
  soy: "Soy",
  phytoestrogen: "Phytoestrogen",
  histamine: "Histamine",
  msg: "MSG",
};

const IMPACT_STYLES: Record<FoodImpact, string> = {
  trigger:
    "bg-rose-100 text-rose-800 dark:bg-rose-900/30 dark:text-rose-300 border-rose-200 dark:border-rose-800",
  neutral:
    "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border-slate-200 dark:border-slate-700",
  supportive:
    "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800",
};

const IMPACT_LABELS: Record<FoodImpact, string> = {
  trigger: "Trigger",
  neutral: "Neutral",
  supportive: "Supportive",
};

const STATUS_STYLES: Record<FoodStatus, string> = {
  published:
    "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300",
  draft: "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300",
  archived:
    "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-400",
};

const STATUS_LABELS: Record<FoodStatus, string> = {
  published: "Published",
  draft: "Draft",
  archived: "Archived",
};

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function FoodsPage() {
  const foods = useFoods();
  const stats = useFoodStats();

  const [search, setSearch] = useState("");
  const [statusTab, setStatusTab] = useState<StatusFilter>("all");
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>("all");
  const [impactFilter, setImpactFilter] = useState<ImpactFilter>("all");
  const [triggerFilter, setTriggerFilter] = useState<TriggerFilter>("all");
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [page, setPage] = useState(1);

  const [formOpen, setFormOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<Food | undefined>();
  const [deleteTarget, setDeleteTarget] = useState<Food | null>(null);
  const [bulkDeleteOpen, setBulkDeleteOpen] = useState(false);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return foods.filter((f) => {
      if (statusTab !== "all" && f.status !== statusTab) return false;
      if (categoryFilter !== "all" && f.category !== categoryFilter) return false;
      if (impactFilter !== "all" && f.impact !== impactFilter) return false;
      if (triggerFilter !== "all" && !f.triggers.includes(triggerFilter))
        return false;
      if (!q) return true;
      return (
        f.name.toLowerCase().includes(q) ||
        f.aliases.some((a) => a.toLowerCase().includes(q)) ||
        f.description.toLowerCase().includes(q)
      );
    });
  }, [foods, search, statusTab, categoryFilter, impactFilter, triggerFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageStart = (currentPage - 1) * PAGE_SIZE;
  const paged = filtered.slice(pageStart, pageStart + PAGE_SIZE);

  const allOnPageSelected =
    paged.length > 0 && paged.every((f) => selected.has(f.id));
  const someOnPageSelected = paged.some((f) => selected.has(f.id));

  const hasFilters =
    search.trim() !== "" ||
    statusTab !== "all" ||
    categoryFilter !== "all" ||
    impactFilter !== "all" ||
    triggerFilter !== "all";

  const resetFilters = () => {
    setSearch("");
    setStatusTab("all");
    setCategoryFilter("all");
    setImpactFilter("all");
    setTriggerFilter("all");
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
        paged.forEach((f) => next.delete(f.id));
      } else {
        paged.forEach((f) => next.add(f.id));
      }
      return next;
    });
  };

  const openCreate = () => {
    setEditTarget(undefined);
    setFormOpen(true);
  };

  const openEdit = (f: Food) => {
    setEditTarget(f);
    setFormOpen(true);
  };

  const handleDuplicate = (f: Food) => {
    const copy = duplicateFood(f.id);
    if (copy) toast.success(`Duplicated as "${copy.name}"`);
  };

  const handleTogglePublish = (f: Food) => {
    if (f.status === "published") {
      archiveFood(f.id);
      toast.success(`${f.name} archived`);
    } else {
      publishFood(f.id);
      toast.success(`${f.name} published`);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    deleteFood(deleteTarget.id);
    setSelected((prev) => {
      const next = new Set(prev);
      next.delete(deleteTarget.id);
      return next;
    });
    toast.success(`${deleteTarget.name} removed`);
  };

  const handleBulkDelete = async () => {
    const ids = Array.from(selected);
    const n = deleteManyFoods(ids);
    setSelected(new Set());
    toast.success(`${n} food${n === 1 ? "" : "s"} removed`);
  };

  const handleExport = () => {
    const rows = [
      [
        "Name",
        "Category",
        "Impact",
        "Triggers",
        "Status",
        "User logs",
        "Description",
      ],
      ...filtered.map((f) => [
        f.name,
        CATEGORY_LABELS[f.category],
        IMPACT_LABELS[f.impact],
        f.triggers.join("; "),
        f.status,
        String(f.totalUserLogs),
        f.description,
      ]),
    ];
    const csv = rows
      .map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(","))
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `foods-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success(`Exported ${filtered.length} foods`);
  };

  return (
    <div className="space-y-8 pb-10">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            Food catalog
          </h1>
          <p className="text-muted-foreground mt-1">
            Foods and drinks members can log. Trigger flags power the
            diet-symptom correlation engine.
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
            Add food
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total in catalog"
          value={stats.total}
          hint={`${stats.published} published · ${stats.draft} draft`}
          icon={Salad}
          tone="blue"
        />
        <StatCard
          title="Total user logs"
          value={stats.totalLogs}
          hint="Meals logged across all members"
          icon={Activity}
          tone="violet"
        />
        <StatCard
          title="Trigger foods"
          value={stats.triggerCount}
          hint="May worsen symptoms"
          icon={TriangleAlert}
          tone="rose"
        />
        <StatCard
          title="Supportive foods"
          value={stats.supportiveCount}
          hint="May help symptoms"
          icon={Heart}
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
              placeholder="Search name, alias, description..."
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
            <SelectTrigger className="h-10 w-full sm:w-40">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All categories</SelectItem>
              {FOOD_CATEGORIES.map((c) => (
                <SelectItem key={c.value} value={c.value}>
                  {c.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select
            value={impactFilter}
            onValueChange={(v) => {
              setImpactFilter((v ?? "all") as ImpactFilter);
              setPage(1);
            }}
          >
            <SelectTrigger className="h-10 w-full sm:w-36">
              <SelectValue placeholder="Impact" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All impact</SelectItem>
              <SelectItem value="trigger">Trigger</SelectItem>
              <SelectItem value="neutral">Neutral</SelectItem>
              <SelectItem value="supportive">Supportive</SelectItem>
            </SelectContent>
          </Select>
          <Select
            value={triggerFilter}
            onValueChange={(v) => {
              setTriggerFilter((v ?? "all") as TriggerFilter);
              setPage(1);
            }}
          >
            <SelectTrigger className="h-10 w-full sm:w-40">
              <SelectValue placeholder="Trigger" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All triggers</SelectItem>
              {FOOD_TRIGGERS.map((t) => (
                <SelectItem key={t.value} value={t.value}>
                  {t.label}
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
            <span className="font-semibold">{selected.size}</span> food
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
                  <TableHead>Food</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Impact</TableHead>
                  <TableHead>Triggers</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>User logs</TableHead>
                  <TableHead className="w-10" />
                </TableRow>
              </TableHeader>
              <TableBody>
                {paged.map((f) => (
                  <FoodRow
                    key={f.id}
                    food={f}
                    selected={selected.has(f.id)}
                    onSelect={() => toggleRow(f.id)}
                    onClick={() => openEdit(f)}
                    onEdit={() => openEdit(f)}
                    onDuplicate={() => handleDuplicate(f)}
                    onTogglePublish={() => handleTogglePublish(f)}
                    onDelete={() => setDeleteTarget(f)}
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
      <FoodFormModal
        open={formOpen}
        onOpenChange={setFormOpen}
        food={editTarget}
      />
      <ConfirmDialog
        isOpen={deleteTarget !== null}
        onClose={() => setDeleteTarget(null)}
        title="Delete this food?"
        description={
          deleteTarget
            ? `${deleteTarget.name} will be removed from the catalog. Existing user logs are preserved, but this food will no longer appear in autocomplete.`
            : ""
        }
        confirmText="Delete food"
        variant="danger"
        onConfirm={handleConfirmDelete}
      />
      <ConfirmDialog
        isOpen={bulkDeleteOpen}
        onClose={() => setBulkDeleteOpen(false)}
        title={`Delete ${selected.size} food${selected.size === 1 ? "" : "s"}?`}
        description="The selected foods will be removed from the catalog. This cannot be undone."
        confirmText="Delete all"
        variant="danger"
        onConfirm={handleBulkDelete}
      />
    </div>
  );
}

function FoodRow({
  food,
  selected,
  onSelect,
  onClick,
  onEdit,
  onDuplicate,
  onTogglePublish,
  onDelete,
}: {
  food: Food;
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
        food.status === "archived" && "opacity-60"
      )}
    >
      <TableCell className="pl-4" onClick={(e) => e.stopPropagation()}>
        <Checkbox
          checked={selected}
          onCheckedChange={onSelect}
          aria-label={`Select ${food.name}`}
        />
      </TableCell>
      <TableCell className="max-w-md">
        <div className="flex items-start gap-2.5 min-w-0">
          <div
            className={cn(
              "mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-md",
              food.impact === "supportive"
                ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400"
                : food.impact === "trigger"
                ? "bg-rose-500/15 text-rose-700 dark:text-rose-400"
                : "bg-muted text-muted-foreground"
            )}
          >
            <Salad className="size-3.5" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold">{food.name}</p>
            {food.aliases.length > 0 && (
              <p className="truncate text-xs text-muted-foreground">
                aka: {food.aliases.slice(0, 3).join(", ")}
                {food.aliases.length > 3 && ` +${food.aliases.length - 3}`}
              </p>
            )}
            {food.servingNote && (
              <p className="truncate text-[11px] text-muted-foreground">
                {food.servingNote}
              </p>
            )}
          </div>
        </div>
      </TableCell>
      <TableCell>
        <span className="text-sm capitalize">
          {CATEGORY_LABELS[food.category]}
        </span>
      </TableCell>
      <TableCell>
        <Badge
          variant="outline"
          className={cn("text-[10px] font-bold", IMPACT_STYLES[food.impact])}
        >
          {IMPACT_LABELS[food.impact]}
        </Badge>
      </TableCell>
      <TableCell>
        {food.triggers.length === 0 ? (
          <span className="text-xs text-muted-foreground">—</span>
        ) : (
          <div className="flex flex-wrap gap-1">
            {food.triggers.slice(0, 2).map((t) => (
              <span
                key={t}
                className="rounded bg-muted px-1.5 py-px text-[10px] font-medium text-muted-foreground"
              >
                {TRIGGER_LABELS[t]}
              </span>
            ))}
            {food.triggers.length > 2 && (
              <span className="text-[10px] text-muted-foreground">
                +{food.triggers.length - 2}
              </span>
            )}
          </div>
        )}
      </TableCell>
      <TableCell>
        <Badge
          variant="outline"
          className={cn("text-[10px] font-bold", STATUS_STYLES[food.status])}
        >
          {STATUS_LABELS[food.status]}
        </Badge>
      </TableCell>
      <TableCell>
        <span
          className={cn(
            "text-sm font-semibold tabular-nums",
            food.totalUserLogs === 0 && "text-muted-foreground"
          )}
        >
          {food.totalUserLogs.toLocaleString()}
        </span>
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
                {food.status === "published" ? (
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
        <Salad className="size-7 text-muted-foreground" />
      </div>
      <div className="space-y-1">
        <p className="text-base font-semibold">
          {hasFilters
            ? "No foods match your filters"
            : "No foods in the catalog"}
        </p>
        <p className="text-sm text-muted-foreground max-w-sm">
          {hasFilters
            ? "Adjust filters or search to find foods."
            : "Add foods that members can log in their diet tracker."}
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
          Add food
        </Button>
      </div>
    </div>
  );
}
