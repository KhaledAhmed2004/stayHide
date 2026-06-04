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
import { DeploymentPlatform } from "@/types";
import { Loader2, Globe, Terminal } from "lucide-react";
import { toast } from "sonner";

interface ProjectDeploymentModalProps {
  type: "frontend" | "backend";
  data?: DeploymentPlatform | null;
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (type: "frontend" | "backend", data: DeploymentPlatform) => Promise<void>;
}

export function ProjectDeploymentModal({
  type,
  data,
  isOpen,
  onClose,
  onSubmit,
}: ProjectDeploymentModalProps) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<DeploymentPlatform>({
    status: "offline",
    url: "",
    lastDeployed: "Never",
  });

  useEffect(() => {
    if (data) {
      setFormData({ ...data });
    } else {
      setFormData({
        status: "offline",
        url: "",
        lastDeployed: "Never",
      });
    }
  }, [data, isOpen]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev: DeploymentPlatform) => ({ ...prev, [name]: value }));
  };

  const handleStatusChange = (value: string | null) => {
    if (value) {
      setFormData((prev: DeploymentPlatform) => ({ ...prev, status: value as "live" | "offline" | "pending" }));
    }
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await onSubmit(type, formData);
      toast.success(`${type === "frontend" ? "Frontend" : "Backend"} deployment updated`);
      onClose();
    } catch (error) {
      toast.error("Failed to update deployment info");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[400px]">
        <form onSubmit={handleFormSubmit}>
          <DialogHeader>
            <div className="flex items-center gap-2 mb-1">
              {type === "frontend" ? (
                <Globe className="size-4 text-blue-500" />
              ) : (
                <Terminal className="size-4 text-purple-500" />
              )}
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                {type} Deployment
              </span>
            </div>
            <DialogTitle>Update Deployment Settings</DialogTitle>
          </DialogHeader>

          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="status">Status *</Label>
              <Select value={formData.status} onValueChange={handleStatusChange}>
                <SelectTrigger>
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="live">Live</SelectItem>
                  <SelectItem value="offline">Offline</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="url">Production URL *</Label>
              <Input 
                id="url" 
                name="url" 
                value={formData.url} 
                onChange={handleInputChange} 
                required 
                placeholder="e.g. mysite.vercel.app" 
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="lastDeployed">Last Deployed (Display Text)</Label>
              <Input 
                id="lastDeployed" 
                name="lastDeployed" 
                value={formData.lastDeployed} 
                onChange={handleInputChange} 
                placeholder="e.g. 2 hours ago or April 10"
              />
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose} disabled={loading}>
              Cancel
            </Button>
            <Button type="submit" disabled={loading} className="bg-blue-600 hover:bg-blue-700">
              {loading ? <Loader2 className="size-4 animate-spin" /> : "Update Deployment"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
