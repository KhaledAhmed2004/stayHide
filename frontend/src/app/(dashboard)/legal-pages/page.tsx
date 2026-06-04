"use client";

import { useCallback, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  FileText,
  Plus,
  CheckCircle2,
  FileEdit,
  Archive,
  Eye,
} from "lucide-react";
import { DataTable } from "@/components/ui/data-table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { ConfirmDialog } from "@/components/dashboard/confirm-dialog";
import { getLegalPageColumns } from "@/components/legal-pages";
import {
  deleteLegalPage,
  duplicateLegalPage,
  listLegalPages,
} from "@/lib/mock/legal-pages";
import type { LegalPage, LegalPageStatus } from "@/types";

type FilterTab = "all" | LegalPageStatus;

export default function LegalPagesPage() {
  const router = useRouter();
  const [pages, setPages] = useState<LegalPage[]>(() => listLegalPages());
  const [activeTab, setActiveTab] = useState<FilterTab>("all");
  const [deleteTarget, setDeleteTarget] = useState<LegalPage | null>(null);
  const [previewTarget, setPreviewTarget] = useState<LegalPage | null>(null);

  const refresh = useCallback(() => {
    setPages(listLegalPages());
  }, []);

  const handleEdit = useCallback(
    (page: LegalPage) => {
      router.push(`/legal-pages/${page.id}`);
    },
    [router]
  );

  const handleDuplicate = useCallback(
    (page: LegalPage) => {
      try {
        const copy = duplicateLegalPage(page.id);
        refresh();
        toast.success(`Duplicated as "${copy.title}"`);
      } catch (err) {
        const msg = err instanceof Error ? err.message : "Failed to duplicate";
        toast.error(msg);
      }
    },
    [refresh]
  );

  const handlePreview = useCallback((page: LegalPage) => {
    setPreviewTarget(page);
  }, []);

  const handleDeleteRequest = useCallback((page: LegalPage) => {
    setDeleteTarget(page);
  }, []);

  const confirmDelete = useCallback(async () => {
    if (!deleteTarget) return;
    deleteLegalPage(deleteTarget.id);
    refresh();
    toast.success(`"${deleteTarget.title}" deleted`);
  }, [deleteTarget, refresh]);

  const columns = useMemo(
    () =>
      getLegalPageColumns({
        onEdit: handleEdit,
        onDuplicate: handleDuplicate,
        onDelete: handleDeleteRequest,
        onPreview: handlePreview,
      }),
    [handleEdit, handleDuplicate, handleDeleteRequest, handlePreview]
  );

  const filteredPages = useMemo(() => {
    if (activeTab === "all") return pages;
    return pages.filter((p) => p.status === activeTab);
  }, [pages, activeTab]);

  const stats = useMemo(() => {
    const total = pages.length;
    const published = pages.filter((p) => p.status === "published").length;
    const draft = pages.filter((p) => p.status === "draft").length;
    const archived = pages.filter((p) => p.status === "archived").length;
    return { total, published, draft, archived };
  }, [pages]);

  return (
    <div className="space-y-8 pb-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            Legal Pages
          </h1>
          <p className="text-muted-foreground mt-1">
            Manage your organization&apos;s legal documents &mdash; privacy, terms,
            cookies, and any custom policies.
          </p>
        </div>
        <Button
          onClick={() => router.push("/legal-pages/new")}
          className="h-10 px-4 shadow-sm"
        >
          <Plus className="mr-2 size-4" />
          New Legal Page
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="border-none bg-gradient-to-br from-blue-500/10 to-blue-500/5 shadow-none ring-1 ring-blue-500/20">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-semibold text-blue-700 dark:text-blue-300">
              Total Pages
            </CardTitle>
            <div className="p-2 bg-blue-500/20 rounded-lg">
              <FileText className="size-4 text-blue-600 dark:text-blue-400" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}</div>
            <div className="flex items-center mt-1 text-xs text-blue-600/70 dark:text-blue-400/70">
              <span className="font-medium">All legal documents</span>
            </div>
          </CardContent>
        </Card>
        <Card className="border-none bg-gradient-to-br from-emerald-500/10 to-emerald-500/5 shadow-none ring-1 ring-emerald-500/20">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-semibold text-emerald-700 dark:text-emerald-300">
              Published
            </CardTitle>
            <div className="p-2 bg-emerald-500/20 rounded-lg">
              <CheckCircle2 className="size-4 text-emerald-600 dark:text-emerald-400" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.published}</div>
            <div className="flex items-center mt-1 text-xs text-emerald-600/70 dark:text-emerald-400/70">
              <span className="font-medium">Visible to end users</span>
            </div>
          </CardContent>
        </Card>
        <Card className="border-none bg-gradient-to-br from-orange-500/10 to-orange-500/5 shadow-none ring-1 ring-orange-500/20">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-semibold text-orange-700 dark:text-orange-300">
              Drafts
            </CardTitle>
            <div className="p-2 bg-orange-500/20 rounded-lg">
              <FileEdit className="size-4 text-orange-600 dark:text-orange-400" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.draft}</div>
            <div className="flex items-center mt-1 text-xs text-orange-600/70 dark:text-orange-400/70">
              <span className="font-medium">Work-in-progress pages</span>
            </div>
          </CardContent>
        </Card>
        <Card className="border-none bg-gradient-to-br from-slate-500/10 to-slate-500/5 shadow-none ring-1 ring-slate-500/20">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-semibold text-slate-700 dark:text-slate-300">
              Archived
            </CardTitle>
            <div className="p-2 bg-slate-500/20 rounded-lg">
              <Archive className="size-4 text-slate-600 dark:text-slate-400" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.archived}</div>
            <div className="flex items-center mt-1 text-xs text-slate-600/70 dark:text-slate-400/70">
              <span className="font-medium">Retired documents</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs
        value={activeTab}
        onValueChange={(v) => setActiveTab(v as FilterTab)}
      >
        <TabsList>
          <TabsTrigger value="all">All ({stats.total})</TabsTrigger>
          <TabsTrigger value="published">
            Published ({stats.published})
          </TabsTrigger>
          <TabsTrigger value="draft">Drafts ({stats.draft})</TabsTrigger>
          <TabsTrigger value="archived">
            Archived ({stats.archived})
          </TabsTrigger>
        </TabsList>
      </Tabs>

      <DataTable columns={columns} data={filteredPages} searchKey="title" />

      <ConfirmDialog
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
        title="Delete legal page?"
        description={
          deleteTarget
            ? `"${deleteTarget.title}" will be permanently removed. This action cannot be undone.`
            : ""
        }
        confirmText="Delete"
        variant="danger"
      />

      <Dialog
        open={!!previewTarget}
        onOpenChange={(open) => !open && setPreviewTarget(null)}
      >
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-hidden flex flex-col">
          <DialogHeader>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Eye className="size-3.5" />
              Preview
            </div>
            <DialogTitle>{previewTarget?.title}</DialogTitle>
            <DialogDescription>
              /legal/{previewTarget?.slug}
            </DialogDescription>
          </DialogHeader>
          <div
            className="tiptap-content overflow-y-auto border-y py-4"
            dangerouslySetInnerHTML={{ __html: previewTarget?.content ?? "" }}
          />
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setPreviewTarget(null)}
              className="h-10"
            >
              Close
            </Button>
            <Button
              onClick={() => {
                if (previewTarget) {
                  router.push(`/legal-pages/${previewTarget.id}`);
                }
              }}
              className="h-10"
            >
              Edit this page
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
