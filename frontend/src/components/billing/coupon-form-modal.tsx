"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Tag } from "lucide-react";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { createCoupon } from "@/lib/mock/billing";
import type { Coupon } from "@/types";

interface CouponFormModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CouponFormModal({ open, onOpenChange }: CouponFormModalProps) {
  const [code, setCode] = useState("");
  const [description, setDescription] = useState("");
  const [type, setType] = useState<Coupon["type"]>("percent");
  const [amount, setAmount] = useState(20);
  const [duration, setDuration] = useState<Coupon["duration"]>("once");
  const [durationMonths, setDurationMonths] = useState(3);
  const [redemptionsLimit, setRedemptionsLimit] = useState<string>("");
  const [expiresInDays, setExpiresInDays] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (open) {
      // Reset form on open
      setCode("");
      setDescription("");
      setType("percent");
      setAmount(20);
      setDuration("once");
      setDurationMonths(3);
      setRedemptionsLimit("");
      setExpiresInDays("");
    }
  }, [open]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!code.trim()) {
      toast.error("Code is required");
      return;
    }
    if (amount <= 0) {
      toast.error("Amount must be greater than 0");
      return;
    }
    if (type === "percent" && amount > 100) {
      toast.error("Percent discount cannot exceed 100%");
      return;
    }

    setIsSubmitting(true);
    try {
      createCoupon({
        code: code.trim(),
        description: description.trim() || `${amount}${type === "percent" ? "%" : "$"} off`,
        type,
        amount,
        duration,
        durationMonths: duration === "repeating" ? durationMonths : undefined,
        redemptionsLimit: redemptionsLimit
          ? Number(redemptionsLimit)
          : null,
        expiresAt: expiresInDays
          ? new Date(
              Date.now() + Number(expiresInDays) * 24 * 60 * 60 * 1000
            ).toISOString()
          : null,
      });
      toast.success(`Coupon ${code.toUpperCase()} created`);
      onOpenChange(false);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to create");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[480px]">
        <DialogHeader>
          <div className="flex items-center gap-2">
            <div className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Tag className="size-4" />
            </div>
            <div>
              <DialogTitle>Create coupon</DialogTitle>
              <DialogDescription>
                Promo codes for marketing campaigns and customer retention.
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="grid gap-4 py-2">
          <div className="grid gap-2">
            <Label htmlFor="cpn-code">
              Code <span className="text-destructive">*</span>
            </Label>
            <Input
              id="cpn-code"
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              placeholder="LAUNCH2026"
              required
              className="h-10 font-mono uppercase"
            />
            <p className="text-xs text-muted-foreground">
              Auto-uppercased. Customers will enter this exact code.
            </p>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="cpn-desc">Description</Label>
            <Textarea
              id="cpn-desc"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={2}
              placeholder="Internal note shown on the admin dashboard"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="grid gap-2">
              <Label htmlFor="cpn-type">Discount type</Label>
              <Select
                value={type}
                onValueChange={(v) => setType(v as Coupon["type"])}
              >
                <SelectTrigger id="cpn-type" className="h-10">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="percent">Percent off (%)</SelectItem>
                  <SelectItem value="amount">Fixed amount ($)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="cpn-amount">
                Amount {type === "percent" ? "(%)" : "($)"}
              </Label>
              <Input
                id="cpn-amount"
                type="number"
                min={0}
                max={type === "percent" ? 100 : undefined}
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value) || 0)}
                className="h-10 tabular-nums"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="grid gap-2">
              <Label htmlFor="cpn-duration">Duration</Label>
              <Select
                value={duration}
                onValueChange={(v) => setDuration(v as Coupon["duration"])}
              >
                <SelectTrigger id="cpn-duration" className="h-10">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="once">First invoice only</SelectItem>
                  <SelectItem value="repeating">For X months</SelectItem>
                  <SelectItem value="forever">Forever</SelectItem>
                </SelectContent>
              </Select>
            </div>
            {duration === "repeating" ? (
              <div className="grid gap-2">
                <Label htmlFor="cpn-months">Months</Label>
                <Input
                  id="cpn-months"
                  type="number"
                  min={1}
                  max={36}
                  value={durationMonths}
                  onChange={(e) =>
                    setDurationMonths(Number(e.target.value) || 1)
                  }
                  className="h-10 tabular-nums"
                />
              </div>
            ) : (
              <div className="grid gap-2">
                <Label htmlFor="cpn-limit">Max redemptions</Label>
                <Input
                  id="cpn-limit"
                  type="number"
                  min={0}
                  value={redemptionsLimit}
                  onChange={(e) => setRedemptionsLimit(e.target.value)}
                  placeholder="Unlimited"
                  className="h-10 tabular-nums"
                />
              </div>
            )}
          </div>

          {duration === "repeating" && (
            <div className="grid gap-2">
              <Label htmlFor="cpn-limit-2">Max redemptions</Label>
              <Input
                id="cpn-limit-2"
                type="number"
                min={0}
                value={redemptionsLimit}
                onChange={(e) => setRedemptionsLimit(e.target.value)}
                placeholder="Unlimited"
                className="h-10 tabular-nums"
              />
            </div>
          )}

          <div className="grid gap-2">
            <Label htmlFor="cpn-expires">Expires in (days)</Label>
            <Input
              id="cpn-expires"
              type="number"
              min={0}
              value={expiresInDays}
              onChange={(e) => setExpiresInDays(e.target.value)}
              placeholder="No expiry"
              className="h-10 tabular-nums"
            />
          </div>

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
              {isSubmitting ? "Creating..." : "Create coupon"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
