"use client";

import * as React from "react";
import {
  ColumnDef,
  ColumnFiltersState,
  SortingState,
  VisibilityState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button, buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  CheckCircle2, 
  AlertCircle, 
  Clock, 
  MoreHorizontal, 
  ArrowUpDown,
  ExternalLink,
  Users
} from "lucide-react";
import { Project } from "@/types";
import { cn } from "@/lib/utils";
import Link from "next/link";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface ProjectTableProps {
  data: Project[];
  isLeader?: boolean;
  onEdit?: (id: string) => void;
  onArchive?: (id: string) => void;
}

export function ProjectTable({ data, isLeader, onEdit, onArchive }: ProjectTableProps) {
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([]);
  const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = React.useState({});

  const columns: ColumnDef<Project>[] = [
    {
      accessorKey: "name",
      header: ({ column }) => {
        return (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            className="-ml-4 text-[10px] font-bold uppercase tracking-widest"
          >
            Project
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        );
      },
      cell: ({ row }) => (
        <div className="flex flex-col gap-0.5 max-w-[200px]">
          <Link 
            href={`/projects/${row.original.id}`}
            className="text-sm font-bold text-slate-900 hover:text-blue-600 transition-colors truncate"
          >
            {row.getValue("name")}
          </Link>
          <span className="text-[10px] text-slate-400 font-medium truncate italic">
            Created: {new Date(row.original.createdAt).toLocaleDateString()}
          </span>
        </div>
      ),
    },
    {
      accessorKey: "client",
      header: () => <div className="text-[10px] font-bold uppercase tracking-widest">Client</div>,
      cell: ({ row }) => <div className="text-sm font-medium text-slate-600">{row.getValue("client")}</div>,
    },
    {
      accessorKey: "fiverrOrderId",
      header: () => <div className="text-[10px] font-bold uppercase tracking-widest">FO Number</div>,
      cell: ({ row }) => (
        <div className="text-[11px] font-mono font-bold text-slate-400 uppercase tracking-wider">
          {row.getValue("fiverrOrderId") || "N/A"}
        </div>
      ),
    },
    {
      accessorKey: "phase",
      header: () => <div className="text-[10px] font-bold uppercase tracking-widest text-center">Phase</div>,
      cell: ({ row }) => (
        <div className="text-center">
          <Badge variant="outline" className="text-[9px] font-black uppercase tracking-widest px-1.5 py-0 border-blue-100 text-blue-600 bg-blue-50/30">
            {row.getValue("phase")}
          </Badge>
        </div>
      ),
    },
    {
      accessorKey: "status",
      header: () => <div className="text-[10px] font-bold uppercase tracking-widest text-center">Status</div>,
      cell: ({ row }) => {
        const status = row.getValue("status") as string;
        const deliveryStatus = row.original.deliveryStatus;

        if (deliveryStatus === "on_track") {
          return (
            <div className="flex justify-center">
              <Badge className="bg-emerald-500 text-white border-none text-[9px] font-black uppercase tracking-widest px-2 py-0.5">
                <CheckCircle2 className="size-3 mr-1" />
                On Track
              </Badge>
            </div>
          );
        }
        if (deliveryStatus === "at_risk") {
          return (
            <div className="flex justify-center">
              <Badge className="bg-amber-500 text-white border-none text-[9px] font-black uppercase tracking-widest px-2 py-0.5">
                <AlertCircle className="size-3 mr-1" />
                At Risk
              </Badge>
            </div>
          );
        }
        if (status === "on_hold") {
          return (
            <div className="flex justify-center">
              <Badge variant="outline" className="text-[9px] font-black uppercase tracking-widest px-2 py-0.5 border-slate-200 text-slate-500">
                On Hold
              </Badge>
            </div>
          );
        }
        if (status === "completed") {
          return (
            <div className="flex justify-center">
              <Badge className="bg-blue-500 text-white border-none text-[9px] font-black uppercase tracking-widest px-2 py-0.5">
                Completed
              </Badge>
            </div>
          );
        }
        return <div className="text-center text-xs font-medium text-slate-500 capitalize">{status}</div>;
      },
    },
    {
      accessorKey: "priority",
      header: () => <div className="text-[10px] font-bold uppercase tracking-widest text-center">Priority</div>,
      cell: ({ row }) => {
        const priority = row.getValue("priority") as string;
        const colors: Record<string, string> = {
          high: "text-red-600 bg-red-100",
          medium: "text-amber-600 bg-amber-100",
          low: "text-emerald-600 bg-emerald-100",
          urgent: "text-purple-600 bg-purple-100",
        };
        const dots: Record<string, string> = {
          high: "🔴",
          medium: "🟡",
          low: "🟢",
          urgent: "🟣",
        };
        
        return (
          <div className="flex justify-center">
            <Badge variant="outline" className={cn("text-[9px] font-black uppercase tracking-widest px-1.5 py-0 border-none flex gap-1 items-center", colors[priority] || "bg-slate-100")}>
              <span>{dots[priority] || "⚪"}</span>
              {priority}
            </Badge>
          </div>
        );
      },
    },
    {
      accessorKey: "progress",
      header: ({ column }) => {
        return (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            className="text-[10px] font-bold uppercase tracking-widest"
          >
            Progress
            <ArrowUpDown className="ml-2 h-3 w-3" />
          </Button>
        );
      },
      cell: ({ row }) => {
        const progress = parseFloat(row.getValue("progress"));
        return (
          <div className="flex flex-col gap-1 w-24">
            <div className="flex items-center justify-between text-[10px] font-bold text-slate-500">
              <span>{progress}%</span>
            </div>
            <Progress value={progress} className="h-1 bg-slate-100" />
          </div>
        );
      },
    },
    {
      accessorKey: "budget",
      header: () => <div className="text-[10px] font-bold uppercase tracking-widest">Budget</div>,
      cell: ({ row }) => (
        <div className="text-sm font-bold text-slate-700">
          ৳{parseFloat(row.getValue("budget")).toLocaleString()}
        </div>
      ),
    },
    {
      id: "timeline",
      header: () => <div className="text-[10px] font-bold uppercase tracking-widest">Timeline</div>,
      cell: ({ row }) => (
        <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
          <Clock className="size-3 text-slate-400" />
          Jan – Jun 2024
        </div>
      ),
    },
    {
      accessorKey: "memberCount",
      header: () => <div className="text-[10px] font-bold uppercase tracking-widest text-center">Team</div>,
      cell: ({ row }) => {
        const members = row.original.members || [];
        const count = row.getValue("memberCount") as number;

        return (
          <div className="flex justify-center">
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger className={cn("flex items-center gap-1.5 px-2 py-1 bg-slate-50 border rounded-md hover:bg-slate-100 transition-colors cursor-pointer outline-none focus-visible:ring-1 focus-visible:ring-ring")}>
                  <Users className="size-3 text-slate-400" />
                  <span className="text-xs font-bold text-slate-600">+{count}</span>
                </TooltipTrigger>
                <TooltipContent className="p-3 w-56 bg-white border shadow-lg text-slate-900">
                  <div className="space-y-3">
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Team Members</p>
                    <div className="space-y-2">
                      {members.length > 0 ? (
                        members.slice(0, 5).map((member) => (
                          <div key={member.id} className="flex items-center gap-2">
                            <Avatar className="size-6 border">
                              <AvatarImage src={member.photo || ""} />
                              <AvatarFallback className="text-[10px] font-bold bg-slate-100">
                                {member.name.split(" ").map(n => n[0]).join("")}
                              </AvatarFallback>
                            </Avatar>
                            <span className="text-[11px] font-bold text-slate-700">{member.name}</span>
                          </div>
                        ))
                      ) : (
                        <p className="text-[11px] text-slate-400 italic">No members assigned</p>
                      )}
                      {members.length > 5 && (
                        <p className="text-[10px] text-slate-400 font-bold ml-8">
                          + {members.length - 5} more members
                        </p>
                      )}
                    </div>
                  </div>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
        );
      },
    },
    {
      id: "actions",
      enableHiding: false,
      cell: ({ row }) => {
        const project = row.original;

        return (
          <DropdownMenu>
            <DropdownMenuTrigger 
              className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "hover:bg-slate-100 h-8 w-8 p-0")}
              onClick={(e: React.MouseEvent) => e.stopPropagation()}
            >
              <span className="sr-only">Open menu</span>
              <MoreHorizontal className="h-4 w-4" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Actions</DropdownMenuLabel>
              <DropdownMenuItem onClick={() => navigator.clipboard.writeText(project.id)}>
                Copy Project ID
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <Link href={`/projects/${project.id}`}>
                <DropdownMenuItem>View Details</DropdownMenuItem>
              </Link>
              {isLeader && (
                <>
                  <DropdownMenuItem onClick={() => onEdit?.(project.id)}>Edit Project</DropdownMenuItem>
                  <DropdownMenuItem 
                    onClick={() => onArchive?.(project.id)}
                    className="text-red-600 focus:text-red-600 focus:bg-red-50"
                  >
                    Archive Project
                  </DropdownMenuItem>
                </>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        );
      },
    },
  ];

  const table = useReactTable({
    data,
    columns,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection,
    },
    initialState: {
      pagination: {
        pageSize: 10,
      },
    },
  });

  return (
    <div className="w-full">
      <div className="rounded-xl border bg-white shadow-sm overflow-hidden mb-4">
        <Table>
          <TableHeader className="bg-slate-50/50">
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id} className="hover:bg-transparent border-b">
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead key={header.id} className="h-10 px-4">
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                  className="hover:bg-slate-50/50 border-b last:border-0 transition-colors"
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id} className="py-3 px-4">
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center text-slate-500 font-medium"
                >
                  No projects found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      
      <div className="flex items-center justify-between">
        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">
          Showing {table.getFilteredRowModel().rows.length} Projects
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
            className="text-[10px] font-bold uppercase tracking-wider h-8"
          >
            Previous
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
            className="text-[10px] font-bold uppercase tracking-wider h-8"
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}
