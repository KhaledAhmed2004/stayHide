"use client";

import { useEffect, useState } from "react";
import { Activity, Loader2, X } from "lucide-react";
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
  FOOD_TRIGGERS,
  SYMPTOM_CATEGORIES,
  SYMPTOM_NAME_MAX_LENGTH,
  SYMPTOM_STATUSES,
  SYMPTOM_TRACKING_TYPES,
} from "@/constants";
import { createSymptom, updateSymptom } from "@/lib/mock/symptoms";
import { cn } from "@/lib/utils";
import type {
  FoodTrigger,
  Symptom,
  SymptomCategory,
  SymptomStatus,
  SymptomTrackingType,
} from "@/types";

interface SymptomFormModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  symptom?: Symptom;
}

interface FormState {
  name: string;
  aliases: string[];
  category: SymptomCategory;
  description: string;
  trackingType: SymptomTrackingType;
  commonTriggers: FoodTrigger[];
  relatedConditions: string[];
  prevalence: number;
  status: SymptomStatus;
}

const BLANK_FORM: FormState = {
  name: "",
  aliases: [],
  category: "other",
  description: "",
  trackingType: "severity",
  commonTriggers: [],
  relatedConditions: [],
  prevalence: 30,
  status: "draft",
};

function fromSymptom(s: Symptom): FormState {
  return {
    name: s.name,
    aliases: [...s.aliases],
    category: s.category,
    description: s.description,
    trackingType: s.trackingType,
    commonTriggers: [...s.commonTriggers],
    relatedConditions: [...s.relatedConditions],
    prevalence: s.prevalence,
    status: s.status,
  };
}

export function SymptomFormModal({
  open,
  onOpenChange,
  symptom,
}: SymptomFormModalProps) {
  const isEdit = !!symptom;
  const [form, setForm] = useState<FormState>(BLANK_FORM);
  const [aliasDraft, setAliasDraft] = useState("");
  const [conditionDraft, setConditionDraft] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (open) {
      setForm(symptom ? fromSymptom(symptom) : BLANK_FORM);
      setAliasDraft("");
      setConditionDraft("");
    }
  }, [open, symptom]);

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
  const removeAlias = (a: string) =>
    set("aliases", form.aliases.filter((x) => x !== a));

  const addCondition = () => {
    const v = conditionDraft.trim();
    if (!v) return;
    if (form.relatedConditions.includes(v)) {
      setConditionDraft("");
      return;
    }
    set("relatedConditions", [...form.relatedConditions, v]);
    setConditionDraft("");
  };
  const removeCondition = (c: string) =>
    set(
      "relatedConditions",
      form.relatedConditions.filter((x) => x !== c)
    );

  const toggleTrigger = (t: FoodTrigger) => {
    set(
      "commonTriggers",
      form.commonTriggers.includes(t)
        ? form.commonTriggers.filter((x) => x !== t)
        : [...form.commonTriggers, t]
    );
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.name.trim()) {
      toast.error("Symptom name is required");
      return;
    }

    setSubmitting(true);
    try {
      if (isEdit && symptom) {
        updateSymptom(symptom.id, form);
        toast.success("Symptom updated");
      } else {
        createSymptom(form);
        toast.success("Symptom added to catalog");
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
            <Activity className="size-4" />
            {isEdit ? "View symptom" : "Add symptom"}
          </DialogTitle>
          <DialogDescription>
            {isEdit
              ? "View this symptom's details."
              : "Add a symptom for members to log in their daily tracker."}
          </DialogDescription>
        </DialogHeader>

        <form
          onSubmit={handleSubmit}
          className="flex flex-1 flex-col overflow-hidden"
        >
          <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
            {/* Identity */}
            <FormSection title="Identity">
              <FormField id="name" label="Symptom name">
                <Input
                  id="name"
                  value={form.name}
                  onChange={(e) => set("name", e.target.value)}
                  placeholder="e.g. Hot flashes, Brain fog, Joint pain"
                  required
                  maxLength={SYMPTOM_NAME_MAX_LENGTH}
                />
              </FormField>



              <div className="grid gap-4 sm:grid-cols-2">
                <FormField id="category" label="Category">
                  <Select
                    value={form.category}
                    onValueChange={(v) => {
                      if (v) set("category", v as SymptomCategory);
                    }}
                  >
                    <SelectTrigger id="category" className="h-9">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {SYMPTOM_CATEGORIES.map((c) => (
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
                      if (v) set("status", v as SymptomStatus);
                    }}
                  >
                    <SelectTrigger id="status" className="h-9">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {SYMPTOM_STATUSES.map((s) => (
                        <SelectItem key={s.value} value={s.value}>
                          {s.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </FormField>
              </div>

              <FormField
                id="description"
                label="Description"
                hint="Educational summary shown to users when logging this symptom"
              >
                <Textarea
                  id="description"
                  value={form.description}
                  onChange={(e) => set("description", e.target.value)}
                  placeholder="Brief, supportive explanation of this symptom..."
                  rows={3}
                  maxLength={500}
                  className="resize-none"
                />
                <p className="mt-1 text-[11px] text-muted-foreground">
                  {form.description.length}/500 characters
                </p>
              </FormField>
            </FormSection>




          </div>

          <DialogFooter className="border-t bg-muted/30 px-6 py-3">
            <Button
              type="button"
              variant="default"
              onClick={() => onOpenChange(false)}
            >
              Close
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
