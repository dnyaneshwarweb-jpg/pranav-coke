"use client";

import { Package } from "lucide-react";

import QuantitySelector from "./QuantitySelector";
import type { Product } from "@/types/product";

interface ProductCardProps {
  product: Product;

  getQuantity: (
    productId: number,
    size: string,
    unit: "Bottle" | "Crate"
  ) => number;

  onIncrease: (
    productId: number,
    productName: string,
    size: string,
    unit: "Bottle" | "Crate"
  ) => void;

  onDecrease: (
    productId: number,
    size: string,
    unit: "Bottle" | "Crate"
  ) => void;
}

export default function ProductCard({
  product,
  getQuantity,
  onIncrease,
  onDecrease,
}: ProductCardProps) {
  return (
    <article className="group overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      {/* Product Emoji */}
      <div className="relative flex h-40 items-center justify-center overflow-hidden bg-gradient-to-br from-red-50 via-white to-gray-50">
        <div className="absolute left-1/2 top-1/2 h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-100/60 blur-2xl" />

        <div className="relative z-10 flex h-24 w-24 items-center justify-center rounded-[28px] border border-white bg-white text-6xl shadow-lg transition duration-500 group-hover:scale-110">
          <span
            role="img"
            aria-label={product.name}
          >
            {product.emoji}
          </span>
        </div>
      </div>

      {/* Product Content */}
      <div className="p-5 md:p-6">
        {/* Product Title */}
        <div className="mb-5 flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h3 className="text-xl font-extrabold text-gray-900 md:text-2xl">
              {product.name}
            </h3>

            <p className="mt-1 text-sm leading-5 text-gray-500">
              {product.description ||
                "Coca-Cola wholesale supply"}
            </p>
          </div>

          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600">
            <Package size={19} />
          </div>
        </div>

        {/* Product Sizes */}
        <div className="space-y-3">
          {product.sizes.map((item) => {
            const quantity = getQuantity(
              product.id,
              item.size,
              item.unit
            );

            return (
              <div
                key={`${product.id}-${item.size}-${item.unit}`}
                className={`flex items-center justify-between gap-3 rounded-2xl border p-3 transition duration-200 ${
                  quantity > 0
                    ? "border-red-200 bg-red-50/70"
                    : "border-gray-100 bg-gray-50"
                }`}
              >
                {/* Size & Unit */}
                <div className="min-w-0">
                  <p className="font-bold text-gray-900">
                    {item.size}
                  </p>

                  <p className="mt-0.5 text-xs font-medium text-gray-500">
                    {item.unit}
                  </p>
                </div>

                {/* Quantity */}
                <QuantitySelector
                  quantity={quantity}
                  onIncrease={() =>
                    onIncrease(
                      product.id,
                      product.name,
                      item.size,
                      item.unit
                    )
                  }
                  onDecrease={() =>
                    onDecrease(
                      product.id,
                      item.size,
                      item.unit
                    )
                  }
                />
              </div>
            );
          })}
        </div>
      </div>
    </article>
  );
}