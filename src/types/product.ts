export type UnitType = "Bottle" | "Crate";

export interface ProductSize {
  size: string;
  unit: UnitType;
}

export interface Product {
  id: number;
  name: string;
  emoji: string;
  description?: string;
  sizes: ProductSize[];
}

export interface SelectedOrder {
  productId: number;
  productName: string;
  size: string;
  unit: UnitType;
  quantity: number;
}