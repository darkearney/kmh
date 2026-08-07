// apps/spares/lib/shopify/adapters.ts
//
// Converts the raw Storefront API shape (ShopifyProductSummary) into the
// `Product` view-model your existing ProductCard component expects.
// Keeps the data layer honestly Shopify-shaped and the adapter as the one
// place that knows how to translate it for this specific UI component —
// if ProductCard's props ever change, this is the only file that needs
// updating, not the query layer.

import type { Product } from "@/app/components/product/ProductCard";
import type { ShopifyProductSummary } from "./types";

/**
 * Quote-only scope: every product maps to purchaseMode "quote" regardless
 * of its pricingModel metafield. Revisit this mapping when live pricing
 * (buy/enquire) is switched on — that's the one line that changes.
 */
export function toProductCardModel(
  summary: ShopifyProductSummary,
  representativeSku: string
): Product {
  return {
    handle: summary.handle,
    brand: summary.vendor,
    name: summary.title,
    sku: representativeSku,
    purchaseMode: "quote",
    href: `/products/${summary.handle}`,
    // price and inStock intentionally omitted — unused by the "quote" footer
  };
}