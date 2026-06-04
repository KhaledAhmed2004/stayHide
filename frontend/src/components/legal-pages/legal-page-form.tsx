"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { ArrowLeft, Loader2, Save, Send } from "lucide-react";
import {
  createLegalPage,
  slugify,
  updateLegalPage,
} from "@/lib/mock/legal-pages";
import { LEGAL_PAGE_STATUSES, LEGAL_PAGE_TITLE_MAX_LENGTH } from "@/constants";
import type { LegalPage, LegalPageStatus } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { RichTextEditor } from "./rich-text-editor";

interface LegalPageFormProps {
  initialData?: LegalPage;
}

export function LegalPageForm({ initialData }: LegalPageFormProps) {
  const router = useRouter();
  const isEditing = !!initialData;

  const [title, setTitle] = useState(initialData?.title ?? "");
  const [slug, setSlug] = useState(initialData?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(!!initialData?.slug);
  const [status, setStatus] = useState<LegalPageStatus>(
    initialData?.status ?? "draft"
  );
  const [content, setContent] = useState(initialData?.content ?? "");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleTitleChange = (next: string) => {
    setTitle(next);
    if (!slugTouched) setSlug(slugify(next));
  };

  const handleSlugChange = (next: string) => {
    setSlugTouched(true);
    setSlug(next);
  };

  const submit = async (overrideStatus?: LegalPageStatus) => {
    const finalStatus = overrideStatus ?? status;
    const trimmedTitle = title.trim();
    const finalSlug = (slug.trim() || slugify(trimmedTitle)).toLowerCase();

    if (!trimmedTitle) {
      toast.error("Title is required");
      return;
    }
    if (!finalSlug) {
      toast.error("Slug is required");
      return;
    }
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(finalSlug)) {
      toast.error("Slug can only contain lowercase letters, numbers, and hyphens");
      return;
    }
    if (!content || content === "<p></p>") {
      toast.error("Content cannot be empty");
      return;
    }

    try {
      setIsSubmitting(true);
      if (isEditing && initialData) {
        updateLegalPage(initialData.id, {
          title: trimmedTitle,
          slug: finalSlug,
          status: finalStatus,
          content,
        });
        toast.success("Legal page updated");
      } else {
        createLegalPage({
          title: trimmedTitle,
          slug: finalSlug,
          status: finalStatus,
          content,
        });
        toast.success(
          finalStatus === "published"
            ? "Legal page published"
            : "Legal page saved as draft"
        );
      }
      router.push("/legal-pages");
      router.refresh();
    } catch (err) {
      const message = err instanceof Error ? err.message : "Something went wrong";
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        submit();
      }}
      className="space-y-6"
    >
      <Card>
        <CardHeader>
          <CardTitle>Page Details</CardTitle>
          <CardDescription>
            Basic information about this legal document.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2 grid gap-2">
            <Label htmlFor="title">
              Title <span className="text-destructive">*</span>
            </Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => handleTitleChange(e.target.value)}
              placeholder="e.g., Privacy Policy"
              maxLength={LEGAL_PAGE_TITLE_MAX_LENGTH}
              required
              className="h-10"
            />
            <p className="text-xs text-muted-foreground">
              Shown to users as the page heading and in the admin list.
            </p>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="slug">
              URL Slug <span className="text-destructive">*</span>
            </Label>
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground whitespace-nowrap">
                /legal/
              </span>
              <Input
                id="slug"
                value={slug}
                onChange={(e) => handleSlugChange(e.target.value)}
                onBlur={() => {
                  if (!slug && title) setSlug(slugify(title));
                }}
                placeholder="privacy-policy"
                required
                pattern="[a-z0-9]+(?:-[a-z0-9]+)*"
                className="h-10"
              />
            </div>
            <p className="text-xs text-muted-foreground">
              Lowercase, hyphens only. Auto-filled from title.
            </p>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="status">Status</Label>
            <Select
              value={status}
              onValueChange={(v) => setStatus(v as LegalPageStatus)}
            >
              <SelectTrigger id="status" className="h-10">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {LEGAL_PAGE_STATUSES.map((s) => (
                  <SelectItem key={s.value} value={s.value}>
                    {s.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <p className="text-xs text-muted-foreground">
              Only <strong>Published</strong> pages are visible publicly.
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Content</CardTitle>
          <CardDescription>
            Use the toolbar to format your document. Supports headings, lists,
            links, and basic styling.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <RichTextEditor
            value={content}
            onChange={setContent}
            placeholder="Start writing your legal page content..."
          />
        </CardContent>
      </Card>

      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Button
          type="button"
          variant="ghost"
          onClick={() => router.push("/legal-pages")}
          disabled={isSubmitting}
          className="h-10"
        >
          <ArrowLeft className="mr-2 size-4" />
          Back to list
        </Button>
        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center">
          {!isEditing && status !== "draft" && (
            <Button
              type="button"
              variant="outline"
              onClick={() => submit("draft")}
              disabled={isSubmitting}
              className="h-10"
            >
              <Save className="mr-2 size-4" />
              Save as draft
            </Button>
          )}
          <Button type="submit" disabled={isSubmitting} className="h-10 px-5">
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 size-4 animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <Send className="mr-2 size-4" />
                {isEditing ? "Update page" : "Create page"}
              </>
            )}
          </Button>
        </div>
      </div>
    </form>
  );
}
