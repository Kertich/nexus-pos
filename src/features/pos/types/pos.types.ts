export type Product = {
  id: string;
  name: string;
  category: string;
  sku: string;
  price: number;
  stock: number;
  image?: string;
};

export type CartItem = {
  productId: string;
  name: string;
  unitPrice: number;
  quantity: number;
};

export type Order = {
  id: string;
  customerName: string;
  createdAt: string;
  status: "paid" | "pending" | "refunded";
  items: CartItem[];
  subtotal: number;
  discount: number;
  tax: number;
  total: number;
};

export type Customer = {
  id: string;
  name: string;
  email: string;
  phone: string;
  loyaltyTier: "standard" | "silver" | "gold";
};
