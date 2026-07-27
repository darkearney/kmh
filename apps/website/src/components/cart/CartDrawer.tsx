"use client";

import { useEffect } from "react";
import { useCart } from "./CartProvider";

export default function CartDrawer() {
  const { cart, isOpen, isLoading, closeCart, updateQuantity, removeFromCart } =
    useCart();

  // Lock body scroll when open
  useEffect(() => {
    if (isOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  // Close on Escape
  useEffect(() => {
    function handleEscape(e: KeyboardEvent) {
      if (e.key === "Escape") closeCart();
    }
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [closeCart]);

  if (!isOpen) return null;

  const lines = cart?.lines.edges.map((e) => e.node) || [];
  const subtotal = cart?.cost.subtotalAmount;
  const formattedSubtotal = subtotal
    ? new Intl.NumberFormat("en-IE", {
        style: "currency",
        currency: subtotal.currencyCode,
      }).format(parseFloat(subtotal.amount))
    : "€0.00";

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/40 z-50"
        onClick={closeCart}
      />

      {/* Drawer */}
      <div className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-white z-50 shadow-xl flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
          <h2 className="text-lg font-semibold text-navy">
            Cart {cart?.totalQuantity ? `(${cart.totalQuantity})` : ""}
          </h2>
          <button
            onClick={closeCart}
            className="w-8 h-8 flex items-center justify-center text-slate-400 hover:text-navy transition-colors cursor-pointer"
            aria-label="Close cart"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Cart items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {lines.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-slate-400">Your cart is empty</p>
              <button
                onClick={closeCart}
                className="mt-4 text-sm text-navy font-medium hover:text-amber-dark transition-colors cursor-pointer"
              >
                Continue browsing
              </button>
            </div>
          ) : (
            <ul className="space-y-4">
              {lines.map((line) => {
                const image = line.merchandise.product.images.edges[0]?.node;
                const price = new Intl.NumberFormat("en-IE", {
                  style: "currency",
                  currency: line.merchandise.price.currencyCode,
                }).format(parseFloat(line.merchandise.price.amount));

                return (
                  <li key={line.id} className="flex gap-4 py-4 border-b border-slate-100">
                    {/* Image */}
                    {image ? (
                      <img
                        src={image.url}
                        alt={image.altText || line.merchandise.product.title}
                        className="w-16 h-16 rounded object-contain bg-slate-50 flex-shrink-0"
                      />
                    ) : (
                      <div className="w-16 h-16 rounded bg-slate-100 flex-shrink-0" />
                    )}

                    {/* Details */}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-navy truncate">
                        {line.merchandise.product.title}
                      </p>
                      {line.merchandise.title !== "Default Title" && (
                        <p className="text-xs text-slate-400">{line.merchandise.title}</p>
                      )}
                      <p className="text-sm font-semibold text-navy mt-1">{price}</p>

                      {/* Quantity controls */}
                      <div className="flex items-center gap-2 mt-2">
                        <button
                          onClick={() =>
                            line.quantity === 1
                              ? removeFromCart(line.id)
                              : updateQuantity(line.id, line.quantity - 1)
                          }
                          disabled={isLoading}
                          className="w-7 h-7 flex items-center justify-center border border-slate-200 rounded text-slate-500 hover:border-navy hover:text-navy transition-colors disabled:opacity-50 cursor-pointer"
                        >
                          −
                        </button>
                        <span className="text-sm font-medium text-navy w-6 text-center">
                          {line.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(line.id, line.quantity + 1)}
                          disabled={isLoading}
                          className="w-7 h-7 flex items-center justify-center border border-slate-200 rounded text-slate-500 hover:border-navy hover:text-navy transition-colors disabled:opacity-50 cursor-pointer"
                        >
                          +
                        </button>
                        <button
                          onClick={() => removeFromCart(line.id)}
                          disabled={isLoading}
                          className="ml-auto text-xs text-slate-400 hover:text-error transition-colors disabled:opacity-50 cursor-pointer"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Footer */}
        {lines.length > 0 && (
          <div className="border-t border-slate-200 px-6 py-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-600">Subtotal</span>
              <span className="text-lg font-bold text-navy">{formattedSubtotal}</span>
            </div>
            <p className="text-xs text-slate-400">Shipping and VAT calculated at checkout</p>
            <a
              href={cart?.checkoutUrl}
              className="flex items-center justify-center w-full px-6 py-3 bg-amber text-navy text-sm font-semibold rounded-lg hover:bg-amber-light active:bg-amber-dark transition-colors duration-150"
            >
              Proceed to Checkout
            </a>
            <button
              onClick={closeCart}
              className="w-full text-center text-sm text-slate-500 hover:text-navy transition-colors cursor-pointer"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </>
  );
}