"use client";

import {
  ArrowRight,
  ShoppingBag,
} from "lucide-react";

interface StickyOrderBarProps {
  totalItems: number;
  onOrderClick: () => void;
}

export default function StickyOrderBar({
  totalItems,
  onOrderClick,
}: StickyOrderBarProps) {
  const scrollToSummary = () => {
    document
      .getElementById("order-summary")
      ?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
  };

  if (totalItems === 0) {
    return null;
  }

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 px-3 pb-3 sm:px-4 sm:pb-4">
      <div className="mx-auto max-w-3xl">
        <div className="flex items-center gap-3 rounded-2xl border border-gray-200 bg-white/95 p-3 shadow-2xl backdrop-blur-md sm:p-4">
          {/* Order Info */}
          <button
            type="button"
            onClick={scrollToSummary}
            className="flex min-w-0 flex-1 items-center gap-3 text-left"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600">
              <ShoppingBag size={21} />
            </div>

            <div className="min-w-0">
              <p className="truncate text-sm font-extrabold text-gray-900">
                {totalItems}{" "}
                {totalItems === 1 ? "Item" : "Items"} Selected
              </p>

              <p className="mt-0.5 text-xs text-gray-500">
                Tap to review your order
              </p>
            </div>
          </button>

          {/* Send Order */}
          <button
            type="button"
            onClick={onOrderClick}
            className="flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-green-500 px-4 text-sm font-extrabold text-white shadow-sm transition duration-200 hover:bg-green-600 active:scale-95 sm:px-5"
          >
            <span className="hidden sm:inline">
              Send Order
            </span>

            <span className="sm:hidden">
              Order
            </span>

            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}