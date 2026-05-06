"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { useCart } from "@/features/pos/hooks/use-cart";
import { formatCurrency } from "@/lib/utils";

type Props = {
  open: boolean;
  onClose: () => void;
};

export function PaymentModal({ open, onClose }: Props) {
  const { totals, clear } = useCart();
  const [isProcessing, setIsProcessing] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  const handleMockPay = async () => {
    setIsProcessing(true);
    await new Promise((resolve) => setTimeout(resolve, 900));
    setIsProcessing(false);
    setIsCompleted(true);
  };

  const handleDone = () => {
    clear();
    setIsCompleted(false);
    onClose();
  };

  return (
    <Modal title="Payment" isOpen={open} onClose={onClose}>
      {!isCompleted ? (
        <div className="space-y-4">
          <p className="text-sm text-slate-600">
            This is a mock payment flow for frontend prototyping. Charge total below.
          </p>
          <p className="rounded-lg bg-blue-50 p-3 text-lg font-semibold text-blue-700">
            {formatCurrency(totals.total)}
          </p>
          <div className="flex gap-2">
            <Button onClick={handleMockPay} disabled={isProcessing}>
              {isProcessing ? "Processing..." : "Pay now"}
            </Button>
            <Button variant="secondary" onClick={onClose}>
              Cancel
            </Button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <p className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-700">
            Payment successful. Order is marked as paid.
          </p>
          <Button onClick={handleDone}>Done</Button>
        </div>
      )}
    </Modal>
  );
}
