"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Plus, Trash2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { updatePlan } from "@/lib/mock/billing";
import type { BillingPlan } from "@/types";

interface PlanFormModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  plan: BillingPlan | null;
}

export function PlanFormModal({ open, onOpenChange, plan }: PlanFormModalProps) {
  const [form, setForm] = useState<{
    name: string;
    tagline: string;
    priceMonthly: number;
    priceYearly: number;
    seatLimit: number | null;
    storageGB: number | null;
    features: string[];
    highlighted: boolean;
  }>({
    name: "",
    tagline: "",
    priceMonthly: 0,
    priceYearly: 0,
    seatLimit: null,
    storageGB: null,
    features: [],
    highlighted: false,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (open && plan) {
      setForm({
        name: plan.name,
        tagline: plan.tagline,
        priceMonthly: plan.priceMonthly,
        priceYearly: plan.priceYearly,
        seatLimit: plan.seatLimit,
        storageGB: plan.storageGB,
        features: [...plan.features],
        highlighted: plan.highlighted ?? false,
      });
    }
  }, [open, plan]);

  if (!plan) return null;

  const updateFeature = (idx: number, value: string) => {
    setForm((f) => ({
      ...f,
      features: f.features.map((feat, i) => (i === idx ? value : feat)),
    }));
  };

  const removeFeature = (idx: number) => {
    setForm((f) => ({
      ...f,
      features: f.features.filter((_, i) => i !== idx),
    }));
  };

  const addFeature = () => {
    setForm((f) => ({ ...f, features: [...f.features, ""] }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.name.trim()) {
      toast.error("Plan name is required");
      return;
    }
    if (form.priceMonthly < 0 || form.priceYearly < 0) {
      toast.error("Prices cannot be negative");
      return;
    }
    setIsSubmitting(true);
    try {
      updatePlan({
        tier: plan.tier,
        name: form.name.trim(),
        tagline: form.tagline.trim(),
        priceMonthly: form.priceMonthly,
        priceYearly: form.priceYearly,
        seatLimit: form.seatLimit,
        storageGB: form.storageGB,
        features: form.features.filter((f) => f.trim()),
        highlighted: form.highlighted,
      });
      toast.success(`${form.name} plan updated`);
      onOpenChange(false);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to update");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[560px] max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit {plan.name} plan</DialogTitle>
          <DialogDescription>
            Changes apply to new subscriptions. Existing customers stay on
            their current pricing (grandfathered).
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="grid gap-4 py-2">
          <div className="grid gap-2">
            <Label htmlFor="plan-name">
              Plan name <span className="text-destructive">*</span>
            </Label>
            <Input
              id="plan-name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
              className="h-10"
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="plan-tagline">Tagline</Label>
            <Textarea
              id="plan-tagline"
              value={form.tagline}
              onChange={(e) => setForm({ ...form, tagline: e.target.value })}
              rows={2}
              placeholder="Short description shown on the pricing page"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="grid gap-2">
              <Label htmlFor="plan-monthly">Monthly price ($)</Label>
              <Input
                id="plan-monthly"
                type="number"
                min={0}
                step={1}
                value={form.priceMonthly}
                onChange={(e) =>
                  setForm({
                    ...form,
                    priceMonthly: Number(e.target.value) || 0,
                  })
                }
                className="h-10 tabular-nums"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="plan-yearly">Yearly price ($)</Label>
              <Input
                id="plan-yearly"
                type="number"
                min={0}
                step={1}
                value={form.priceYearly}
                onChange={(e) =>
                  setForm({
                    ...form,
                    priceYearly: Number(e.target.value) || 0,
                  })
                }
                className="h-10 tabular-nums"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="grid gap-2">
              <Label htmlFor="plan-seats">Seat limit</Label>
              <Input
                id="plan-seats"
                type="number"
                min={0}
                value={form.seatLimit ?? ""}
                onChange={(e) =>
                  setForm({
                    ...form,
                    seatLimit:
                      e.target.value === "" ? null : Number(e.target.value),
                  })
                }
                placeholder="Leave empty = unlimited"
                className="h-10 tabular-nums"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="plan-storage">Storage (GB)</Label>
              <Input
                id="plan-storage"
                type="number"
                min={0}
                value={form.storageGB ?? ""}
                onChange={(e) =>
                  setForm({
                    ...form,
                    storageGB:
                      e.target.value === "" ? null : Number(e.target.value),
                  })
                }
                placeholder="Leave empty = unlimited"
                className="h-10 tabular-nums"
              />
            </div>
          </div>

          <div className="grid gap-2">
            <div className="flex items-center justify-between">
              <Label>Features</Label>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={addFeature}
                className="h-7"
              >
                <Plus className="mr-1 size-3" />
                Add feature
              </Button>
            </div>
            <div className="space-y-2">
              {form.features.map((feature, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <Input
                    value={feature}
                    onChange={(e) => updateFeature(idx, e.target.value)}
                    placeholder="e.g., Unlimited projects"
                    className="h-9"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => removeFeature(idx)}
                    className="size-9 shrink-0 text-destructive hover:text-destructive"
                    aria-label="Remove feature"
                  >
                    <Trash2 className="size-3.5" />
                  </Button>
                </div>
              ))}
              {form.features.length === 0 && (
                <p className="text-xs text-muted-foreground">
                  No features yet. Click &quot;Add feature&quot; to get started.
                </p>
              )}
            </div>
          </div>

          <label className="flex items-center gap-2 text-sm cursor-pointer">
            <Checkbox
              checked={form.highlighted}
              onCheckedChange={(v) =>
                setForm({ ...form, highlighted: v === true })
              }
            />
            <span>Mark as &ldquo;Most Popular&rdquo; on pricing page</span>
          </label>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={isSubmitting}
              className="h-10"
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting} className="h-10">
              {isSubmitting ? "Saving..." : "Save changes"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
