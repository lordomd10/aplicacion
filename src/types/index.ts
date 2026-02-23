export type Category = {
  id: string;
  name: string;
  order: number;
};

export type Product = {
  id: string;
  name: string;
  description?: string;
  priceCOP: number;
  categoryId: string;
  isAvailable: boolean;
  imageUrl?: string;
};

export type CartItem = {
  productId: string;
  name: string;
  unitPriceCOP: number;
  quantity: number;
};

export type OrderStatus =
  | 'PENDING'
  | 'IN_PREPARATION'
  | 'READY'
  | 'PAID'
  | 'CANCELED';

export type OrderDoc = {
  id: string;
  customerName: string;
  status: OrderStatus;
  subtotalCOP: number;
  orderDate: string;
  createdAt?: unknown;
  items: {
    productId: string;
    nameSnapshot: string;
    unitPriceCOPSnapshot: number;
    quantity: number;
    lineTotalCOP: number;
  }[];
};

export type BusinessConfig = {
  name: string;
  address: string;
  hours: string;
  socials: string[];
};
