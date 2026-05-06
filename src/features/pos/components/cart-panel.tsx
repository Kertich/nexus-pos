"use client";

import { Minus, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useCart } from "@/features/pos/hooks/use-cart";
import { formatCurrency } from "@/lib/utils";

type Props = {
  onCheckout: () => void;
};

export function CartPanel({ onCheckout }: Props) {
  const {
    items,
    discountAmount,
    taxRate,
    totals,
    updateQuantity,
    removeItem,
    setDiscountAmount,
    setTaxRate,
  } = useCart();

  return (
    <Card className="flex h-full flex-col gap-4">
      <div>
        <h2 className="text-lg font-semibold">Cart</h2>
        <p className="text-sm text-slate-500">{items.length} line items</p>
      </div>
      <div className="flex-1 space-y-2 overflow-auto">
        {items.length === 0 ? (
          <p className="rounded-lg bg-slate-50 p-3 text-sm text-slate-500">
            Your cart is empty. Add products to start checkout.
          </p>
        ) : (
          items.map((item) => (
            <div key={item.productId} className="rounded-lg border border-slate-200 p-3">
              <div className="mb-2 flex items-center justify-between">
                <p className="font-medium">{item.name}</p>
                <button
                  type="button"
                  className="text-slate-400 hover:text-rose-600"
                  onClick={() => removeItem(item.productId)}
                  aria-label={`Remove ${item.name}`}
                >
                  <Trash2 size={16} />
                </button>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Button variant="secondary" onClick={() => updateQuantity(item.productId, item.quantity - 1)}>
                    <Minus size={14} />
                  </Button>
                  <span className="w-6 text-center text-sm font-medium">{item.quantity}</span>
                  <Button variant="secondary" onClick={() => updateQuantity(item.productId, item.quantity + 1)}>
                    <Plus size={14} />
                  </Button>
                </div>
                <p className="text-sm font-medium">{formatCurrency(item.unitPrice * item.quantity)}</p>
              </div>
            </div>
          ))
        )}
      </div>
      <div className="grid grid-cols-2 gap-2">
        <label className="text-xs text-slate-500">
          Discount
          <Input
            value={discountAmount}
            type="number"
            min={0}
            step={0.5}
            onChange={(e) => setDiscountAmount(Number(e.target.value || 0))}
          />
        </label>
        <label className="text-xs text-slate-500">
          VAT rate (%)
          <Input
            value={taxRate * 100}
            type="number"
            min={0}
            step={0.1}
            onChange={(e) => setTaxRate(Number(e.target.value || 0) / 100)}
          />
        </label>
      </div>
      <div className="space-y-1 rounded-lg bg-slate-50 p-3 text-sm">
        <div className="flex items-center justify-between">
          <span>Subtotal</span>
          <span>{formatCurrency(totals.subtotal)}</span>
        </div>
        <div className="flex items-center justify-between">
          <span>Tax</span>
          <span>{formatCurrency(totals.tax)}</span>
        </div>
        <div className="flex items-center justify-between text-base font-semibold">
          <span>Total</span>
          <span>{formatCurrency(totals.total)}</span>
        </div>
      </div>
      <Button className="w-full" onClick={onCheckout} disabled={items.length === 0}>
        Collect Payment
      </Button>
    </Card>
  );
}
