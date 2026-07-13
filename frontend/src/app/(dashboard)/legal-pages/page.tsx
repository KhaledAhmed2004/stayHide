"use client";

import { useCallback, useMemo, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  FileText,
  Plus,
  CheckCircle2,
  FileEdit,
  Archive,
  Eye,
  Trash2Icon,
} from "lucide-react";
import { DataTable } from "@/components/ui/data-table";
import { Skeleton } from "@/components/ui/skeleton";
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
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { getLegalPageColumns } from "@/components/legal-pages";
import { legalService } from "@/services/legal.service";
import type { LegalPage, LegalPageStatus } from "@/types";

type FilterTab = "all" | LegalPageStatus | "trash";

export default function LegalPagesPage() {
  const router = useRouter();
  const [activePages, setActivePages] = useState<LegalPage[]>([]);
  const [trashPages, setTrashPages] = useState<LegalPage[]>([]);
  const [activeTab, setActiveTab] = useState<FilterTab>("all");
  const [deleteTarget, setDeleteTarget] = useState<LegalPage | null>(null);
  const [hardDeleteTarget, setHardDeleteTarget] = useState<LegalPage | null>(null);
  const [restoreTarget, setRestoreTarget] = useState<LegalPage | null>(null);
  const [previewTarget, setPreviewTarget] = useState<LegalPage | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const refresh = useCallback(async () => {
    try {
      setIsLoading(true);
      const [activeRes, trashRes] = await Promise.all([
        legalService.listLegalPages(),
        legalService.listTrashLegalPages()
      ]);
      if (activeRes.success) setActivePages(activeRes.data);
      if (trashRes.success) setTrashPages(trashRes.data);
    } catch (error) {
      toast.error("Failed to fetch legal pages");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const handleEdit = useCallback(
    (page: LegalPage) => {
      router.push(`/legal-pages/${page.slug}`);
    },
    [router]
  );


  const handlePreview = useCallback((page: LegalPage) => {
    setPreviewTarget(page);
  }, []);

  const handleDeleteRequest = useCallback((page: LegalPage) => {
    setDeleteTarget(page);
  }, []);

  const confirmDelete = useCallback(async () => {
    if (!deleteTarget) return;
    try {
      await legalService.deleteLegalPage(deleteTarget.slug);
      toast.success(`"${deleteTarget.title}" moved to trash`);
      setDeleteTarget(null);
      refresh();
    } catch (error) {
      toast.error("Failed to move legal page to trash");
    }
  }, [deleteTarget, refresh]);

  const handleHardDeleteRequest = useCallback((page: LegalPage) => {
    setHardDeleteTarget(page);
  }, []);

  const confirmHardDelete = useCallback(async () => {
    if (!hardDeleteTarget) return;
    try {
      await legalService.hardDeleteLegalPage(hardDeleteTarget.slug);
      toast.success(`"${hardDeleteTarget.title}" permanently deleted`);
      setHardDeleteTarget(null);
      refresh();
    } catch (error) {
      toast.error("Failed to permanently delete legal page");
    }
  }, [hardDeleteTarget, refresh]);

  const handleRestoreRequest = useCallback((page: LegalPage) => {
    setRestoreTarget(page);
  }, []);

  const confirmRestore = useCallback(async () => {
    if (!restoreTarget) return;
    try {
      await legalService.restoreLegalPage(restoreTarget.slug);
      toast.success(`"${restoreTarget.title}" restored successfully`);
      setRestoreTarget(null);
      refresh();
    } catch (error) {
      toast.error("Failed to restore legal page");
    }
  }, [restoreTarget, refresh]);

  const columns = useMemo(
    () =>
      getLegalPageColumns({
        onEdit: handleEdit,
        onDelete: handleDeleteRequest,
        onPreview: handlePreview,
        onRestore: handleRestoreRequest,
        onHardDelete: handleHardDeleteRequest,
      }),
    [handleEdit, handleDeleteRequest, handlePreview, handleRestoreRequest, handleHardDeleteRequest]
  );

  const filteredPages = useMemo(() => {
    if (activeTab === "trash") return trashPages;
    if (activeTab === "all") return activePages;
    return activePages.filter((p) => p.status === activeTab);
  }, [activePages, trashPages, activeTab]);

  const stats = useMemo(() => {
    const total = activePages.length;
    const published = activePages.filter((p) => p.status === "published").length;
    const draft = activePages.filter((p) => p.status === "draft").length;
    const archived = activePages.filter((p) => p.status === "archived").length;
    const trash = trashPages.length;
    return { total, published, draft, archived, trash };
  }, [activePages, trashPages]);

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
            {isLoading ? (
              <Skeleton className="h-8 w-16" />
            ) : (
              <div className="text-2xl font-bold">{stats.total}</div>
            )}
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
            {isLoading ? (
              <Skeleton className="h-8 w-16" />
            ) : (
              <div className="text-2xl font-bold">{stats.published}</div>
            )}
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
            {isLoading ? (
              <Skeleton className="h-8 w-16" />
            ) : (
              <div className="text-2xl font-bold">{stats.draft}</div>
            )}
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
            {isLoading ? (
              <Skeleton className="h-8 w-16" />
            ) : (
              <div className="text-2xl font-bold">{stats.archived}</div>
            )}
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
          <TabsTrigger
            value="trash"
            className="text-red-600 dark:text-red-400 data-[state=active]:bg-red-100 data-[state=active]:text-red-700 dark:data-[state=active]:bg-red-950 dark:data-[state=active]:text-red-300"
          >
            Trash ({stats.trash})
          </TabsTrigger>
        </TabsList>
      </Tabs>

      <DataTable 
        columns={columns} 
        data={filteredPages} 
        searchKey="title" 
        isLoading={isLoading} 
        emptyStateTitle={
          activePages.length === 0 && activeTab === "all" 
            ? "No legal pages yet" 
            : activeTab === "trash"
            ? "Trash is empty"
            : "No results found"
        }
        emptyStateDescription={
          activePages.length === 0 && activeTab === "all"
            ? "Create your first privacy policy, terms of service, or custom legal document to get started."
            : activeTab === "trash"
            ? "There are no deleted legal pages."
            : "Try adjusting your search or filters."
        }
        emptyState={
          (activeTab !== "trash" && activeTab !== "archived") ? (
            <Button 
              onClick={() => router.push("/legal-pages/new")} 
              className="mt-4 shadow-sm px-6 h-10"
            >
              <Plus className="mr-2 size-4" />
              Create New Legal Page
            </Button>
          ) : undefined
        }
      />

      <AlertDialog
        open={!!deleteTarget}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
      >
        <AlertDialogContent size="sm">
          <AlertDialogHeader>
            <AlertDialogMedia className="bg-destructive/10 text-destructive dark:bg-destructive/20 dark:text-destructive">
              <Trash2Icon />
            </AlertDialogMedia>
            <AlertDialogTitle>Move to trash?</AlertDialogTitle>
            <AlertDialogDescription>
              {deleteTarget
                ? `"${deleteTarget.title}" will be moved to the trash. It will be permanently deleted after 30 days.`
                : ""}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel variant="outline">Cancel</AlertDialogCancel>
            <AlertDialogAction variant="destructive" onClick={confirmDelete}>
              Move to Trash
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <AlertDialog
        open={!!hardDeleteTarget}
        onOpenChange={(open) => !open && setHardDeleteTarget(null)}
      >
        <AlertDialogContent size="sm">
          <AlertDialogHeader>
            <AlertDialogMedia className="bg-destructive/10 text-destructive dark:bg-destructive/20 dark:text-destructive">
              <Trash2Icon />
            </AlertDialogMedia>
            <AlertDialogTitle>Permanently delete?</AlertDialogTitle>
            <AlertDialogDescription>
              {hardDeleteTarget
                ? `"${hardDeleteTarget.title}" will be permanently removed. This action cannot be undone.`
                : ""}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel variant="outline">Cancel</AlertDialogCancel>
            <AlertDialogAction variant="destructive" onClick={confirmHardDelete}>
              Delete Permanently
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <AlertDialog
        open={!!restoreTarget}
        onOpenChange={(open) => !open && setRestoreTarget(null)}
      >
        <AlertDialogContent size="sm">
          <AlertDialogHeader>
            <AlertDialogMedia className="bg-primary/10 text-primary dark:bg-primary/20 dark:text-primary">
              <CheckCircle2 />
            </AlertDialogMedia>
            <AlertDialogTitle>Restore legal page?</AlertDialogTitle>
            <AlertDialogDescription>
              {restoreTarget
                ? `"${restoreTarget.title}" will be restored and visible in the active list again.`
                : ""}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel variant="outline">Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmRestore}>
              Restore
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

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
                  router.push(`/legal-pages/${previewTarget.slug}`);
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
