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
            {isEdit ? "Edit symptom" : "Add symptom"}
          </DialogTitle>
          <DialogDescription>
            {isEdit
              ? "Update this symptom in the tracker catalog."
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

              <FormField
                id="aliases"
                label="Search aliases"
                hint="Alternative terms users might search by — Enter or comma to add"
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
                  placeholder="e.g. hot flush, vasomotor symptoms"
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

            <Separator />

            {/* Tracking */}
            <FormSection
              title="Tracking"
              description="How users will record this symptom in the app."
            >
              <FormField id="trackingType" label="Tracking type">
                <div className="grid gap-2 sm:grid-cols-2">
                  {SYMPTOM_TRACKING_TYPES.map((t) => {
                    const isActive = form.trackingType === t.value;
                    return (
                      <button
                        key={t.value}
                        type="button"
                        onClick={() => set("trackingType", t.value)}
                        className={cn(
                          "rounded-md border-2 px-3 py-2 text-left transition-colors",
                          isActive
                            ? "border-primary bg-primary/5"
                            : "border-border hover:border-foreground/30"
                        )}
                      >
                        <p
                          className={cn(
                            "text-sm font-semibold",
                            isActive ? "text-primary" : "text-foreground"
                          )}
                        >
                          {t.label}
                        </p>
                        <p className="text-[11px] text-muted-foreground leading-snug">
                          {t.description}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </FormField>

              <FormField
                id="prevalence"
                label={`Prevalence: ${form.prevalence}%`}
                hint="Percent of menopausal women who experience this. Influences default ordering in the app."
              >
                <input
                  id="prevalence"
                  type="range"
                  min={0}
                  max={100}
                  step={5}
                  value={form.prevalence}
                  onChange={(e) => set("prevalence", Number(e.target.value))}
                  className="w-full accent-primary"
                />
                <div className="flex justify-between text-[10px] text-muted-foreground">
                  <span>Rare</span>
                  <span>Uncommon</span>
                  <span>Common</span>
                  <span>Very common</span>
                </div>
              </FormField>
            </FormSection>

            <Separator />

            {/* Common triggers */}
            <FormSection
              title="Common food triggers"
              description="What food compounds typically worsen this symptom. Powers the diet-symptom correlation engine."
            >
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {FOOD_TRIGGERS.map((trigger) => {
                  const isOn = form.commonTriggers.includes(trigger.value);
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

            {/* Related conditions */}
            <FormSection
              title="Related symptoms"
              description="Other symptoms that often co-occur with this one. Helps the AI surface holistic insights."
            >
              <FormField
                id="relatedConditions"
                label="Related conditions"
                hint="Enter or comma to add"
              >
                <Input
                  id="relatedConditions"
                  value={conditionDraft}
                  onChange={(e) => setConditionDraft(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === ",") {
                      e.preventDefault();
                      addCondition();
                    } else if (
                      e.key === "Backspace" &&
                      conditionDraft === "" &&
                      form.relatedConditions.length > 0
                    ) {
                      removeCondition(
                        form.relatedConditions[
                          form.relatedConditions.length - 1
                        ]
                      );
                    }
                  }}
                  onBlur={addCondition}
                  placeholder="e.g. Anxiety, Sleep loss"
                />
                {form.relatedConditions.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {form.relatedConditions.map((c) => (
                      <Badge
                        key={c}
                        variant="outline"
                        className="gap-1 pl-2 pr-1 text-[11px] font-medium"
                      >
                        {c}
                        <button
                          type="button"
                          onClick={() => removeCondition(c)}
                          className="rounded-sm p-0.5 hover:bg-muted"
                          aria-label={`Remove ${c}`}
                        >
                          <X className="size-2.5" />
                        </button>
                      </Badge>
                    ))}
                  </div>
                )}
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
