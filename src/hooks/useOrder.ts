"use client";

import { useState } from "react";

export interface OrderItem {
  productId: number;
  productName: string;
  size: string;
  unit: "Bottle" | "Crate";
  quantity: number;
}

export function useOrder() {
  const [orders, setOrders] = useState<OrderItem[]>([]);

  const increaseQuantity = (
    productId: number,
    productName: string,
    size: string,
    unit: "Bottle" | "Crate"
  ) => {
    setOrders((prev) => {
      const existing = prev.find(
        (item) =>
          item.productId === productId &&
          item.size === size &&
          item.unit === unit
      );

      if (existing) {
        return prev.map((item) =>
          item.productId === productId &&
          item.size === size &&
          item.unit === unit
            ? {
                ...item,
                quantity: item.quantity + 1,
              }
            : item
        );
      }

      return [
        ...prev,
        {
          productId,
          productName,
          size,
          unit,
          quantity: 1,
        },
      ];
    });
  };

  const decreaseQuantity = (
    productId: number,
    size: string,
    unit: "Bottle" | "Crate"
  ) => {
    setOrders((prev) =>
      prev
        .map((item) =>
          item.productId === productId &&
          item.size === size &&
          item.unit === unit
            ? {
                ...item,
                quantity: item.quantity - 1,
              }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const getQuantity = (
    productId: number,
    size: string,
    unit: "Bottle" | "Crate"
  ) => {
    const item = orders.find(
      (item) =>
        item.productId === productId &&
        item.size === size &&
        item.unit === unit
    );

    return item?.quantity ?? 0;
  };

  const getTotalItems = () => {
    return orders.reduce(
      (total, item) => total + item.quantity,
      0
    );
  };

  const clearOrder = () => {
    setOrders([]);
  };

  return {
    orders,
    increaseQuantity,
    decreaseQuantity,
    getQuantity,
    getTotalItems,
    clearOrder,
  };
}