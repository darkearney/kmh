"use client";

import { useState } from "react";
import { useCart } from "@/components/cart";

interface AddToCartButtonProps {
  variantId: string;
  available: boolean;
}

export default function AddToCartButton({
  variantId,
  available,
}: AddToCartButtonProps) {
  const { addToCart, isLoading } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);

  async function handleAdd() {
    if (!available || !variantId) return;
    setAdding(true);
    await addToCart(variantId, quantity);
    setAdding(false);
  }

  return (
    <div className="flex flex-col sm:flex-row gap-3">
      {/* Quantity selector */}
      <div className="flex items-center border border-slate-200 rounded-lg">
        <button
          onClick={() => setQuantity(Math.max(1, quantity - 1))}
          className="w-10 h-12 flex items-center justify-center text-slate-500 hover:text-navy transition-colors cursor-pointer"
          aria-label="Decrease quantity"
        >
          −
        </button>
        <input
          type="number"
          min={1}
          value={quantity}
          onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
          className="w-14 h-12 text-center text-sm font-medium text-navy border-x border-slate-200 focus:outline-none"
        />
        <button
          onClick={() => setQuantity(quantity + 1)}
          className="w-10 h-12 flex items-center justify-center text-slate-500 hover:text-navy transition-colors cursor-pointer"
          aria-label="Increase quantity"
        >
          +
        </button>
      </div>

      {/* Add to cart button */}
      <button
        onClick={handleAdd}
        disabled={!available || adding || isLoading}
        className="flex-1 px-8 py-3 bg-amber text-navy text-sm font-semibold rounded-lg hover:bg-amber-light active:bg-amber-dark disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-150 cursor-pointer"
      >
        {adding
          ? "Adding..."
          : available
            ? `Add to Cart${quantity > 1 ? ` (${quantity})` : ""}`
            : "Out of Stock"}
      </button>
    </div>
  );
}