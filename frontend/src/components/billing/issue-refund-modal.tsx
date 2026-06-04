"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Receipt } from "lucide-react";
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
import { issueRefund } from "@/lib/mock/billing";
import { usePlatformInvoices } from "@/hooks/use-billing";
import type { CustomerSubscription, RefundReason } from "@/types";

interface IssueRefundModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  subscription: CustomerSubscription | null;
}

const REASONS: { value: RefundReason; label: string }[] = [
  { value: "requested_by_customer", label: "Requested by customer" },
  { value: "duplicate", label: "Duplicate charge" },
  { value: "fraudulent", label: "Fraudulent" },
  { value: "service_outage", label: "Service outage / SLA credit" },
  { value: "goodwill", label: "Goodwill / customer retention" },
];

export function IssueRefundModal({
  open,
  onOpenChange,
  subscription,
}: IssueRefundModalProps) {
  const allInvoices = usePlatformInvoices();
  const customerInvoices = subscription
    ? allInvoices.filter(
        (inv) =>
          inv.customerId === subscription.customerId &&
          inv.status === "paid"
      )
    : [];

  const [invoiceId, setInvoiceId] = useState("");
  const [amount, setAmount] = useState(0);
  const [reason, setReason] = useState<RefundReason>("requested_by_customer");
  const [notes, setNotes] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (open && customerInvoices.length > 0) {
      const first = customerInvoices[0];
      setInvoiceId(first.id);
      setAmount(first.amount);
      setReason("requested_by_customer");
      setNotes("");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const selectedInvoice = customerInvoices.find((i) => i.id === invoiceId);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!selectedInvoice) {
      toast.error("Select an invoice to refund");
      return;
    }
    if (amount <= 0 || amount > selectedInvoice.amount) {
      toast.error(
        `Amount must be between $0.01 and $${selectedInvoice.amount}`
      );
      return;
    }

    setIsSubmitting(true);
    try {
      issueRefund({
        invoiceId,
        amount,
        reason,
        notes: notes.trim() || undefined,
      });
      toast.success(
        `Refunded $${amount.toFixed(2)} to ${subscription?.customerName ?? "customer"}`
      );
      onOpenChange(false);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to refund");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!subscription) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[480px]">
        <DialogHeader>
          <div className="flex items-center gap-2">
            <div className="flex size-9 items-center justify-center rounded-lg bg-destructive/10 text-destructive">
              <Receipt className="size-4" />
            </div>
            <div>
              <DialogTitle>Issue refund</DialogTitle>
              <DialogDescription>
                Refund {subscription.customerName} for a paid invoice.
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        {customerInvoices.length === 0 ? (
          <div className="py-8 text-center text-sm text-muted-foreground">
            No paid invoices found for this customer.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid gap-4 py-2">
            <div className="grid gap-2">
              <Label htmlFor="ref-invoice">Invoice</Label>
              <Select
                value={invoiceId}
                onValueChange={(v) => {
                  const next = v ?? "";
                  setInvoiceId(next);
                  const inv = customerInvoices.find((i) => i.id === next);
                  if (inv) setAmount(inv.amount);
                }}
              >
                <SelectTrigger id="ref-invoice" className="h-10">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {customerInvoices.map((inv) => (
                    <SelectItem key={inv.id} value={inv.id}>
                      <span className="font-mono text-xs">{inv.number}</span>
                      <span className="ml-2">— ${inv.amount}</span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="ref-amount">
                Amount ($){" "}
                {selectedInvoice && (
                  <span className="text-xs text-muted-foreground">
                    (max ${selectedInvoice.amount})
                  </span>
                )}
              </Label>
              <Input
                id="ref-amount"
                type="number"
                min={0.01}
                max={selectedInvoice?.amount}
                step={0.01}
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value) || 0)}
                className="h-10 tabular-nums"
              />
              <p className="text-xs text-muted-foreground">
                Partial refunds supported. Customer&apos;s card will be credited
                within 5-10 business days.
              </p>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="ref-reason">Reason</Label>
              <Select
                value={reason}
                onValueChange={(v) => setReason(v as RefundReason)}
              >
                <SelectTrigger id="ref-reason" className="h-10">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {REASONS.map((r) => (
                    <SelectItem key={r.value} value={r.value}>
                      {r.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="ref-notes">Internal notes (optional)</Label>
              <Textarea
                id="ref-notes"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={2}
                placeholder="Context for accounting / future support"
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
              <Button
                type="submit"
                disabled={isSubmitting}
                className="h-10 bg-destructive hover:bg-destructive/90"
              >
                {isSubmitting ? "Processing..." : "Issue refund"}
              </Button>
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
