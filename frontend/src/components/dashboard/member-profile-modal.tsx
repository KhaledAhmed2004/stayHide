"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Member } from "@/types";
import { Edit2, Mail, Phone, Calendar, Hash, Briefcase, Sofa } from "lucide-react";

interface MemberProfileModalProps {
  member: Member | null;
  isOpen: boolean;
  onClose: () => void;
  onEdit?: (member: Member) => void;
  isLeader?: boolean;
}

export function MemberProfileModal({
  member,
  isOpen,
  onClose,
  onEdit,
  isLeader = false,
}: MemberProfileModalProps) {
  if (!member) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px] p-0 overflow-hidden">
        <DialogHeader className="p-6 pb-0">
          <DialogTitle>Member Profile</DialogTitle>
        </DialogHeader>
        
        <ScrollArea className="max-h-[80vh] px-6 pb-6">
          <div className="flex flex-col items-center py-6">
            <Avatar className="mb-4 size-24 border-4 border-background ring-2 ring-slate-100">
              <AvatarImage src={member.photo || ""} alt={member.name} />
              <AvatarFallback className="text-2xl font-bold bg-slate-100 text-slate-600">
                {member.name.split(" ").map(n => n[0]).join("")}
              </AvatarFallback>
            </Avatar>
            <h2 className="text-xl font-bold text-slate-900">{member.name}</h2>
            <p className="text-sm font-medium text-slate-500">{member.designation}</p>
          </div>

          <div className="grid gap-4 py-2">
            <ProfileItem icon={Hash} label="Employee ID" value={member.employeeId} />
            <ProfileItem icon={Mail} label="Email" value={member.email} />
            <ProfileItem icon={Phone} label="Phone" value={member.phone} />
            <ProfileItem icon={Briefcase} label="Role" value={member.role} />
            <ProfileItem icon={Calendar} label="Join Date" value={member.joinDate} />
            <ProfileItem 
              icon={Sofa} 
              label="Seat" 
              value={member.seat?.label || "Not assigned"} 
              valueClassName={!member.seat ? "text-amber-600 italic" : ""}
            />
          </div>

          <div className="mt-6 flex gap-3">
            {isLeader && (
              <Button 
                className="flex-1 gap-2" 
                onClick={() => {
                  onEdit?.(member);
                  onClose();
                }}
              >
                <Edit2 className="size-4" />
                Edit Profile
              </Button>
            )}
            <Button variant="outline" className="flex-1" onClick={onClose}>
              Close
            </Button>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}

function ProfileItem({ 
  icon: Icon, 
  label, 
  value, 
  valueClassName 
}: { 
  icon: React.ElementType; 
  label: string; 
  value: string;
  valueClassName?: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-lg border bg-slate-50/50 p-3">
      <div className="flex size-8 items-center justify-center rounded-full bg-white text-slate-400 shadow-sm">
        <Icon className="size-4" />
      </div>
      <div>
        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
          {label}
        </p>
        <p className={cn("text-sm font-medium text-slate-700", valueClassName)}>
          {value}
        </p>
      </div>
    </div>
  );
}

import { cn } from "@/lib/utils";
