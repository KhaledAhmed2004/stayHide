"use client";

import { useEffect, useState } from "react";
import { Loader2, Salad, X } from "lucide-react";
import { toast } from "sonner";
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
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  FOOD_CATEGORIES,
  FOOD_IMPACTS,
  FOOD_NAME_MAX_LENGTH,
  FOOD_STATUSES,
  FOOD_TRIGGERS,
} from "@/constants";
import { createFood, updateFood } from "@/lib/mock/foods";
import { cn } from "@/lib/utils";
import type {
  Food,
  FoodCategory,
  FoodImpact,
  FoodStatus,
  FoodTrigger,
} from "@/types";

interface FoodFormModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  food?: Food;
}

interface FormState {
  name: string;
  aliases: string[];
  category: FoodCategory;
  triggers: FoodTrigger[];
  impact: FoodImpact;
  description: string;
  servingNote: string;
  status: FoodStatus;
}

const BLANK_FORM: FormState = {
  name: "",
  aliases: [],
  category: "other",
  triggers: [],
  impact: "neutral",
  description: "",
  servingNote: "",
  status: "draft",
};

function fromFood(f: Food): FormState {
  return {
    name: f.name,
    aliases: [...f.aliases],
    category: f.category,
    triggers: [...f.triggers],
    impact: f.impact,
    description: f.description,
    servingNote: f.servingNote ?? "",
    status: f.status,
  };
}

export function FoodFormModal({
  open,
  onOpenChange,
  food,
}: FoodFormModalProps) {
  const isEdit = !!food;
  const [form, setForm] = useState<FormState>(BLANK_FORM);
  const [aliasDraft, setAliasDraft] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (open) {
      setForm(food ? fromFood(food) : BLANK_FORM);
      setAliasDraft("");
    }
  }, [open, food]);

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const addAlias = () => {
    const v = aliasDraft.trim();
    if (!v) return;
    if (form.aliases.includes(v)) {
      setAliasDraft("");
      return;
    }
    set("aliases", [...form.aliases, v]);
    setAliasDraft("");
  };

  const removeAlias = (a: string) => {
    set("aliases", form.aliases.filter((x) => x !== a));
  };

  const toggleTrigger = (t: FoodTrigger) => {
    set(
      "triggers",
      form.triggers.includes(t)
        ? form.triggers.filter((x) => x !== t)
        : [...form.triggers, t]
    );
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.name.trim()) {
      toast.error("Food name is required");
      return;
    }

    setSubmitting(true);
    try {
      if (isEdit && food) {
        updateFood(food.id, {
          name: form.name,
          aliases: form.aliases,
          category: form.category,
          triggers: form.triggers,
          impact: form.impact,
          description: form.description,
          servingNote: form.servingNote || null,
          status: form.status,
        });
        toast.success("Food updated");
      } else {
        createFood({
          name: form.name,
          aliases: form.aliases,
          category: form.category,
          triggers: form.triggers,
          impact: form.impact,
          description: form.description,
          servingNote: form.servingNote || null,
          status: form.status,
        });
        toast.success("Food added to catalog");
      }
      onOpenChange(false);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to save");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] flex flex-col p-0">
        <DialogHeader className="border-b px-6 py-4">
          <DialogTitle className="inline-flex items-center gap-2">
            <Salad className="size-4" />
            {isEdit ? "Edit food" : "Add food"}
          </DialogTitle>
          <DialogDescription>
            {isEdit
              ? "Update this food in the catalog."
              : "Add a food or drink for members to log in their diet tracker."}
          </DialogDescription>
        </DialogHeader>

        <form
          onSubmit={handleSubmit}
          className="flex flex-1 flex-col overflow-hidden"
        >
          <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
            {/* Identity */}
            <FormSection title="Identity">
              <FormField id="name" label="Food name">
                <Input
                  id="name"
                  value={form.name}
                  onChange={(e) => set("name", e.target.value)}
                  placeholder="e.g. Coffee, Tofu, Red wine"
                  required
                  maxLength={FOOD_NAME_MAX_LENGTH}
                />
              </FormField>

              <FormField
                id="aliases"
                label="Search aliases"
                hint="Alternative names users might search by — Enter or comma to add"
              >
                <Input
                  id="aliases"
                  value={aliasDraft}
                  onChange={(e) => setAliasDraft(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === ",") {
                      e.preventDefault();
                      addAlias();
                    } else if (
                      e.key === "Backspace" &&
                      aliasDraft === "" &&
                      form.aliases.length > 0
                    ) {
                      removeAlias(form.aliases[form.aliases.length - 1]);
                    }
                  }}
                  onBlur={addAlias}
                  placeholder="e.g. espresso, latte, cappuccino"
                />
                {form.aliases.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {form.aliases.map((a) => (
                      <Badge
                        key={a}
                        variant="outline"
                        className="gap-1 pl-2 pr-1 text-[11px] font-medium"
                      >
                        {a}
                        <button
                          type="button"
                          onClick={() => removeAlias(a)}
                          className="rounded-sm p-0.5 hover:bg-muted"
                          aria-label={`Remove ${a}`}
                        >
                          <X className="size-2.5" />
                        </button>
                      </Badge>
                    ))}
                  </div>
                )}
              </FormField>

              <div className="grid gap-4 sm:grid-cols-2">
                <FormField id="category" label="Category">
                  <Select
                    value={form.category}
                    onValueChange={(v) => {
                      if (v) set("category", v as FoodCategory);
                    }}
                  >
                    <SelectTrigger id="category" className="h-9">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {FOOD_CATEGORIES.map((c) => (
                        <SelectItem key={c.value} value={c.value}>
                          {c.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </FormField>
                <FormField id="status" label="Status">
                  <Select
                    value={form.status}
                    onValueChange={(v) => {
                      if (v) set("status", v as FoodStatus);
                    }}
                  >
                    <SelectTrigger id="status" className="h-9">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {FOOD_STATUSES.map((s) => (
                        <SelectItem key={s.value} value={s.value}>
                          {s.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </FormField>
              </div>
            </FormSection>

            <Separator />

            {/* Menopause impact */}
            <FormSection
              title="Menopause impact"
              description="How this food typically affects menopause symptoms."
            >
              <div className="grid grid-cols-3 gap-2">
                {FOOD_IMPACTS.map((impact) => {
                  const isActive = form.impact === impact.value;
                  return (
                    <button
                      key={impact.value}
                      type="button"
                      onClick={() => set("impact", impact.value)}
                      className={cn(
                        "rounded-lg border-2 p-3 text-left transition-all",
                        isActive
                          ? impact.value === "trigger"
                            ? "border-rose-500 bg-rose-50 dark:bg-rose-950/30"
                            : impact.value === "supportive"
                            ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/30"
                            : "border-foreground bg-muted/40"
                          : "border-border hover:border-foreground/30"
                      )}
                    >
                      <p
                        className={cn(
                          "text-sm font-bold",
                          isActive
                            ? impact.value === "trigger"
                              ? "text-rose-700 dark:text-rose-400"
                              : impact.value === "supportive"
                              ? "text-emerald-700 dark:text-emerald-400"
                              : "text-foreground"
                            : "text-muted-foreground"
                        )}
                      >
                        {impact.label}
                      </p>
                      <p className="mt-0.5 text-[11px] text-muted-foreground leading-snug">
                        {impact.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </FormSection>

            <Separator />

            {/* Triggers */}
            <FormSection
              title="Trigger compounds"
              description="What this food contains that may affect symptoms. Used by the AI correlation engine."
            >
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {FOOD_TRIGGERS.map((trigger) => {
                  const isOn = form.triggers.includes(trigger.value);
                  return (
                    <label
                      key={trigger.value}
                      className={cn(
                        "flex cursor-pointer items-start gap-2.5 rounded-md border bg-muted/30 px-3 py-2 transition-colors",
                        isOn && "border-primary bg-primary/5"
                      )}
                    >
                      <Checkbox
                        checked={isOn}
                        onCheckedChange={() => toggleTrigger(trigger.value)}
                        className="mt-0.5"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium">{trigger.label}</p>
                        <p className="text-[11px] text-muted-foreground leading-snug">
                          {trigger.description}
                        </p>
                      </div>
                    </label>
                  );
                })}
              </div>
            </FormSection>

            <Separator />

            {/* Description + serving */}
            <FormSection title="Details">
              <FormField
                id="description"
                label="Description"
                hint="Why this food matters for menopause symptoms — shown to users in the app"
              >
                <Textarea
                  id="description"
                  value={form.description}
                  onChange={(e) => set("description", e.target.value)}
                  placeholder="Brief explanation of how this food affects menopause symptoms..."
                  rows={3}
                  maxLength={500}
                  className="resize-none"
                />
                <p className="mt-1 text-[11px] text-muted-foreground">
                  {form.description.length}/500 characters
                </p>
              </FormField>
              <FormField
                id="servingNote"
                label="Typical serving (optional)"
                hint="Helps users log accurate portions"
              >
                <Input
                  id="servingNote"
                  value={form.servingNote}
                  onChange={(e) => set("servingNote", e.target.value)}
                  placeholder='e.g. "1 cup (240ml)" or "1 oz (28g)"'
                  maxLength={60}
                />
              </FormField>
            </FormSection>
          </div>

          <DialogFooter className="border-t bg-muted/30 px-6 py-3">
            <Button
              type="button"
              variant="ghost"
              onClick={() => onOpenChange(false)}
              disabled={submitting}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={submitting}>
              {submitting && <Loader2 className="mr-2 size-3.5 animate-spin" />}
              {submitting
                ? "Saving..."
                : isEdit
                ? "Save changes"
                : "Add to catalog"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function FormSection({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-3">
      <div>
        <h3 className="text-sm font-bold tracking-tight">{title}</h3>
        {description && (
          <p className="mt-0.5 text-xs text-muted-foreground">{description}</p>
        )}
      </div>
      <div className="space-y-3">{children}</div>
    </div>
  );
}

function FormField({
  id,
  label,
  hint,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <Label htmlFor={id} className="text-xs font-semibold">
        {label}
      </Label>
      <div className="mt-1.5">{children}</div>
      {hint && <p className="mt-1 text-[11px] text-muted-foreground">{hint}</p>}
    </div>
  );
}
