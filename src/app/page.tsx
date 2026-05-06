"use client";

import { useState } from "react";
import { AppShell } from "@/components/layout/app-shell";
import { Input } from "@/components/ui/input";
import { ProductGrid } from "@/features/pos/components/product-grid";
import { CartPanel } from "@/features/pos/components/cart-panel";
import { PaymentModal } from "@/features/pos/components/payment-modal";
import { useProducts } from "@/features/pos/hooks/use-products";
import { useCart } from "@/features/pos/hooks/use-cart";

export default function PosPage() {
  const [search, setSearch] = useState("");
  const [isPaymentOpen, setPaymentOpen] = useState(false);
  const { products, isLoading } = useProducts();
  const { addItem } = useCart();

  const filteredProducts = products.filter((product) =>
    `${product.name} ${product.category}`.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <AppShell>
      <div className="grid h-full gap-4 lg:grid-cols-[1fr_380px]">
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-2xl font-bold tracking-tight">Point of Sale</h2>
              <p className="text-sm text-slate-500">Tap products to add items and checkout quickly.</p>
            </div>
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products..."
              className="w-full max-w-xs"
            />
          </div>
          {isLoading ? (
            <p className="text-sm text-slate-500">Loading products...</p>
          ) : (
            <ProductGrid products={filteredProducts} onAdd={addItem} />
          )}
        </section>
        <CartPanel onCheckout={() => setPaymentOpen(true)} />
      </div>
      <PaymentModal open={isPaymentOpen} onClose={() => setPaymentOpen(false)} />
    </AppShell>
  );
}
