import { Customer } from "@/features/pos/types/pos.types";

const customers: Customer[] = [
  {
    id: "c1",
    name: "Nina Torres",
    email: "nina@example.com",
    phone: "+1-555-1010",
    loyaltyTier: "gold",
  },
  {
    id: "c2",
    name: "Marcus Green",
    email: "marcus@example.com",
    phone: "+1-555-3131",
    loyaltyTier: "silver",
  },
  {
    id: "c3",
    name: "Walk-in",
    email: "walkin@example.com",
    phone: "+1-555-0000",
    loyaltyTier: "standard",
  },
];

const wait = (ms = 300) => new Promise((resolve) => setTimeout(resolve, ms));

export const customerService = {
  async list() {
    await wait();
    return customers;
  },
};
