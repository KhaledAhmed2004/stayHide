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
import { Member, Project, ProjectMemberPreview } from "@/types";
import { Search, UserPlus, X, Loader2, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

interface ManageMembersModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
  onAddMember: (projectId: string, memberId: string) => Promise<void>;
  onRemoveMember: (projectId: string, memberId: string) => Promise<void>;
  availableMembers: Member[]; // Members not currently in the project
}

export function ManageMembersModal({
  project,
  isOpen,
  onClose,
  onAddMember,
  onRemoveMember,
  availableMembers,
}: ManageMembersModalProps) {
  const [search, setSearch] = useState("");
  const [loadingId, setLoadingId] = useState<string | null>(null);

  if (!project) return null;

  const filteredAvailable = availableMembers.filter(m => 
    m.name.toLowerCase().includes(search.toLowerCase()) || 
    m.employeeId.toLowerCase().includes(search.toLowerCase())
  );

  const handleAdd = async (memberId: string) => {
    setLoadingId(memberId);
    try {
      await onAddMember(project.id, memberId);
      toast.success("Member added to project");
    } catch (error) {
      toast.error("Failed to add member");
    } finally {
      setLoadingId(null);
    }
  };

  const handleRemove = async (memberId: string) => {
    setLoadingId(memberId);
    try {
      await onRemoveMember(project.id, memberId);
      toast.success("Member removed from project");
    } catch (error) {
      toast.error("Failed to remove member");
    } finally {
      setLoadingId(null);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px] p-0 overflow-hidden">
        <DialogHeader className="p-6 pb-0">
          <DialogTitle>Manage Team: {project.name}</DialogTitle>
        </DialogHeader>

        <div className="p-6 space-y-6">
          {/* Current Team Section */}
          <div className="space-y-3">
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
              Current Team ({project.members.length})
            </h4>
            <ScrollArea className="h-[180px] pr-4 border rounded-lg bg-slate-50/50">
              <div className="p-2 space-y-2">
                {project.members.length > 0 ? (
                  project.members.map((member) => (
                    <div key={member.id} className="flex items-center justify-between p-2 rounded-md bg-white border shadow-sm group">
                      <div className="flex items-center gap-3">
                        <Avatar className="size-8">
                          <AvatarImage src={member.photo || ""} />
                          <AvatarFallback className="text-[10px] font-bold">
                            {member.name.split(" ").map(n => n[0]).join("")}
                          </AvatarFallback>
                        </Avatar>
                        <span className="text-sm font-bold text-slate-700">{member.name}</span>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="size-7 text-slate-400 hover:text-red-500 hover:bg-red-50 transition-colors"
                        onClick={() => handleRemove(member.id)}
                        disabled={loadingId === member.id}
                      >
                        {loadingId === member.id ? (
                          <Loader2 className="size-3 animate-spin" />
                        ) : (
                          <X className="size-4" />
                        )}
                      </Button>
                    </div>
                  ))
                ) : (
                  <div className="flex flex-col items-center justify-center h-full py-8 text-center">
                    <p className="text-xs text-slate-400 italic">No members assigned yet</p>
                  </div>
                )}
              </div>
            </ScrollArea>
          </div>

          {/* Add Members Section */}
          <div className="space-y-3">
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
              Add Members
            </h4>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
              <Input
                placeholder="Search members..."
                className="pl-9"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <ScrollArea className="h-[220px] pr-4">
              <div className="space-y-2">
                {filteredAvailable.length > 0 ? (
                  filteredAvailable.map((member) => (
                    <div key={member.id} className="flex items-center justify-between p-3 rounded-lg border bg-white hover:bg-slate-50 transition-colors group">
                      <div className="flex items-center gap-3">
                        <Avatar className="size-10">
                          <AvatarImage src={member.photo || ""} />
                          <AvatarFallback className="text-xs font-bold">
                            {member.name.split(" ").map(n => n[0]).join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex flex-col">
                          <span className="text-sm font-bold text-slate-800">{member.name}</span>
                          <span className="text-[10px] font-medium text-slate-500">{member.designation} • {member.employeeId}</span>
                        </div>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        className="h-8 gap-1.5 text-blue-600 border-blue-100 hover:bg-blue-50 hover:border-blue-200"
                        onClick={() => handleAdd(member.id)}
                        disabled={loadingId === member.id}
                      >
                        {loadingId === member.id ? (
                          <Loader2 className="size-3 animate-spin" />
                        ) : (
                          <>
                            <UserPlus className="size-3" />
                            Add
                          </>
                        )}
                      </Button>
                    </div>
                  ))
                ) : (
                  <div className="flex flex-col items-center justify-center py-8 text-center">
                    <p className="text-sm text-slate-400">No available members found</p>
                  </div>
                )}
              </div>
            </ScrollArea>
          </div>
        </div>

        <div className="p-4 bg-slate-50 border-t flex justify-end">
          <Button onClick={onClose}>Done</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
