"use client";

import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Member, Seat } from "@/types";
import { Search, Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface SeatAssignModalProps {
  seat: Seat | null;
  unassignedMembers: Member[];
  isOpen: boolean;
  onClose: () => void;
  onAssign: (seatId: string, memberId: string) => void;
}

export function SeatAssignModal({
  seat,
  unassignedMembers,
  isOpen,
  onClose,
  onAssign,
}: SeatAssignModalProps) {
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  if (!seat) return null;

  const filteredMembers = unassignedMembers.filter(m => 
    m.name.toLowerCase().includes(search.toLowerCase()) || 
    m.employeeId.toLowerCase().includes(search.toLowerCase())
  );

  const selectedMember = unassignedMembers.find(m => m.id === selectedId);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Assign to Seat {seat.label}</DialogTitle>
        </DialogHeader>

        <div className="relative mt-4">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search unassigned member..."
            className="pl-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <ScrollArea className="mt-4 h-[300px] pr-4">
          <div className="space-y-2">
            {filteredMembers.length > 0 ? (
              filteredMembers.map((member) => (
                <button
                  key={member.id}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-lg border p-3 text-left transition-all hover:bg-slate-50",
                    selectedId === member.id ? "border-blue-500 bg-blue-50/50 ring-1 ring-blue-500" : "bg-white"
                  )}
                  onClick={() => setSelectedId(member.id)}
                >
                  <Avatar className="size-10">
                    <AvatarImage src={member.photo || ""} alt={member.name} />
                    <AvatarFallback className="bg-slate-100 text-sm font-semibold text-slate-600">
                      {member.name.split(" ").map(n => n[0]).join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 overflow-hidden">
                    <p className="line-clamp-1 font-semibold text-slate-900">{member.name}</p>
                    <p className="text-xs text-slate-500">{member.employeeId} • {member.designation}</p>
                  </div>
                  {selectedId === member.id && (
                    <div className="flex size-5 items-center justify-center rounded-full bg-blue-500 text-white">
                      <Check className="size-3" />
                    </div>
                  )}
                </button>
              ))
            ) : (
              <div className="flex h-32 flex-col items-center justify-center text-center">
                <p className="text-sm text-muted-foreground">No unassigned members found</p>
              </div>
            )}
          </div>
        </ScrollArea>

        <div className="mt-6 flex gap-3">
          <Button 
            className="flex-1" 
            disabled={!selectedId}
            onClick={() => {
              if (selectedId) {
                onAssign(seat.id, selectedId);
                onClose();
              }
            }}
          >
            Assign Member
          </Button>
          <Button variant="outline" className="flex-1" onClick={onClose}>
            Cancel
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
