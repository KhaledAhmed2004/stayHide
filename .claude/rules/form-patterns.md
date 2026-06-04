---
paths:
  - "frontend/src/components/**/*Form*.tsx"
  - "frontend/src/components/**/*form*.tsx"
  - "frontend/src/components/**/*Dialog*.tsx"
---

# Form Pattern

## Standard Form Structure
```typescript
"use client";

import { useState } from "react";
import { api } from "@/services/api";
import type { ApiResponse, ApiError } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

interface FormProps {
  initialData?: Item;          // undefined = create, defined = edit
  onSuccess?: () => void;
}

export function ItemForm({ initialData, onSuccess }: FormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isEditing = !!initialData;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = Object.fromEntries(new FormData(e.currentTarget));

    try {
      setIsSubmitting(true);
      const res = isEditing
        ? await api.patch<ApiResponse<Item>>(`/items/${initialData.id}`, formData)
        : await api.post<ApiResponse<Item>>("/items", formData);

      if (res.success) {
        toast.success(isEditing ? "Updated!" : "Created!");
        onSuccess?.();
      }
    } catch (err) {
      toast.error((err as ApiError).message || "Failed");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="name">Name</Label>
        <Input id="name" name="name" defaultValue={initialData?.name} required />
      </div>
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Saving..." : isEditing ? "Update" : "Create"}
      </Button>
    </form>
  );
}
```

## Rules
- Create + Edit same component e handle koro (`initialData` prop)
- `isSubmitting` state — double-submit prevent koro
- Button disabled during submit + loading text
- Toast for success/error — ALWAYS
- `onSuccess` callback — parent ke notify koro (refetch, close dialog)
- shadcn Input/Label/Button — custom input banao na
- Validation: `required`, `minLength`, `pattern` attributes + server errors
