import { Product } from "@/features/pos/types/pos.types";

const products: Product[] = [
  { id: "p1", name: "Espresso", category: "Beverages", sku: "BV-100", price: 150, stock: 56 },
  { id: "p2", name: "Cappuccino", category: "Beverages", sku: "BV-101", price: 220, stock: 38 },
  { id: "p3", name: "Blueberry Muffin", category: "Bakery", sku: "BK-220", price: 260, stock: 14 },
  { id: "p4", name: "Turkey Sandwich", category: "Food", sku: "FD-301", price: 650, stock: 9 },
  { id: "p5", name: "Caesar Salad", category: "Food", sku: "FD-302", price: 580, stock: 17 },
  { id: "p6", name: "Orange Juice", category: "Beverages", sku: "BV-130", price: 200, stock: 25 },
  { id: "p7", name: "Protein Bar", category: "Snacks", sku: "SN-402", price: 180, stock: 72 },
  { id: "p8", name: "Chocolate Cookie", category: "Bakery", sku: "BK-231", price: 120, stock: 21 },
];

const wait = (ms = 350) => new Promise((resolve) => setTimeout(resolve, ms));

export const productService = {
  async list() {
    await wait();
    return products;
  },
};
