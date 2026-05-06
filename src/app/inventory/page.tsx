"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { AppShell } from "@/components/layout/app-shell";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useProducts } from "@/features/pos/hooks/use-products";
import { Product } from "@/features/pos/types/pos.types";
import { useProductStore } from "@/store/product-store";
import { formatCurrency } from "@/lib/utils";

const productSchema = z.object({
  name: z.string().min(2, "Name is required"),
  category: z.string().min(2, "Category is required"),
  sku: z.string().min(2, "SKU is required"),
  price: z.coerce.number().positive("Price must be positive"),
  stock: z.coerce.number().int().min(0, "Stock cannot be negative"),
});

type ProductForm = z.infer<typeof productSchema>;

export default function InventoryPage() {
  const { products } = useProducts();
  const upsertProduct = useProductStore((s) => s.upsertProduct);
  const form = useForm<ProductForm>({
    resolver: zodResolver(productSchema),
    defaultValues: { name: "", category: "", sku: "", price: 0, stock: 0 },
  });

  const onSubmit = (values: ProductForm) => {
    const product: Product = {
      id: crypto.randomUUID(),
      ...values,
    };
    upsertProduct(product);
    form.reset();
  };

  return (
    <AppShell>
      <div className="grid gap-4 xl:grid-cols-[1fr_340px]">
        <Card className="overflow-auto">
          <h2 className="mb-4 text-xl font-semibold">Inventory</h2>
          <table className="w-full text-sm">
            <thead className="border-b border-slate-200 text-left text-slate-500">
              <tr>
                <th className="pb-2">Product</th>
                <th className="pb-2">Category</th>
                <th className="pb-2">SKU</th>
                <th className="pb-2">Price</th>
                <th className="pb-2">Stock</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id} className="border-b border-slate-100">
                  <td className="py-2 font-medium">{product.name}</td>
                  <td>{product.category}</td>
                  <td>{product.sku}</td>
                  <td>{formatCurrency(product.price)}</td>
                  <td>
                    <span
                      className={`rounded-full px-2 py-1 text-xs ${product.stock < 10 ? "bg-amber-100 text-amber-700" : "bg-emerald-100 text-emerald-700"}`}
                    >
                      {product.stock}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
        <Card>
          <h3 className="mb-3 text-lg font-semibold">Add product</h3>
          <form className="space-y-3" onSubmit={form.handleSubmit(onSubmit)}>
            <Input placeholder="Name" {...form.register("name")} />
            <Input placeholder="Category" {...form.register("category")} />
            <Input placeholder="SKU" {...form.register("sku")} />
            <Input placeholder="Price" type="number" step="0.01" {...form.register("price")} />
            <Input placeholder="Stock" type="number" {...form.register("stock")} />
            <Button className="w-full" type="submit">
              Save product
            </Button>
          </form>
        </Card>
      </div>
    </AppShell>
  );
}
