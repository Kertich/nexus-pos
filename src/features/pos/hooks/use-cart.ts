"use client";

import { useMemo } from "react";
import { useCartStore } from "@/store/cart-store";

export function useCart() {
  const items = useCartStore((s) => s.items);
  const discountAmount = useCartStore((s) => s.discountAmount);
  const taxRate = useCartStore((s) => s.taxRate);
  const attachedCustomerId = useCartStore((s) => s.attachedCustomerId);
  const actions = {
    addItem: useCartStore((s) => s.addItem),
    removeItem: useCartStore((s) => s.removeItem),
    updateQuantity: useCartStore((s) => s.updateQuantity),
    setDiscountAmount: useCartStore((s) => s.setDiscountAmount),
    setTaxRate: useCartStore((s) => s.setTaxRate),
    attachCustomer: useCartStore((s) => s.attachCustomer),
    clear: useCartStore((s) => s.clear),
  };

  const totals = useMemo(() => {
    const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
    const taxed = Math.max(subtotal - discountAmount, 0);
    const tax = taxed * taxRate;
    return {
      subtotal,
      tax,
      total: taxed + tax,
    };
  }, [discountAmount, items, taxRate]);

  return { items, discountAmount, taxRate, attachedCustomerId, totals, ...actions };
}
