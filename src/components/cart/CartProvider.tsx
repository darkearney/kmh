"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  type ReactNode,
} from "react";
import type { ShopifyCart } from "@/lib/shopify";

interface CartContextValue {
  cart: ShopifyCart | null;
  isOpen: boolean;
  isLoading: boolean;
  openCart: () => void;
  closeCart: () => void;
  addToCart: (variantId: string, quantity?: number) => Promise<void>;
  updateQuantity: (lineId: string, quantity: number) => Promise<void>;
  removeFromCart: (lineId: string) => Promise<void>;
}

const CartContext = createContext<CartContextValue | null>(null);

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}

const CART_ID_KEY = "kmh-cart-id";

export default function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<ShopifyCart | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Restore cart from storage on mount
  useEffect(() => {
    const cartId = sessionStorage.getItem(CART_ID_KEY);
    if (cartId) {
      fetch("/api/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "get", cartId }),
      })
        .then((res) => res.json())
        .then((data) => {
          if (data.cart) setCart(data.cart);
          else sessionStorage.removeItem(CART_ID_KEY);
        })
        .catch(() => sessionStorage.removeItem(CART_ID_KEY));
    }
  }, []);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const addToCart = useCallback(
    async (variantId: string, quantity = 1) => {
      setIsLoading(true);
      try {
        const res = await fetch("/api/cart", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: cart ? "add" : "create",
            cartId: cart?.id,
            lines: [{ merchandiseId: variantId, quantity }],
          }),
        });
        const data = await res.json();
        if (data.cart) {
          setCart(data.cart);
          sessionStorage.setItem(CART_ID_KEY, data.cart.id);
          setIsOpen(true);
        }
      } catch (error) {
        console.error("Failed to add to cart:", error);
      } finally {
        setIsLoading(false);
      }
    },
    [cart]
  );

  const updateQuantity = useCallback(
    async (lineId: string, quantity: number) => {
      if (!cart) return;
      setIsLoading(true);
      try {
        const res = await fetch("/api/cart", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: "update",
            cartId: cart.id,
            lines: [{ id: lineId, quantity }],
          }),
        });
        const data = await res.json();
        if (data.cart) setCart(data.cart);
      } catch (error) {
        console.error("Failed to update cart:", error);
      } finally {
        setIsLoading(false);
      }
    },
    [cart]
  );

  const removeFromCart = useCallback(
    async (lineId: string) => {
      if (!cart) return;
      setIsLoading(true);
      try {
        const res = await fetch("/api/cart", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: "remove",
            cartId: cart.id,
            lineIds: [lineId],
          }),
        });
        const data = await res.json();
        if (data.cart) setCart(data.cart);
      } catch (error) {
        console.error("Failed to remove from cart:", error);
      } finally {
        setIsLoading(false);
      }
    },
    [cart]
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        isOpen,
        isLoading,
        openCart,
        closeCart,
        addToCart,
        updateQuantity,
        removeFromCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}