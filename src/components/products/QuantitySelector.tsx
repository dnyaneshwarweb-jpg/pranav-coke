"use client";

import { Minus, Plus } from "lucide-react";

interface QuantitySelectorProps {
  quantity: number;
  onIncrease: () => void;
  onDecrease: () => void;
}

export default function QuantitySelector({
  quantity,
  onIncrease,
  onDecrease,
}: QuantitySelectorProps) {
  return (
    <div className="flex items-center rounded-xl border border-gray-200 bg-white p-1 shadow-sm">
      {/* Minus */}
      <button
        type="button"
        onClick={onDecrease}
        disabled={quantity === 0}
        aria-label="Decrease quantity"
        className="flex h-9 w-9 items-center justify-center rounded-lg text-gray-600 transition hover:bg-gray-100 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-30"
      >
        <Minus size={17} strokeWidth={2.5} />
      </button>

      {/* Quantity */}
      <span
        aria-live="polite"
        className="flex min-w-[36px] items-center justify-center px-1 text-sm font-extrabold text-gray-900"
      >
        {quantity}
      </span>

      {/* Plus */}
      <button
        type="button"
        onClick={onIncrease}
        aria-label="Increase quantity"
        className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-600 text-white shadow-sm transition hover:bg-red-700 active:scale-95"
      >
        <Plus size={17} strokeWidth={2.5} />
      </button>
    </div>
  );
}