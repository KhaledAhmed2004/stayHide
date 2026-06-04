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
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { Project, ProjectPriority, ProjectStatus, ProjectPhase } from "@/types";
import { Loader2, Calendar, DollarSign, FileText } from "lucide-react";
import { toast } from "sonner";

interface ProjectFormModalProps {
  project?: Project | null;
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: Partial<Project>) => Promise<void>;
}

export function ProjectFormModal({
  project,
  isOpen,
  onClose,
  onSubmit,
}: ProjectFormModalProps) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<Partial<Project>>({
    name: "",
    client: "",
    fiverrOrderId: "",
    description: "",
    budget: 0,
    priority: "medium",
    status: "draft",
    phase: "planning",
    progress: 0,
    startDate: new Date().toISOString().split("T")[0],
    endDate: "",
  });

  useEffect(() => {
    if (project) {
      setFormData({ ...project });
    } else {
      setFormData({
        name: "",
        client: "",
        fiverrOrderId: "",
        description: "",
        budget: 0,
        priority: "medium",
        status: "draft",
        phase: "planning",
        progress: 0,
        startDate: new Date().toISOString().split("T")[0],
        endDate: "",
      });
    }
  }, [project, isOpen]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ 
      ...prev, 
      [name]: name === "budget" || name === "progress" ? Number(value) : value 
    }));
  };

  const handleSelectChange = (name: string, value: string | null) => {
    if (value) {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await onSubmit(formData);
      toast.success(project ? "Project updated successfully" : "Project created successfully");
      onClose();
    } catch (error) {
      toast.error("Failed to save project. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px] p-0 overflow-hidden">
        <form onSubmit={handleFormSubmit}>
          <DialogHeader className="p-6 pb-0">
            <DialogTitle>{project ? "Edit Project" : "Create New Project"}</DialogTitle>
          </DialogHeader>

          <ScrollArea className="max-h-[75vh] px-6 py-4">
            <div className="space-y-6">
              {/* Basic Info */}
              <div className="space-y-4">
                <h4 className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Basic Information</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Project Name *</Label>
                    <Input id="name" name="name" value={formData.name} onChange={handleInputChange} required placeholder="e.g. Website Redesign" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="client">Client Name *</Label>
                    <Input id="client" name="client" value={formData.client} onChange={handleInputChange} required placeholder="e.g. ABC Corp" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="fiverrOrderId">Fiverr Order ID</Label>
                    <div className="relative">
                      <FileText className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
                      <Input id="fiverrOrderId" name="fiverrOrderId" value={formData.fiverrOrderId || ""} onChange={handleInputChange} className="pl-9 font-mono" placeholder="FO-XXXXX" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="budget">Budget (৳) *</Label>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
                      <Input id="budget" name="budget" type="number" value={formData.budget} onChange={handleInputChange} className="pl-9" required />
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea id="description" name="description" value={formData.description} onChange={handleInputChange} placeholder="Briefly describe the project..." className="h-24 resize-none" />
                </div>
              </div>

              {/* Status & Priority */}
              <div className="space-y-4">
                <h4 className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Status & Priority</h4>
                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label>Priority *</Label>
                    <Select value={formData.priority} onValueChange={(v) => handleSelectChange("priority", v)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select priority" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">Low</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="high">High</SelectItem>
                        <SelectItem value="urgent">Urgent</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Status</Label>
                    <Select value={formData.status} onValueChange={(v) => handleSelectChange("status", v)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="draft">Draft</SelectItem>
                        <SelectItem value="active">Active</SelectItem>
                        <SelectItem value="on_hold">On Hold</SelectItem>
                        <SelectItem value="completed">Completed</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Phase</Label>
                    <Select value={formData.phase} onValueChange={(v) => handleSelectChange("phase", v)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select phase" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="planning">Planning</SelectItem>
                        <SelectItem value="design">Design</SelectItem>
                        <SelectItem value="frontend">Frontend</SelectItem>
                        <SelectItem value="backend">Backend</SelectItem>
                        <SelectItem value="testing">Testing</SelectItem>
                        <SelectItem value="deployment">Deployment</SelectItem>
                        <SelectItem value="maintenance">Maintenance</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              {/* Timeline */}
              <div className="space-y-4">
                <h4 className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Timeline</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="startDate">Start Date *</Label>
                    <Input id="startDate" name="startDate" type="date" value={formData.startDate} onChange={handleInputChange} required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="endDate">End Date *</Label>
                    <Input id="endDate" name="endDate" type="date" value={formData.endDate} onChange={handleInputChange} required />
                  </div>
                </div>
              </div>
            </div>
          </ScrollArea>

          <DialogFooter className="p-6 bg-slate-50/50 border-t">
            <Button type="button" variant="outline" onClick={onClose} disabled={loading}>Cancel</Button>
            <Button type="submit" disabled={loading} className="min-w-[120px]">
              {loading ? <Loader2 className="size-4 animate-spin" /> : project ? "Update Project" : "Create Project"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
