"use client";

import { ShoppingCart } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Product } from "@/features/pos/types/pos.types";
import { formatCurrency } from "@/lib/utils";

type Props = {
  products: Product[];
  onAdd: (product: Product) => void;
};

export function ProductGrid({ products, onAdd }: Props) {
  return (
    <section className="grid grid-cols-2 gap-3 xl:grid-cols-3">
      {products.map((product) => (
        <Card key={product.id} className="flex flex-col gap-3">
          <div>
            <p className="text-xs text-slate-500">{product.category}</p>
            <h3 className="font-semibold">{product.name}</h3>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-700">{formatCurrency(product.price)}</span>
            <span
              className={`rounded-full px-2 py-1 text-xs ${product.stock < 10 ? "bg-amber-100 text-amber-700" : "bg-emerald-100 text-emerald-700"}`}
            >
              {product.stock} in stock
            </span>
          </div>
          <Button onClick={() => onAdd(product)} className="mt-auto w-full">
            <ShoppingCart size={14} className="mr-1" />
            Add
          </Button>
        </Card>
      ))}
    </section>
  );
}
