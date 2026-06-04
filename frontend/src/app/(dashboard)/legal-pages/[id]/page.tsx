"use client";

import { use, useEffect, useState } from "react";
import Link from "next/link";
import { ChevronRight, FileX2 } from "lucide-react";
import { LegalPageForm } from "@/components/legal-pages";
import { getLegalPage } from "@/lib/mock/legal-pages";
import type { LegalPage } from "@/types";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

function formatDate(dateStr: string): string {
  const d = new Date(dateStr);
  return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

export default function EditLegalPagePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const [page, setPage] = useState<LegalPage | null | undefined>(undefined);

  useEffect(() => {
    setPage(getLegalPage(id) ?? null);
  }, [id]);

  if (page === undefined) {
    return (
      <div className="space-y-6 pb-10">
        <Skeleton className="h-10 w-48" />
        <Skeleton className="h-64 w-full" />
        <Skeleton className="h-96 w-full" />
      </div>
    );
  }

  if (page === null) {
    return (
      <div className="pb-10">
        <Card className="border-dashed">
          <CardContent className="flex flex-col items-center justify-center gap-4 py-16 text-center">
            <div className="flex size-14 items-center justify-center rounded-full bg-muted">
              <FileX2 className="size-7 text-muted-foreground" />
            </div>
            <div className="space-y-1">
              <h2 className="text-xl font-semibold">Legal page not found</h2>
              <p className="text-sm text-muted-foreground max-w-sm">
                The page you&apos;re looking for doesn&apos;t exist or may have been
                removed.
              </p>
            </div>
            <Button render={<Link href="/legal-pages" />}>
              Back to legal pages
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-10">
      <div className="space-y-3">
        <nav className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <Link
            href="/legal-pages"
            className="hover:text-foreground transition-colors"
          >
            Legal Pages
          </Link>
          <ChevronRight className="size-4" />
          <span className="text-foreground truncate">{page.title}</span>
        </nav>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground">
              Edit: {page.title}
            </h1>
            <p className="text-muted-foreground mt-1">
              Update content, change status, or adjust the slug.
            </p>
          </div>
          <div className="grid gap-1 rounded-md border bg-muted/30 px-4 py-2 text-xs text-muted-foreground sm:text-right">
            <div>
              <span className="font-medium text-foreground">Created:</span>{" "}
              {formatDate(page.createdAt)}
            </div>
            <div>
              <span className="font-medium text-foreground">Updated:</span>{" "}
              {formatDate(page.updatedAt)}
            </div>
            <div className="font-mono">ID: {page.id}</div>
          </div>
        </div>
      </div>

      <LegalPageForm initialData={page} />
    </div>
  );
}
