"use client";

import { useMemo, useState } from "react";
import { AppShell } from "@/components/layout/app-shell";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useOrders } from "@/features/orders/hooks/use-orders";
import { formatCurrency } from "@/lib/utils";

export default function OrdersPage() {
  const { orders, isLoading } = useOrders();
  const [query, setQuery] = useState("");

  const filtered = useMemo(
    () =>
      orders.filter((order) =>
        `${order.id} ${order.customerName} ${order.status}`
          .toLowerCase()
          .includes(query.toLowerCase()),
      ),
    [orders, query],
  );

  return (
    <AppShell>
      <Card>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-xl font-semibold">Orders</h2>
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full max-w-xs"
            placeholder="Search orders..."
          />
        </div>
        {isLoading ? (
          <p className="text-sm text-slate-500">Loading orders...</p>
        ) : (
          <div className="space-y-2">
            {filtered.map((order) => (
              <div
                key={order.id}
                className="rounded-lg border border-slate-200 p-3 text-sm md:grid md:grid-cols-5 md:gap-2"
              >
                <p className="font-medium">{order.id}</p>
                <p>{order.customerName}</p>
                <p className="capitalize text-slate-600">{order.status}</p>
                <p>{new Date(order.createdAt).toLocaleString()}</p>
                <p className="font-semibold">{formatCurrency(order.total)}</p>
              </div>
            ))}
          </div>
        )}
      </Card>
    </AppShell>
  );
}
