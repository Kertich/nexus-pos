import { Order } from "@/features/pos/types/pos.types";

const orders: Order[] = [
  {
    id: "ord-1001",
    customerName: "Walk-in",
    createdAt: "2026-05-05T08:30:00.000Z",
    status: "paid",
    items: [{ productId: "p1", name: "Espresso", unitPrice: 150, quantity: 2 }],
    subtotal: 300,
    discount: 0,
    tax: 48,
    total: 348,
  },
  {
    id: "ord-1002",
    customerName: "Nina Torres",
    createdAt: "2026-05-05T10:12:00.000Z",
    status: "paid",
    items: [{ productId: "p4", name: "Turkey Sandwich", unitPrice: 650, quantity: 1 }],
    subtotal: 650,
    discount: 50,
    tax: 96,
    total: 696,
  },
];

const wait = (ms = 400) => new Promise((resolve) => setTimeout(resolve, ms));

export const orderService = {
  async list() {
    await wait();
    return orders;
  },
};
