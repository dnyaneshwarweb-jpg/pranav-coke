"use client";

import { CheckCircle2, Package, ShoppingBag } from "lucide-react";
import type { OrderItem } from "@/hooks/useOrder";

interface OrderSummaryProps {
  orders: OrderItem[];
}

export default function OrderSummary({
  orders,
}: OrderSummaryProps) {
  const totalItems = orders.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <div
      id="order-summary"
      className="mx-auto max-w-4xl rounded-3xl border border-gray-200 bg-white p-5 shadow-sm md:p-7"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <ShoppingBag
              size={22}
              className="text-red-600"
            />

            <h2 className="text-2xl font-extrabold text-gray-900 md:text-3xl">
              Your Order
            </h2>
          </div>

          <p className="mt-2 text-sm text-gray-500">
            Review your selected products before sending.
          </p>
        </div>

        {totalItems > 0 && (
          <div className="shrink-0 rounded-full bg-red-50 px-3 py-1.5 text-xs font-bold text-red-600">
            {totalItems}{" "}
            {totalItems === 1 ? "Item" : "Items"}
          </div>
        )}
      </div>

      {/* Empty */}
      {orders.length === 0 ? (
        <div className="mt-7 rounded-2xl border border-dashed border-gray-300 bg-gray-50 px-5 py-10 text-center">
          <Package
            size={40}
            className="mx-auto text-gray-400"
          />

          <h3 className="mt-4 font-bold text-gray-800">
            Your order is empty
          </h3>

          <p className="mx-auto mt-1 max-w-sm text-sm leading-6 text-gray-500">
            Select the products and quantities you need
            from the section above.
          </p>
        </div>
      ) : (
        <>
          {/* Items */}
          <div className="mt-7 space-y-3">
            {orders.map((item) => (
              <div
                key={`${item.productId}-${item.size}-${item.unit}`}
                className="flex items-center justify-between gap-4 rounded-2xl border border-gray-100 bg-gray-50 p-4"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-lg shadow-sm">
                    {item.productId === 1
                      ? "🥤"
                      : item.productId === 2
                        ? "🥤"
                        : item.productId === 3
                          ? "🥤"
                          : item.productId === 4
                            ? "🍊"
                            : item.productId === 5
                              ? "🍋"
                              : item.productId === 6
                                ? "🥭"
                                : "💧"}
                  </div>

                  <div className="min-w-0">
                    <h3 className="truncate font-bold text-gray-900">
                      {item.productName}
                    </h3>

                    <p className="mt-0.5 text-xs text-gray-500">
                      {item.size} • {item.unit}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-1 rounded-xl bg-white px-3 py-2 text-sm font-extrabold text-gray-900 shadow-sm">
                  × {item.quantity}
                </div>
              </div>
            ))}
          </div>

          {/* Total */}
          <div className="mt-6 flex items-center justify-between rounded-2xl bg-gray-950 px-5 py-4 text-white">
            <div className="flex items-center gap-2">
              <CheckCircle2 size={19} />

              <span className="text-sm font-semibold">
                Total Quantity
              </span>
            </div>

            <span className="text-xl font-extrabold">
              {totalItems}
            </span>
          </div>
        </>
      )}
    </div>
  );
}