"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Member, Seat } from "@/types";
import { Edit2, Trash2, Undo2, UserPlus } from "lucide-react";

interface SeatCardProps {
  seat?: Seat;
  member?: Member;
  variant: "occupied" | "available" | "unassigned";
  onAssign?: (seatId: string) => void;
  onUnassign?: (seatId: string) => void;
  onEdit?: (memberId: string) => void;
  onDelete?: (memberId: string) => void;
  onViewProfile?: (member: Member) => void;
  isLeader?: boolean;
}

export function SeatCard({
  seat,
  member,
  variant,
  onAssign,
  onUnassign,
  onEdit,
  onDelete,
  onViewProfile,
  isLeader = false,
}: SeatCardProps) {
  const displayMember = member || seat?.member;

  return (
    <Card
      className={cn(
        "group relative overflow-hidden transition-all hover:shadow-md",
        variant === "available" && "border-dashed bg-slate-50/50"
      )}
    >
      <CardContent className="p-4">
        {/* Header: Seat Label & Status Dot */}
        <div className="mb-4 flex items-center justify-between">
          <span className="text-xs font-bold tracking-wider text-muted-foreground uppercase">
            {variant === "unassigned" ? "No Seat" : seat?.label}
          </span>
          <div
            className={cn(
              "size-2 rounded-full",
              variant === "occupied" && "bg-emerald-500",
              variant === "available" && "bg-slate-300",
              variant === "unassigned" && "bg-slate-800"
            )}
          />
        </div>

        {/* Content Area */}
        <div
          className="flex flex-col items-center text-center cursor-pointer"
          onClick={() => displayMember && onViewProfile?.(displayMember)}
        >
          {variant === "available" ? (
            <div
              className="flex flex-col items-center py-4"
              onClick={(e) => {
                e.stopPropagation();
                seat && onAssign?.(seat.id);
              }}
            >
              <div className="mb-3 flex size-12 items-center justify-center rounded-full bg-slate-100 text-slate-400 group-hover:bg-slate-200 group-hover:text-slate-600 transition-colors">
                <UserPlus className="size-6" />
              </div>
              <p className="text-sm font-medium text-slate-500">Available</p>
              <p className="text-xs text-slate-400">Click to assign</p>
            </div>
          ) : (
            <>
              <Avatar className="mb-3 size-16 border-2 border-background ring-2 ring-slate-100">
                <AvatarImage src={displayMember?.photo || ""} alt={displayMember?.name} />
                <AvatarFallback className="bg-slate-100 text-lg font-semibold text-slate-600">
                  {displayMember?.name?.split(" ").map(n => n[0]).join("")}
                </AvatarFallback>
              </Avatar>
              <h3 className="line-clamp-1 font-semibold text-slate-900">
                {displayMember?.name}
              </h3>
              <p className="text-xs font-medium text-slate-500">
                ID: {displayMember?.employeeId}
              </p>
              <p className="mt-1 line-clamp-1 text-xs text-slate-400">
                {displayMember?.designation}
              </p>
              <p className="mt-0.5 text-[10px] text-slate-400">
                Join: {displayMember?.joinDate}
              </p>
            </>
          )}
        </div>

        {/* Action Buttons (Leaders Only) */}
        {isLeader && variant !== "available" && (
          <div className="mt-4 flex items-center justify-center gap-2 border-t pt-3">
            <Button
              variant="ghost"
              size="icon"
              className="size-8 rounded-full text-slate-400 hover:bg-blue-50 hover:text-blue-600"
              onClick={() => displayMember && onEdit?.(displayMember.id)}
            >
              <Edit2 className="size-3.5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="size-8 rounded-full text-slate-400 hover:bg-red-50 hover:text-red-600"
              onClick={() => displayMember && onDelete?.(displayMember.id)}
            >
              <Trash2 className="size-3.5" />
            </Button>
            {variant === "occupied" && (
              <Button
                variant="ghost"
                size="icon"
                className="size-8 rounded-full text-slate-400 hover:bg-amber-50 hover:text-amber-600"
                onClick={() => seat && onUnassign?.(seat.id)}
              >
                <Undo2 className="size-3.5" />
              </Button>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
