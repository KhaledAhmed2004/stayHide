"use client";

import { useMemo, useState } from "react";
import { toast } from "sonner";
import {
  Activity,
  Archive,
  ArchiveRestore,
  ClipboardList,
  Copy,
  Download,
  MoreHorizontal,
  Pencil,
  Pill,
  Plus,
  Search,
  Stethoscope,
  Trash2,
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
import { MedicineFormModal } from "@/components/medicines/medicine-form-modal";
import { MEDICINE_CATEGORIES } from "@/constants";
import { useMedicines, useMedicineStats } from "@/hooks/use-medicines";
import {
  archiveMedicine,
  deleteManyMedicines,
  deleteMedicine,
  duplicateMedicine,
  publishMedicine,
} from "@/lib/mock/medicines";
import { cn } from "@/lib/utils";
import type { Medicine, MedicineCategory, MedicineStatus } from "@/types";

type StatusFilter = "all" | MedicineStatus;
type CategoryFilter = "all" | MedicineCategory;
type RxFilter = "all" | "rx" | "otc";

const PAGE_SIZE = 12;

const CATEGORY_LABELS: Record<MedicineCategory, string> = {
  hrt: "HRT",
  vaginal_estrogen: "Vaginal estrogen",
  ssri_snri: "SSRI / SNRI",
  non_hormonal_rx: "Non-hormonal Rx",
  supplement: "Supplement",
  herbal: "Herbal",
  sleep_aid: "Sleep aid",
  cancer_treatment: "Cancer treatment",
  other: "Other",
};

const CATEGORY_COLORS: Record<MedicineCategory, string> = {
  hrt: "bg-rose-100 text-rose-800 dark:bg-rose-900/30 dark:text-rose-300",
  vaginal_estrogen:
    "bg-pink-100 text-pink-800 dark:bg-pink-900/30 dark:text-pink-300",
  ssri_snri:
    "bg-violet-100 text-violet-800 dark:bg-violet-900/30 dark:text-violet-300",
  non_hormonal_rx:
    "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300",
  supplement:
    "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300",
  herbal:
    "bg-lime-100 text-lime-800 dark:bg-lime-900/30 dark:text-lime-300",
  sleep_aid:
    "bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-300",
  cancer_treatment:
    "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300",
  other: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300",
};

const STATUS_STYLES: Record<MedicineStatus, string> = {
  published:
    "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300",
  draft: "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300",
  archived:
    "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-400",
};

const STATUS_LABELS: Record<MedicineStatus, string> = {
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

export default function MedicinesPage() {
  const medicines = useMedicines();
  const stats = useMedicineStats();

  const [search, setSearch] = useState("");
  const [statusTab, setStatusTab] = useState<StatusFilter>("all");
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>("all");
  const [rxFilter, setRxFilter] = useState<RxFilter>("all");
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [page, setPage] = useState(1);

  const [formOpen, setFormOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<Medicine | undefined>();
  const [deleteTarget, setDeleteTarget] = useState<Medicine | null>(null);
  const [bulkDeleteOpen, setBulkDeleteOpen] = useState(false);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return medicines.filter((m) => {
      if (statusTab !== "all" && m.status !== statusTab) return false;
      if (categoryFilter !== "all" && m.category !== categoryFilter) return false;
      if (rxFilter === "rx" && !m.prescriptionRequired) return false;
      if (rxFilter === "otc" && m.prescriptionRequired) return false;
      if (!q) return true;
      return (
        m.brandName.toLowerCase().includes(q) ||
        m.genericName.toLowerCase().includes(q) ||
        (m.manufacturer ?? "").toLowerCase().includes(q) ||
        m.indications.some((i) => i.toLowerCase().includes(q))
      );
    });
  }, [medicines, search, statusTab, categoryFilter, rxFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageStart = (currentPage - 1) * PAGE_SIZE;
  const paged = filtered.slice(pageStart, pageStart + PAGE_SIZE);

  const allOnPageSelected =
    paged.length > 0 && paged.every((m) => selected.has(m.id));
  const someOnPageSelected = paged.some((m) => selected.has(m.id));

  const hasFilters =
    search.trim() !== "" ||
    statusTab !== "all" ||
    categoryFilter !== "all" ||
    rxFilter !== "all";

  const resetFilters = () => {
    setSearch("");
    setStatusTab("all");
    setCategoryFilter("all");
    setRxFilter("all");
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
        paged.forEach((m) => next.delete(m.id));
      } else {
        paged.forEach((m) => next.add(m.id));
      }
      return next;
    });
  };

  const openCreate = () => {
    setEditTarget(undefined);
    setFormOpen(true);
  };

  const openEdit = (m: Medicine) => {
    setEditTarget(m);
    setFormOpen(true);
  };

  const handleDuplicate = (m: Medicine) => {
    const copy = duplicateMedicine(m.id);
    if (copy) toast.success(`Duplicated as "${copy.brandName}"`);
  };

  const handleTogglePublish = (m: Medicine) => {
    if (m.status === "published") {
      archiveMedicine(m.id);
      toast.success(`${m.brandName} archived`);
    } else {
      publishMedicine(m.id);
      toast.success(`${m.brandName} published`);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    deleteMedicine(deleteTarget.id);
    setSelected((prev) => {
      const next = new Set(prev);
      next.delete(deleteTarget.id);
      return next;
    });
    toast.success(`${deleteTarget.brandName} removed`);
  };

  const handleBulkDelete = async () => {
    const ids = Array.from(selected);
    const n = deleteManyMedicines(ids);
    setSelected(new Set());
    toast.success(`${n} medicine${n === 1 ? "" : "s"} removed`);
  };

  const handleExport = () => {
    const rows = [
      [
        "Brand name",
        "Generic name",
        "Category",
        "Form",
        "Strengths",
        "Rx",
        "Manufacturer",
        "Status",
        "User logs",
      ],
      ...filtered.map((m) => [
        m.brandName,
        m.genericName,
        CATEGORY_LABELS[m.category],
        m.form,
        m.strengths.join("; "),
        m.prescriptionRequired ? "Rx" : "OTC",
        m.manufacturer ?? "",
        m.status,
        String(m.totalUserLogs),
      ]),
    ];
    const csv = rows
      .map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(","))
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `medicines-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success(`Exported ${filtered.length} medicines`);
  };

  return (
    <div className="space-y-8 pb-10">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            Medicine catalog
          </h1>
          <p className="text-muted-foreground mt-1">
            Manage the medications and supplements available to members in the
            app.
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
            Add medicine
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total in catalog"
          value={stats.total}
          hint={`${stats.published} published · ${stats.draft} draft`}
          icon={Pill}
          tone="blue"
        />
        <StatCard
          title="Total user logs"
          value={stats.totalLogs}
          hint="Across all members"
          icon={Activity}
          tone="emerald"
        />
        <StatCard
          title="Prescription"
          value={stats.rxCount}
          hint={`${stats.otcCount} over-the-counter`}
          icon={Stethoscope}
          tone="violet"
        />
        <StatCard
          title="Drafts"
          value={stats.draft}
          hint={
            stats.draft > 0
              ? "Awaiting review before publish"
              : "All meds published"
          }
          icon={ClipboardList}
          tone={stats.draft > 0 ? "amber" : "emerald"}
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

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search brand, generic, manufacturer, indication..."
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
            <SelectTrigger className="h-10 w-full sm:w-48">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All categories</SelectItem>
              {MEDICINE_CATEGORIES.map((c) => (
                <SelectItem key={c.value} value={c.value}>
                  {c.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select
            value={rxFilter}
            onValueChange={(v) => {
              setRxFilter((v ?? "all") as RxFilter);
              setPage(1);
            }}
          >
            <SelectTrigger className="h-10 w-full sm:w-32">
              <SelectValue placeholder="Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Rx & OTC</SelectItem>
              <SelectItem value="rx">Rx only</SelectItem>
              <SelectItem value="otc">OTC only</SelectItem>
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
            <span className="font-semibold">{selected.size}</span> medicine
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
                  <TableHead>Medicine</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Form / Strengths</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>User logs</TableHead>
                  <TableHead>Updated</TableHead>
                  <TableHead className="w-10" />
                </TableRow>
              </TableHeader>
              <TableBody>
                {paged.map((m) => (
                  <MedicineRow
                    key={m.id}
                    medicine={m}
                    selected={selected.has(m.id)}
                    onSelect={() => toggleRow(m.id)}
                    onClick={() => openEdit(m)}
                    onEdit={() => openEdit(m)}
                    onDuplicate={() => handleDuplicate(m)}
                    onTogglePublish={() => handleTogglePublish(m)}
                    onDelete={() => setDeleteTarget(m)}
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
      <MedicineFormModal
        open={formOpen}
        onOpenChange={setFormOpen}
        medicine={editTarget}
      />
      <ConfirmDialog
        isOpen={deleteTarget !== null}
        onClose={() => setDeleteTarget(null)}
        title="Delete this medicine?"
        description={
          deleteTarget
            ? `${deleteTarget.brandName} will be removed from the catalog. Existing user logs will not be deleted, but this medicine will no longer be available to log.`
            : ""
        }
        confirmText="Delete medicine"
        variant="danger"
        onConfirm={handleConfirmDelete}
      />
      <ConfirmDialog
        isOpen={bulkDeleteOpen}
        onClose={() => setBulkDeleteOpen(false)}
        title={`Delete ${selected.size} medicine${selected.size === 1 ? "" : "s"}?`}
        description="The selected medicines will be removed from the catalog. This cannot be undone."
        confirmText="Delete all"
        variant="danger"
        onConfirm={handleBulkDelete}
      />
    </div>
  );
}

function MedicineRow({
  medicine,
  selected,
  onSelect,
  onClick,
  onEdit,
  onDuplicate,
  onTogglePublish,
  onDelete,
}: {
  medicine: Medicine;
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
        medicine.status === "archived" && "opacity-60"
      )}
    >
      <TableCell className="pl-4" onClick={(e) => e.stopPropagation()}>
        <Checkbox
          checked={selected}
          onCheckedChange={onSelect}
          aria-label={`Select ${medicine.brandName}`}
        />
      </TableCell>
      <TableCell className="max-w-md">
        <div className="flex items-start gap-2.5 min-w-0">
          <div className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground">
            <Pill className="size-3.5" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              <p className="truncate text-sm font-semibold">
                {medicine.brandName}
              </p>
              {medicine.prescriptionRequired && (
                <span className="rounded bg-rose-500/15 px-1 py-px text-[9px] font-bold text-rose-700 dark:text-rose-400">
                  Rx
                </span>
              )}
            </div>
            <p className="truncate text-xs text-muted-foreground">
              {medicine.genericName}
              {medicine.manufacturer && ` · ${medicine.manufacturer}`}
            </p>
            {medicine.indications.length > 0 && (
              <div className="mt-1 flex flex-wrap gap-1">
                {medicine.indications.slice(0, 3).map((i) => (
                  <span
                    key={i}
                    className="rounded bg-muted px-1.5 py-px text-[10px] font-medium text-muted-foreground"
                  >
                    {i}
                  </span>
                ))}
                {medicine.indications.length > 3 && (
                  <span className="text-[10px] text-muted-foreground">
                    +{medicine.indications.length - 3}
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
            CATEGORY_COLORS[medicine.category]
          )}
        >
          {CATEGORY_LABELS[medicine.category]}
        </Badge>
      </TableCell>
      <TableCell>
        <div className="flex flex-col">
          <span className="text-sm font-medium capitalize">{medicine.form}</span>
          <span className="text-[11px] text-muted-foreground">
            {medicine.strengths.length === 0
              ? "—"
              : medicine.strengths.length <= 2
              ? medicine.strengths.join(", ")
              : `${medicine.strengths.slice(0, 2).join(", ")} +${medicine.strengths.length - 2}`}
          </span>
        </div>
      </TableCell>
      <TableCell>
        <Badge
          variant="outline"
          className={cn("text-[10px] font-bold", STATUS_STYLES[medicine.status])}
        >
          {STATUS_LABELS[medicine.status]}
        </Badge>
      </TableCell>
      <TableCell>
        <span
          className={cn(
            "text-sm font-semibold tabular-nums",
            medicine.totalUserLogs === 0 && "text-muted-foreground"
          )}
        >
          {medicine.totalUserLogs.toLocaleString()}
        </span>
      </TableCell>
      <TableCell className="text-sm text-muted-foreground">
        {formatDate(medicine.updatedAt)}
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
                {medicine.status === "published" ? (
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
  tone: "blue" | "emerald" | "amber" | "violet";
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
        <Pill className="size-7 text-muted-foreground" />
      </div>
      <div className="space-y-1">
        <p className="text-base font-semibold">
          {hasFilters
            ? "No medicines match your filters"
            : "No medicines in the catalog"}
        </p>
        <p className="text-sm text-muted-foreground max-w-sm">
          {hasFilters
            ? "Adjust filters or search to find medicines."
            : "Add medications and supplements that members can log in the app."}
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
          Add medicine
        </Button>
      </div>
    </div>
  );
}
