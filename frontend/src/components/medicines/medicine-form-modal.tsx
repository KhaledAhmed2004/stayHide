"use client";

import { useEffect, useState } from "react";
import { Loader2, Pill, X } from "lucide-react";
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
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  MEDICINE_CATEGORIES,
  MEDICINE_FORMS,
  MEDICINE_STATUSES,
  MEDICINE_NAME_MAX_LENGTH,
} from "@/constants";
import { createMedicine, updateMedicine } from "@/lib/mock/medicines";
import type {
  Medicine,
  MedicineCategory,
  MedicineForm,
  MedicineStatus,
} from "@/types";

interface MedicineFormModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  medicine?: Medicine;
}

interface FormState {
  brandName: string;
  genericName: string;
  category: MedicineCategory;
  form: MedicineForm;
  strengths: string[];
  prescriptionRequired: boolean;
  manufacturer: string;
  indications: string[];
  sideEffects: string[];
  description: string;
  status: MedicineStatus;
}

const BLANK_FORM: FormState = {
  brandName: "",
  genericName: "",
  category: "supplement",
  form: "tablet",
  strengths: [],
  prescriptionRequired: false,
  manufacturer: "",
  indications: [],
  sideEffects: [],
  description: "",
  status: "draft",
};

function fromMedicine(m: Medicine): FormState {
  return {
    brandName: m.brandName,
    genericName: m.genericName,
    category: m.category,
    form: m.form,
    strengths: [...m.strengths],
    prescriptionRequired: m.prescriptionRequired,
    manufacturer: m.manufacturer ?? "",
    indications: [...m.indications],
    sideEffects: [...m.sideEffects],
    description: m.description,
    status: m.status,
  };
}

export function MedicineFormModal({
  open,
  onOpenChange,
  medicine,
}: MedicineFormModalProps) {
  const isEdit = !!medicine;
  const [form, setForm] = useState<FormState>(BLANK_FORM);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (open) {
      setForm(medicine ? fromMedicine(medicine) : BLANK_FORM);
    }
  }, [open, medicine]);

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.brandName.trim() || !form.genericName.trim()) {
      toast.error("Brand and generic names are required");
      return;
    }
    if (form.strengths.length === 0) {
      toast.error("Add at least one strength/dose");
      return;
    }

    setSubmitting(true);
    try {
      if (isEdit && medicine) {
        updateMedicine(medicine.id, {
          brandName: form.brandName,
          genericName: form.genericName,
          category: form.category,
          form: form.form,
          strengths: form.strengths,
          prescriptionRequired: form.prescriptionRequired,
          manufacturer: form.manufacturer || null,
          indications: form.indications,
          sideEffects: form.sideEffects,
          description: form.description,
          status: form.status,
        });
        toast.success("Medicine updated");
      } else {
        createMedicine({
          brandName: form.brandName,
          genericName: form.genericName,
          category: form.category,
          form: form.form,
          strengths: form.strengths,
          prescriptionRequired: form.prescriptionRequired,
          manufacturer: form.manufacturer || null,
          indications: form.indications,
          sideEffects: form.sideEffects,
          description: form.description,
          status: form.status,
        });
        toast.success("Medicine added to catalog");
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
            <Pill className="size-4" />
            {isEdit ? "Edit medicine" : "Add medicine"}
          </DialogTitle>
          <DialogDescription>
            {isEdit
              ? "Update this medicine in the catalog."
              : "Add a new medicine for users to log in their tracker."}
          </DialogDescription>
        </DialogHeader>

        <form
          onSubmit={handleSubmit}
          className="flex flex-1 flex-col overflow-hidden"
        >
          <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
            {/* Identity */}
            <FormSection title="Identity">
              <div className="grid gap-4 sm:grid-cols-2">
                <FormField id="brandName" label="Brand name">
                  <Input
                    id="brandName"
                    value={form.brandName}
                    onChange={(e) => set("brandName", e.target.value)}
                    placeholder="e.g. Estradot"
                    required
                    maxLength={MEDICINE_NAME_MAX_LENGTH}
                  />
                </FormField>
                <FormField id="genericName" label="Generic name">
                  <Input
                    id="genericName"
                    value={form.genericName}
                    onChange={(e) => set("genericName", e.target.value)}
                    placeholder="e.g. Estradiol"
                    required
                    maxLength={MEDICINE_NAME_MAX_LENGTH}
                  />
                </FormField>
                <FormField id="manufacturer" label="Manufacturer (optional)">
                  <Input
                    id="manufacturer"
                    value={form.manufacturer}
                    onChange={(e) => set("manufacturer", e.target.value)}
                    placeholder="e.g. Sandoz"
                    maxLength={80}
                  />
                </FormField>
                <FormField id="status" label="Status">
                  <Select
                    value={form.status}
                    onValueChange={(v) => {
                      if (v) set("status", v as MedicineStatus);
                    }}
                  >
                    <SelectTrigger id="status" className="h-9">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {MEDICINE_STATUSES.map((s) => (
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

            {/* Classification */}
            <FormSection title="Classification">
              <div className="grid gap-4 sm:grid-cols-2">
                <FormField id="category" label="Category">
                  <Select
                    value={form.category}
                    onValueChange={(v) => {
                      if (v) set("category", v as MedicineCategory);
                    }}
                  >
                    <SelectTrigger id="category" className="h-9">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {MEDICINE_CATEGORIES.map((c) => (
                        <SelectItem key={c.value} value={c.value}>
                          {c.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </FormField>
                <FormField id="form" label="Form">
                  <Select
                    value={form.form}
                    onValueChange={(v) => {
                      if (v) set("form", v as MedicineForm);
                    }}
                  >
                    <SelectTrigger id="form" className="h-9">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {MEDICINE_FORMS.map((f) => (
                        <SelectItem key={f.value} value={f.value}>
                          {f.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </FormField>
              </div>

              <div className="flex items-center justify-between rounded-md border bg-muted/30 px-3 py-2">
                <div>
                  <p className="text-sm font-medium">Prescription required</p>
                  <p className="text-xs text-muted-foreground">
                    Mark Rx-only meds. Users see a prescription badge in the app.
                  </p>
                </div>
                <Switch
                  checked={form.prescriptionRequired}
                  onCheckedChange={(v) => set("prescriptionRequired", v)}
                />
              </div>

              <ChipInput
                id="strengths"
                label="Strengths / doses"
                hint="e.g. 25mcg, 50mcg, 100mcg — press Enter or comma to add"
                placeholder="Add a strength..."
                values={form.strengths}
                onChange={(v) => set("strengths", v)}
              />
            </FormSection>

            <Separator />

            {/* Clinical info */}
            <FormSection title="Clinical info">
              <ChipInput
                id="indications"
                label="Indications / uses"
                hint="What symptoms or conditions this treats"
                placeholder="e.g. Hot flashes, Night sweats..."
                values={form.indications}
                onChange={(v) => set("indications", v)}
              />
              <ChipInput
                id="sideEffects"
                label="Common side effects"
                hint="Most frequently reported adverse effects"
                placeholder="e.g. Headache, Nausea..."
                values={form.sideEffects}
                onChange={(v) => set("sideEffects", v)}
              />
              <FormField
                id="description"
                label="Description"
                hint="Plain-language summary shown to users in the app"
              >
                <Textarea
                  id="description"
                  value={form.description}
                  onChange={(e) => set("description", e.target.value)}
                  placeholder="Describe how this medicine works, dosing instructions, and important warnings..."
                  rows={4}
                  maxLength={1000}
                  className="resize-none"
                />
                <p className="mt-1 text-[11px] text-muted-foreground">
                  {form.description.length}/1000 characters
                </p>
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
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-3">
      <h3 className="text-sm font-bold tracking-tight">{title}</h3>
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

function ChipInput({
  id,
  label,
  hint,
  placeholder,
  values,
  onChange,
}: {
  id: string;
  label: string;
  hint?: string;
  placeholder: string;
  values: string[];
  onChange: (next: string[]) => void;
}) {
  const [draft, setDraft] = useState("");

  const add = () => {
    const v = draft.trim();
    if (!v) return;
    if (values.includes(v)) {
      setDraft("");
      return;
    }
    onChange([...values, v]);
    setDraft("");
  };

  const remove = (v: string) => {
    onChange(values.filter((x) => x !== v));
  };

  return (
    <FormField id={id} label={label} hint={hint}>
      <Input
        id={id}
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === ",") {
            e.preventDefault();
            add();
          } else if (
            e.key === "Backspace" &&
            draft === "" &&
            values.length > 0
          ) {
            remove(values[values.length - 1]);
          }
        }}
        onBlur={add}
        placeholder={placeholder}
      />
      {values.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-1.5">
          {values.map((v) => (
            <Badge
              key={v}
              variant="outline"
              className="gap-1 pl-2 pr-1 text-[11px] font-medium"
            >
              {v}
              <button
                type="button"
                onClick={() => remove(v)}
                className="rounded-sm p-0.5 hover:bg-muted"
                aria-label={`Remove ${v}`}
              >
                <X className="size-2.5" />
              </button>
            </Badge>
          ))}
        </div>
      )}
    </FormField>
  );
}
