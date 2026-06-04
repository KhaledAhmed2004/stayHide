"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Member } from "@/types";
import { Camera, Loader2 } from "lucide-react";
import { toast } from "sonner";

interface MemberFormModalProps {
  member: Member | null; // null for add, object for edit
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: Partial<Member>) => Promise<void>;
}

export function MemberFormModal({
  member,
  isOpen,
  onClose,
  onSubmit,
}: MemberFormModalProps) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<Partial<Member>>({
    name: "",
    employeeId: "",
    email: "",
    phone: "",
    designation: "",
    role: "Member",
    joinDate: new Date().toISOString().split("T")[0],
  });

  useEffect(() => {
    if (member) {
      setFormData({
        ...member,
      });
    } else {
      setFormData({
        name: "",
        employeeId: "",
        email: "",
        phone: "",
        designation: "",
        role: "Member",
        joinDate: new Date().toISOString().split("T")[0],
      });
    }
  }, [member, isOpen]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await onSubmit(formData);
      toast.success(member ? "Member updated successfully" : "Member added successfully");
      onClose();
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px] p-0 overflow-hidden">
        <form onSubmit={handleFormSubmit}>
          <DialogHeader className="p-6 pb-0">
            <DialogTitle>{member ? "Edit Member" : "Add New Member"}</DialogTitle>
          </DialogHeader>

          <ScrollArea className="max-h-[70vh] px-6 py-4">
            <div className="space-y-6">
              {/* Photo Upload Placeholder */}
              <div className="flex flex-col items-center justify-center space-y-2">
                <div className="relative group cursor-pointer">
                  <div className="size-24 rounded-full bg-slate-100 border-2 border-dashed border-slate-300 flex items-center justify-center text-slate-400 group-hover:bg-slate-200 transition-colors overflow-hidden">
                    {formData.photo ? (
                      <img src={formData.photo} alt="Preview" className="size-full object-cover" />
                    ) : (
                      <Camera className="size-8" />
                    )}
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/20 rounded-full">
                    <span className="text-[10px] font-bold text-white uppercase">Upload</span>
                  </div>
                </div>
                <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">
                  Member Photo
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="employeeId">Employee ID</Label>
                  <Input
                    id="employeeId"
                    name="employeeId"
                    placeholder="e.g. E-001"
                    required
                    value={formData.employeeId}
                    onChange={handleChange}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    name="name"
                    placeholder="Enter full name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="rahim@example.com"
                    required
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    name="phone"
                    placeholder="+880-1712-345678"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="designation">Designation</Label>
                  <Input
                    id="designation"
                    name="designation"
                    placeholder="e.g. Sr. Developer"
                    required
                    value={formData.designation}
                    onChange={handleChange}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="role">Role</Label>
                  <Input
                    id="role"
                    name="role"
                    placeholder="e.g. Member"
                    required
                    value={formData.role}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="joinDate">Join Date</Label>
                <Input
                  id="joinDate"
                  name="joinDate"
                  type="date"
                  required
                  value={formData.joinDate}
                  onChange={handleChange}
                />
              </div>
            </div>
          </ScrollArea>

          <DialogFooter className="p-6 pt-2 bg-slate-50/50 border-t">
            <Button type="button" variant="outline" onClick={onClose} disabled={loading}>
              Cancel
            </Button>
            <Button type="submit" disabled={loading} className="min-w-[100px]">
              {loading ? (
                <Loader2 className="size-4 animate-spin" />
              ) : member ? (
                "Save Changes"
              ) : (
                "Add Member"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
