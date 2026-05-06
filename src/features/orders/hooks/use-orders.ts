"use client";

import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { orderService } from "@/features/orders/services/order-service";
import { useOrderStore } from "@/store/order-store";

export function useOrders() {
  const orders = useOrderStore((s) => s.orders);
  const setOrders = useOrderStore((s) => s.setOrders);

  const query = useQuery({
    queryKey: ["orders"],
    queryFn: () => orderService.list(),
  });

  useEffect(() => {
    if (query.data) setOrders(query.data);
  }, [query.data, setOrders]);

  return {
    orders: orders.length > 0 ? orders : (query.data ?? []),
    isLoading: query.isLoading,
  };
}
