"use client";

import { useEffect, useState } from "react";
import { BookOpen, Loader2, X } from "lucide-react";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { MIRANDA_TOPIC_CATEGORIES } from "@/constants";
import { createArticle, updateArticle } from "@/lib/mock/miranda";
import type {
  KnowledgeArticle,
  KnowledgeArticleStatus,
  MirandaTopicCategory,
} from "@/types";

interface ArticleFormModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  article?: KnowledgeArticle;
}

interface FormState {
  title: string;
  category: MirandaTopicCategory;
  content: string;
  citations: string[];
  status: KnowledgeArticleStatus;
}

const BLANK_FORM: FormState = {
  title: "",
  category: "general_qa",
  content: "",
  citations: [],
  status: "draft",
};

function fromArticle(a: KnowledgeArticle): FormState {
  return {
    title: a.title,
    category: a.category,
    content: a.content,
    citations: [...a.citations],
    status: a.status,
  };
}

export function ArticleFormModal({
  open,
  onOpenChange,
  article,
}: ArticleFormModalProps) {
  const isEdit = !!article;
  const [form, setForm] = useState<FormState>(BLANK_FORM);
  const [citationDraft, setCitationDraft] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (open) {
      setForm(article ? fromArticle(article) : BLANK_FORM);
      setCitationDraft("");
    }
  }, [open, article]);

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const addCitation = () => {
    const v = citationDraft.trim();
    if (!v) return;
    if (form.citations.includes(v)) {
      setCitationDraft("");
      return;
    }
    set("citations", [...form.citations, v]);
    setCitationDraft("");
  };

  const removeCitation = (c: string) => {
    set("citations", form.citations.filter((x) => x !== c));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.title.trim()) {
      toast.error("Title is required");
      return;
    }
    if (!form.content.trim()) {
      toast.error("Content is required");
      return;
    }

    setSubmitting(true);
    try {
      if (isEdit && article) {
        updateArticle(article.id, form);
        toast.success("Article updated");
      } else {
        createArticle(form);
        toast.success("Article created");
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
            <BookOpen className="size-4" />
            {isEdit ? "Edit article" : "New knowledge article"}
          </DialogTitle>
          <DialogDescription>
            {isEdit
              ? "Update what Miranda references when answering members."
              : "Add a new article to Miranda's knowledge base."}
          </DialogDescription>
        </DialogHeader>

        <form
          onSubmit={handleSubmit}
          className="flex flex-1 flex-col overflow-hidden"
        >
          <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
            <div>
              <Label htmlFor="title" className="text-xs font-semibold">
                Title
              </Label>
              <Input
                id="title"
                value={form.title}
                onChange={(e) => set("title", e.target.value)}
                placeholder="e.g. Hot flash triggers and management"
                required
                maxLength={120}
                className="mt-1.5"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="category" className="text-xs font-semibold">
                  Category
                </Label>
                <Select
                  value={form.category}
                  onValueChange={(v) => {
                    if (v) set("category", v as MirandaTopicCategory);
                  }}
                >
                  <SelectTrigger id="category" className="mt-1.5 h-9">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {MIRANDA_TOPIC_CATEGORIES.map((c) => (
                      <SelectItem key={c.value} value={c.value}>
                        {c.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="status" className="text-xs font-semibold">
                  Status
                </Label>
                <Select
                  value={form.status}
                  onValueChange={(v) => {
                    if (v) set("status", v as KnowledgeArticleStatus);
                  }}
                >
                  <SelectTrigger id="status" className="mt-1.5 h-9">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="draft">Draft</SelectItem>
                    <SelectItem value="published">Published</SelectItem>
                    <SelectItem value="archived">Archived</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label htmlFor="content" className="text-xs font-semibold">
                Content
              </Label>
              <Textarea
                id="content"
                value={form.content}
                onChange={(e) => set("content", e.target.value)}
                placeholder="Write the educational content Miranda will reference..."
                rows={10}
                maxLength={3000}
                required
                className="mt-1.5 resize-none"
              />
              <p className="mt-1 text-[11px] text-muted-foreground">
                {form.content.length}/3000 characters
              </p>
            </div>

            <Separator />

            <div>
              <Label htmlFor="citations" className="text-xs font-semibold">
                Citations / sources
              </Label>
              <p className="mt-0.5 text-[11px] text-muted-foreground">
                Clinical guidelines or references — Enter or comma to add
              </p>
              <Input
                id="citations"
                value={citationDraft}
                onChange={(e) => setCitationDraft(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === ",") {
                    e.preventDefault();
                    addCitation();
                  } else if (
                    e.key === "Backspace" &&
                    citationDraft === "" &&
                    form.citations.length > 0
                  ) {
                    removeCitation(form.citations[form.citations.length - 1]);
                  }
                }}
                onBlur={addCitation}
                placeholder="e.g. NAMS 2023 Position Statement"
                className="mt-1.5"
              />
              {form.citations.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {form.citations.map((c) => (
                    <Badge
                      key={c}
                      variant="outline"
                      className="gap-1 pl-2 pr-1 text-[11px] font-medium"
                    >
                      {c}
                      <button
                        type="button"
                        onClick={() => removeCitation(c)}
                        className="rounded-sm p-0.5 hover:bg-muted"
                        aria-label={`Remove ${c}`}
                      >
                        <X className="size-2.5" />
                      </button>
                    </Badge>
                  ))}
                </div>
              )}
            </div>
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
                : "Create article"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
