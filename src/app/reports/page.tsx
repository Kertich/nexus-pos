"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { AppShell } from "@/components/layout/app-shell";
import { Card } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";

const salesSeries = [
  { name: "Mon", sales: 820 },
  { name: "Tue", sales: 930 },
  { name: "Wed", sales: 760 },
  { name: "Thu", sales: 1120 },
  { name: "Fri", sales: 1310 },
  { name: "Sat", sales: 1650 },
  { name: "Sun", sales: 1440 },
];

const topProducts = [
  { name: "Espresso", value: 35 },
  { name: "Cappuccino", value: 29 },
  { name: "Turkey Sandwich", value: 20 },
  { name: "Others", value: 16 },
];

const colors = ["#2563eb", "#16a34a", "#f97316", "#64748b"];

export default function ReportsPage() {
  const weeklySales = salesSeries.reduce((sum, day) => sum + day.sales, 0);

  return (
    <AppShell>
      <div className="grid gap-4 xl:grid-cols-3">
        <Card>
          <p className="text-sm text-slate-500">Today Sales</p>
          <p className="mt-1 text-2xl font-bold">{formatCurrency(1492)}</p>
        </Card>
        <Card>
          <p className="text-sm text-slate-500">Weekly Sales</p>
          <p className="mt-1 text-2xl font-bold">{formatCurrency(weeklySales)}</p>
        </Card>
        <Card>
          <p className="text-sm text-slate-500">Average Order Value</p>
          <p className="mt-1 text-2xl font-bold">{formatCurrency(24.5)}</p>
        </Card>
      </div>
      <div className="mt-4 grid gap-4 xl:grid-cols-2">
        <Card>
          <h3 className="mb-3 text-lg font-semibold">Top products</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={topProducts} dataKey="value" nameKey="name" outerRadius={100} label>
                  {topProducts.map((entry, index) => (
                    <Cell key={entry.name} fill={colors[index % colors.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>
        <Card>
          <h3 className="mb-3 text-lg font-semibold">Daily sales snapshot</h3>
          <div className="space-y-2">
            {salesSeries.map((day) => (
              <div key={day.name}>
                <div className="mb-1 flex justify-between text-sm">
                  <span>{day.name}</span>
                  <span>{formatCurrency(day.sales)}</span>
                </div>
                <div className="h-2 rounded bg-slate-100">
                  <div className="h-2 rounded bg-blue-600" style={{ width: `${(day.sales / 1800) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
