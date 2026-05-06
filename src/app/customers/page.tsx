"use client";

import { useQuery } from "@tanstack/react-query";
import { UserPlus } from "lucide-react";
import { useState } from "react";
import { AppShell } from "@/components/layout/app-shell";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { customerService } from "@/features/customers/services/customer-service";
import { useCart } from "@/features/pos/hooks/use-cart";

export default function CustomersPage() {
  const { data = [] } = useQuery({ queryKey: ["customers"], queryFn: () => customerService.list() });
  const { attachCustomer, attachedCustomerId } = useCart();
  const [search, setSearch] = useState("");

  const filtered = data.filter((customer) =>
    `${customer.name} ${customer.email}`.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <AppShell>
      <Card>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-xl font-semibold">Customers</h2>
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search customers..."
            className="w-full max-w-xs"
          />
        </div>
        <div className="space-y-2">
          {filtered.map((customer) => {
            const active = attachedCustomerId === customer.id;
            return (
              <div
                key={customer.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 p-3 text-sm"
              >
                <div>
                  <p className="font-medium">{customer.name}</p>
                  <p className="text-slate-500">{customer.email}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-slate-100 px-2 py-1 text-xs capitalize">
                    {customer.loyaltyTier}
                  </span>
                  <Button variant={active ? "secondary" : "primary"} onClick={() => attachCustomer(customer.id)}>
                    {active ? "Attached" : "Attach to cart"}
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
        <Button variant="ghost" className="mt-4">
          <UserPlus size={16} className="mr-1" />
          Add customer
        </Button>
      </Card>
    </AppShell>
  );
}
