import { create } from "zustand";
import { Product } from "@/features/pos/types/pos.types";

type ProductState = {
  products: Product[];
  setProducts: (products: Product[]) => void;
  upsertProduct: (product: Product) => void;
};

export const useProductStore = create<ProductState>((set) => ({
  products: [],
  setProducts: (products) => set({ products }),
  upsertProduct: (product) =>
    set((state) => {
      const exists = state.products.some((p) => p.id === product.id);
      if (exists) {
        return { products: state.products.map((p) => (p.id === product.id ? product : p)) };
      }
      return { products: [product, ...state.products] };
    }),
}));
