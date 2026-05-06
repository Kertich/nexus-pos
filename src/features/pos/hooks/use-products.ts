"use client";

import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { productService } from "@/features/pos/services/product-service";
import { useProductStore } from "@/store/product-store";

export function useProducts() {
  const products = useProductStore((s) => s.products);
  const setProducts = useProductStore((s) => s.setProducts);

  const query = useQuery({
    queryKey: ["products"],
    queryFn: () => productService.list(),
  });

  useEffect(() => {
    if (query.data) setProducts(query.data);
  }, [query.data, setProducts]);

  return {
    products: products.length > 0 ? products : (query.data ?? []),
    isLoading: query.isLoading,
  };
}
