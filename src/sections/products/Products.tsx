"use client";

import ProductCard from "@/components/products/ProductCard";
import { products } from "@/data/products";

interface ProductsProps {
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

export default function Products({
  getQuantity,
  onIncrease,
  onDecrease,
}: ProductsProps) {
  return (
    <section
      id="products"
      className="relative overflow-hidden border-y border-gray-100 bg-gray-50 py-16 md:py-24"
    >
      {/* Decorative Background */}
      <div className="pointer-events-none absolute -left-24 top-20 h-64 w-64 rounded-full bg-red-100/50 blur-3xl" />

      <div className="pointer-events-none absolute -right-24 bottom-20 h-72 w-72 rounded-full bg-red-100/40 blur-3xl" />

      <div className="container relative">
        {/* Section Header */}
        <div className="mx-auto mb-10 max-w-2xl text-center md:mb-14">
          <span className="inline-flex items-center rounded-full border border-red-100 bg-red-50 px-4 py-2 text-xs font-bold uppercase tracking-wider text-red-600">
            Coca-Cola Products
          </span>

          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-gray-900 md:text-5xl">
            Choose What You Need
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-gray-500 md:text-base">
            Select the size and quantity required for your
            shop. Your selected items will appear in the
            order summary below.
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:gap-7">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              getQuantity={getQuantity}
              onIncrease={onIncrease}
              onDecrease={onDecrease}
            />
          ))}
        </div>

        {/* Small Helper Text */}
        <div className="mx-auto mt-10 max-w-xl text-center">
          <p className="text-xs leading-5 text-gray-400">
            Select quantities for the products you need.
            You can review your complete order before sending
            it on WhatsApp.
          </p>
        </div>
      </div>
    </section>
  );
}