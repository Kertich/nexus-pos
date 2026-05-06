import { create } from "zustand";
import { CartItem, Product } from "@/features/pos/types/pos.types";

type CartState = {
  items: CartItem[];
  discountAmount: number;
  taxRate: number;
  attachedCustomerId: string | null;
  addItem: (product: Product) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  setDiscountAmount: (amount: number) => void;
  setTaxRate: (rate: number) => void;
  attachCustomer: (customerId: string | null) => void;
  clear: () => void;
};

export const useCartStore = create<CartState>((set) => ({
  items: [],
  discountAmount: 0,
  // Kenya VAT is commonly 16%. Store uses a decimal rate (e.g. 0.16).
  taxRate: 0.16,
  attachedCustomerId: null,
  addItem: (product) =>
    set((state) => {
      const existing = state.items.find((i) => i.productId === product.id);
      if (existing) {
        return {
          items: state.items.map((i) =>
            i.productId === product.id ? { ...i, quantity: i.quantity + 1 } : i,
          ),
        };
      }
      return {
        items: [
          ...state.items,
          { productId: product.id, name: product.name, unitPrice: product.price, quantity: 1 },
        ],
      };
    }),
  removeItem: (productId) =>
    set((state) => ({ items: state.items.filter((i) => i.productId !== productId) })),
  updateQuantity: (productId, quantity) =>
    set((state) => ({
      items: state.items
        .map((i) => (i.productId === productId ? { ...i, quantity: Math.max(1, quantity) } : i))
        .filter((i) => i.quantity > 0),
    })),
  setDiscountAmount: (amount) => set({ discountAmount: Math.max(0, amount) }),
  setTaxRate: (rate) => set({ taxRate: Math.max(0, rate) }),
  attachCustomer: (customerId) => set({ attachedCustomerId: customerId }),
  clear: () => set({ items: [], discountAmount: 0, attachedCustomerId: null }),
}));
