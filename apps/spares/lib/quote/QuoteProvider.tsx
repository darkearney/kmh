"use client";

// apps/spares/lib/quote/QuoteProvider.tsx
//
// Holds the accumulated quote list across the whole browsing session —
// a customer adding a pinch valve on one page and a mixer on another
// should end up with both in the same list. Persisted to localStorage so
// it survives a refresh or a new tab, cleared only on explicit submit or
// manual removal.
//
// This is intentionally NOT a cart: no price totals, no checkout, no
// inventory reservation. It's a structured list of what to ask KMH to
// quote, including delivery details for manual shipping calculation.

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export interface QuoteLine {
  /** stable id for React keys / removal — not a Shopify id, just handle+sku */
  id: string;
  productHandle: string;
  productTitle: string;
  variantTitle: string;
  sku: string;
  quantity: number;
}

interface QuoteContextValue {
  lines: QuoteLine[];
  addLine: (line: Omit<QuoteLine, "id">) => void;
  removeLine: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clear: () => void;
  count: number; // total line items, for a header badge
}

const QuoteContext = createContext<QuoteContextValue | null>(null);

const STORAGE_KEY = "kmh-spares-quote";

export function QuoteProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<QuoteLine[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored) setLines(JSON.parse(stored));
    } catch {
      // corrupted or inaccessible storage — start empty rather than crash
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
  }, [lines, hydrated]);

  function addLine(line: Omit<QuoteLine, "id">) {
    const id = `${line.productHandle}__${line.sku}`;
    setLines((prev) => {
      const existing = prev.find((l) => l.id === id);
      if (existing) {
        return prev.map((l) =>
          l.id === id ? { ...l, quantity: l.quantity + line.quantity } : l
        );
      }
      return [...prev, { ...line, id }];
    });
  }

  function removeLine(id: string) {
    setLines((prev) => prev.filter((l) => l.id !== id));
  }

  function updateQuantity(id: string, quantity: number) {
    if (quantity < 1) return;
    setLines((prev) =>
      prev.map((l) => (l.id === id ? { ...l, quantity } : l))
    );
  }

  function clear() {
    setLines([]);
  }

  return (
    <QuoteContext.Provider
      value={{
        lines,
        addLine,
        removeLine,
        updateQuantity,
        clear,
        count: lines.length,
      }}
    >
      {children}
    </QuoteContext.Provider>
  );
}

export function useQuote() {
  const ctx = useContext(QuoteContext);
  if (!ctx) {
    throw new Error("useQuote must be used inside <QuoteProvider>");
  }
  return ctx;
}