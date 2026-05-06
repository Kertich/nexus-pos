import { create } from "zustand";
import { Order } from "@/features/pos/types/pos.types";

type OrderState = {
  orders: Order[];
  setOrders: (orders: Order[]) => void;
};

export const useOrderStore = create<OrderState>((set) => ({
  orders: [],
  setOrders: (orders) => set({ orders }),
}));
