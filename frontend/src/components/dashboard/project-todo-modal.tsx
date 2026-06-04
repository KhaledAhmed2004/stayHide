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
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { ProjectTodo, ProjectTodoCategory } from "@/types";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";

interface ProjectTodoModalProps {
  todo?: ProjectTodo | null;
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: Partial<ProjectTodo>) => Promise<void>;
}

export function ProjectTodoModal({
  todo,
  isOpen,
  onClose,
  onSubmit,
}: ProjectTodoModalProps) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<Partial<ProjectTodo>>({
    title: "",
    category: "UI",
    dueDate: "",
  });

  useEffect(() => {
    if (todo) {
      setFormData({ ...todo });
    } else {
      setFormData({
        title: "",
        category: "UI",
        dueDate: "",
      });
    }
  }, [todo, isOpen]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (value: string | null) => {
    if (value) {
      setFormData(prev => ({ ...prev, category: value as ProjectTodoCategory }));
    }
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title?.trim()) {
      toast.error("Please enter a task title");
      return;
    }
    
    setLoading(true);
    try {
      await onSubmit(formData);
      toast.success(todo ? "Task updated" : "Task added");
      onClose();
    } catch (error) {
      toast.error("Failed to save task");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[400px]">
        <form onSubmit={handleFormSubmit}>
          <DialogHeader>
            <DialogTitle>{todo ? "Edit Task" : "Add Project Task"}</DialogTitle>
          </DialogHeader>

          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="title">Task Title *</Label>
              <Input 
                id="title" 
                name="title" 
                value={formData.title} 
                onChange={handleInputChange} 
                required 
                placeholder="e.g. Implement header design" 
                autoFocus
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="category">Category *</Label>
              <Select value={formData.category} onValueChange={handleSelectChange}>
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="UI">UI</SelectItem>
                  <SelectItem value="Frontend">Frontend</SelectItem>
                  <SelectItem value="Backend">Backend</SelectItem>
                  <SelectItem value="Deployment">Deployment</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="dueDate">Due Date (Optional)</Label>
              <Input 
                id="dueDate" 
                name="dueDate" 
                value={formData.dueDate || ""} 
                onChange={handleInputChange} 
                placeholder="e.g. Today, Tomorrow, or April 15"
              />
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose} disabled={loading}>
              Cancel
            </Button>
            <Button type="submit" disabled={loading} className="bg-blue-600 hover:bg-blue-700">
              {loading ? <Loader2 className="size-4 animate-spin" /> : todo ? "Update Task" : "Add Task"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
