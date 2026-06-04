"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Loader2, X } from "lucide-react";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  HRT_STATUSES,
  MANAGED_USER_STATUSES,
  MENOPAUSE_TYPES,
} from "@/constants";
import { updateUser } from "@/lib/mock/users";
import type {
  HrtStatus,
  ManagedUser,
  ManagedUserStatus,
  MenopauseType,
} from "@/types";

interface UserFormModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  user?: ManagedUser;
}

interface FormState {
  name: string;
  email: string;
  phone: string;
  location: string;
  status: ManagedUserStatus;
  flagged: boolean;
  menopauseType: MenopauseType;
  hrtStatus: HrtStatus;
  cancerSurvivor: boolean;
  conditions: string[];
  emailOptIn: boolean;
  newsletterSubscribed: boolean;
  notes: string;
}

const BLANK_FORM: FormState = {
  name: "",
  email: "",
  phone: "",
  location: "",
  status: "active",
  flagged: false,
  menopauseType: "unknown",
  hrtStatus: "not_on_hrt",
  cancerSurvivor: false,
  conditions: [],
  emailOptIn: true,
  newsletterSubscribed: false,
  notes: "",
};

function fromUser(u: ManagedUser): FormState {
  return {
    name: u.name,
    email: u.email,
    phone: u.phone ?? "",
    location: u.location ?? "",
    status: u.status,
    flagged: u.flagged,
    menopauseType: u.menopauseType,
    hrtStatus: u.hrtStatus,
    cancerSurvivor: u.cancerSurvivor,
    conditions: [...u.conditions],
    emailOptIn: u.emailOptIn,
    newsletterSubscribed: u.newsletterSubscribed,
    notes: u.notes ?? "",
  };
}

export function UserFormModal({
  open,
  onOpenChange,
  user,
}: UserFormModalProps) {
  const [form, setForm] = useState<FormState>(BLANK_FORM);
  const [conditionInput, setConditionInput] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (open) {
      setForm(user ? fromUser(user) : BLANK_FORM);
      setConditionInput("");
    }
  }, [open, user]);

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const addCondition = () => {
    const v = conditionInput.trim();
    if (!v) return;
    if (form.conditions.includes(v)) {
      setConditionInput("");
      return;
    }
    set("conditions", [...form.conditions, v]);
    setConditionInput("");
  };

  const removeCondition = (c: string) => {
    set(
      "conditions",
      form.conditions.filter((x) => x !== c)
    );
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!user) return;
    if (!form.name.trim()) {
      toast.error("Name is required");
      return;
    }
    if (!form.email.trim()) {
      toast.error("Email is required");
      return;
    }

    setSubmitting(true);
    try {
      updateUser(user.id, {
        name: form.name,
        email: form.email,
        phone: form.phone || null,
        location: form.location || null,
        status: form.status,
        flagged: form.flagged,
        menopauseType: form.menopauseType,
        hrtStatus: form.hrtStatus,
        cancerSurvivor: form.cancerSurvivor,
        conditions: form.conditions,
        emailOptIn: form.emailOptIn,
        newsletterSubscribed: form.newsletterSubscribed,
        notes: form.notes.trim() || null,
      });
      toast.success("Member updated");
      onOpenChange(false);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to update");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] flex flex-col p-0">
        <DialogHeader className="border-b px-6 py-4">
          <DialogTitle>Edit member</DialogTitle>
          <DialogDescription>
            Update profile, health information, and account preferences.
          </DialogDescription>
        </DialogHeader>

        <form
          onSubmit={handleSubmit}
          className="flex flex-1 flex-col overflow-hidden"
        >
          <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
            {/* Profile */}
            <FormSection title="Profile">
              <div className="grid gap-4 sm:grid-cols-2">
                <FormField id="name" label="Full name">
                  <Input
                    id="name"
                    value={form.name}
                    onChange={(e) => set("name", e.target.value)}
                    required
                    maxLength={100}
                  />
                </FormField>
                <FormField id="email" label="Email">
                  <Input
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => set("email", e.target.value)}
                    required
                  />
                </FormField>
                <FormField id="phone" label="Phone (optional)">
                  <Input
                    id="phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => set("phone", e.target.value)}
                    placeholder="+1 (555) 000-0000"
                  />
                </FormField>
                <FormField id="location" label="Location">
                  <Input
                    id="location"
                    value={form.location}
                    onChange={(e) => set("location", e.target.value)}
                    placeholder="City, State"
                  />
                </FormField>
              </div>
            </FormSection>

            <Separator />

            {/* Health profile */}
            <FormSection
              title="Health profile"
              description="Used to personalize content and AI coach recommendations."
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <FormField id="menopauseType" label="Menopause type">
                  <Select
                    value={form.menopauseType}
                    onValueChange={(v) => {
                      if (v) set("menopauseType", v as MenopauseType);
                    }}
                  >
                    <SelectTrigger id="menopauseType" className="h-9">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {MENOPAUSE_TYPES.map((t) => (
                        <SelectItem key={t.value} value={t.value}>
                          {t.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </FormField>
                <FormField id="hrtStatus" label="HRT status">
                  <Select
                    value={form.hrtStatus}
                    onValueChange={(v) => {
                      if (v) set("hrtStatus", v as HrtStatus);
                    }}
                  >
                    <SelectTrigger id="hrtStatus" className="h-9">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {HRT_STATUSES.map((h) => (
                        <SelectItem key={h.value} value={h.value}>
                          {h.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </FormField>
              </div>

              <div className="flex items-center justify-between rounded-md border bg-muted/30 px-3 py-2">
                <div>
                  <p className="text-sm font-medium">Cancer survivor</p>
                  <p className="text-xs text-muted-foreground">
                    Tags this member for relevant content and support resources.
                  </p>
                </div>
                <Switch
                  checked={form.cancerSurvivor}
                  onCheckedChange={(v) => set("cancerSurvivor", v)}
                />
              </div>

              <FormField
                id="conditionInput"
                label="Conditions / symptoms"
                hint="Press Enter or comma to add. Click × to remove."
              >
                <Input
                  id="conditionInput"
                  value={conditionInput}
                  onChange={(e) => setConditionInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === ",") {
                      e.preventDefault();
                      addCondition();
                    } else if (
                      e.key === "Backspace" &&
                      conditionInput === "" &&
                      form.conditions.length > 0
                    ) {
                      removeCondition(form.conditions[form.conditions.length - 1]);
                    }
                  }}
                  placeholder="e.g. Hot flashes, Insomnia, Anxiety"
                />
                {form.conditions.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {form.conditions.map((c) => (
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

            <Separator />

            {/* Account */}
            <FormSection title="Account">
              <FormField id="status" label="Account status">
                <Select
                  value={form.status}
                  onValueChange={(v) => {
                    if (v) set("status", v as ManagedUserStatus);
                  }}
                >
                  <SelectTrigger id="status" className="h-9">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {MANAGED_USER_STATUSES.map((s) => (
                      <SelectItem key={s.value} value={s.value}>
                        {s.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </FormField>

              <div className="flex items-center justify-between rounded-md border bg-muted/30 px-3 py-2">
                <div>
                  <p className="text-sm font-medium">Flag for review</p>
                  <p className="text-xs text-muted-foreground">
                    Marks this member for support team follow-up.
                  </p>
                </div>
                <Switch
                  checked={form.flagged}
                  onCheckedChange={(v) => set("flagged", v)}
                />
              </div>
            </FormSection>

            <Separator />

            {/* Communications */}
            <FormSection title="Communications">
              <div className="flex items-center justify-between rounded-md border bg-muted/30 px-3 py-2">
                <div>
                  <p className="text-sm font-medium">Marketing emails</p>
                  <p className="text-xs text-muted-foreground">
                    Product updates and tips.
                  </p>
                </div>
                <Switch
                  checked={form.emailOptIn}
                  onCheckedChange={(v) => set("emailOptIn", v)}
                />
              </div>
              <div className="flex items-center justify-between rounded-md border bg-muted/30 px-3 py-2">
                <div>
                  <p className="text-sm font-medium">Weekly newsletter</p>
                  <p className="text-xs text-muted-foreground">
                    Educational content and community highlights.
                  </p>
                </div>
                <Switch
                  checked={form.newsletterSubscribed}
                  onCheckedChange={(v) => set("newsletterSubscribed", v)}
                />
              </div>
            </FormSection>

            <Separator />

            {/* Notes */}
            <FormSection title="Admin notes">
              <Textarea
                value={form.notes}
                onChange={(e) => set("notes", e.target.value)}
                placeholder="Internal notes — not visible to the member."
                rows={3}
                maxLength={500}
                className="resize-none"
              />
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
              {submitting ? "Saving..." : "Save changes"}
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
