"use client";

import type { ColumnDef } from "@tanstack/react-table";
import {
  ArrowUpDown,
  MoreHorizontal,
  Pencil,
  Trash2,
  Copy,
  ExternalLink,
  RefreshCw,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { LegalPage, LegalPageStatus } from "@/types";

interface LegalPageActions {
  onEdit: (page: LegalPage) => void;
  onDelete: (page: LegalPage) => void;
  onPreview: (page: LegalPage) => void;
  onRestore?: (page: LegalPage) => void;
  onHardDelete?: (page: LegalPage) => void;
}

const statusStyles: Record<LegalPageStatus, string> = {
  published:
    "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800",
  draft:
    "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300 border-gray-200 dark:border-gray-700",
  archived:
    "bg-slate-100 text-slate-800 dark:bg-slate-900/30 dark:text-slate-300 border-slate-200 dark:border-slate-800",
};

const statusLabel: Record<LegalPageStatus, string> = {
  published: "Published",
  draft: "Draft",
  archived: "Archived",
};

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

function formatDate(dateStr: string): string {
  const d = new Date(dateStr);
  return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

export function getLegalPageColumns(
  actions: LegalPageActions
): ColumnDef<LegalPage>[] {
  return [
    {
      accessorKey: "title",
      header: ({ column }) => (
        <button
          type="button"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          className="inline-flex items-center gap-1.5 font-semibold text-foreground/80 hover:text-foreground transition-colors"
        >
          Page
          <ArrowUpDown className="size-3.5 text-muted-foreground" />
        </button>
      ),
      cell: ({ row }) => {
        const page = row.original;
        return (
          <div className="flex flex-col min-w-0">
            <button
              type="button"
              onClick={() => actions.onEdit(page)}
              className="text-left font-semibold text-sm truncate hover:text-primary transition-colors"
            >
              {page.title}
            </button>
            <span className="text-xs text-muted-foreground truncate">
              /legal/{page.slug}
            </span>
          </div>
        );
      },
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => {
        const status = row.getValue("status") as LegalPageStatus;
        return (
          <Badge
            variant="outline"
            className={`${statusStyles[status]} font-semibold px-2.5 py-0.5 rounded-full border shadow-sm whitespace-nowrap`}
          >
            <span className="mr-1.5 size-1.5 rounded-full bg-current" />
            {statusLabel[status]}
          </Badge>
        );
      },
      filterFn: (row, id, value) => {
        if (!value || value === "all") return true;
        return row.getValue(id) === value;
      },
    },
    {
      accessorKey: "updatedAt",
      header: ({ column }) => (
        <button
          type="button"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          className="inline-flex items-center gap-1.5 font-semibold text-foreground/80 hover:text-foreground transition-colors"
        >
          Last Updated
          <ArrowUpDown className="size-3.5 text-muted-foreground" />
        </button>
      ),
      cell: ({ row }) => (
        <span className="text-sm text-muted-foreground">
          {formatDate(row.getValue("updatedAt"))}
        </span>
      ),
    },
    {
      accessorKey: "createdAt",
      header: "Created",
      cell: ({ row }) => (
        <span className="text-sm text-muted-foreground">
          {formatDate(row.getValue("createdAt"))}
        </span>
      ),
    },
    {
      id: "actions",
      enableHiding: false,
      cell: ({ row }) => {
        const page = row.original;
        return (
          <div className="flex justify-end">
            <DropdownMenu>
              <DropdownMenuTrigger
                aria-label={`Actions for ${page.title}`}
                className={cn(
                  buttonVariants({ variant: "ghost", size: "icon" }),
                  "size-8 hover:bg-muted rounded-full"
                )}
              >
                <MoreHorizontal className="size-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                {page.isDeleted ? (
                  <>
                    <DropdownMenuItem
                      onClick={() => actions.onRestore?.(page)}
                      className="cursor-pointer"
                    >
                      <RefreshCw className="mr-2 size-4 text-muted-foreground" />
                      Restore
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      onClick={() => actions.onHardDelete?.(page)}
                      className="text-destructive focus:text-destructive cursor-pointer"
                    >
                      <Trash2 className="mr-2 size-4" />
                      Delete Permanently
                    </DropdownMenuItem>
                  </>
                ) : (
                  <>
                    <DropdownMenuItem
                      onClick={() => actions.onEdit(page)}
                      className="cursor-pointer"
                    >
                      <Pencil className="mr-2 size-4 text-muted-foreground" />
                      Edit
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => actions.onPreview(page)}
                      className="cursor-pointer"
                    >
                      <ExternalLink className="mr-2 size-4 text-muted-foreground" />
                      Preview
                    </DropdownMenuItem>

                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      onClick={() => actions.onDelete(page)}
                      className="text-destructive focus:text-destructive cursor-pointer"
                    >
                      <Trash2 className="mr-2 size-4" />
                      Move to Trash
                    </DropdownMenuItem>
                  </>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        );
      },
    },
  ];
}
