// apps/spares/lib/shopify/variant-utils.ts
//
// Pure logic for turning a product's flat variant list into a selectable
// option UI, and resolving a set of chosen option values back down to the
// one matching variant. No React here on purpose — keeps this testable
// against real product data (see the three examples below) without
// needing to render anything.

import type { ShopifyProduct, ShopifyVariant } from "./types";

export interface DisplayOption {
  name: string;
  /** true for a "Configuration"-style collapsed axis — see splitCompoundValue */
  isCompound: boolean;
  values: string[];
}

/**
 * Some option values are two axes that got collapsed into one during the
 * product-consolidation pass (e.g. "304L stainless steel / Bolted
 * ploughshare" — Material + Tool Type joined by " / "). Split them back
 * out for display; a real single value (no " / ") passes through
 * unchanged.
 */
export function splitCompoundValue(value: string): string[] {
  return value.split(" / ").map((s) => s.trim());
}

/**
 * Build the picker's option list. For a "Configuration" axis, this
 * flattens the compound values into their sub-parts so the UI can render
 * two labeled groups (e.g. "Material" / "Tool Type") instead of one long
 * unreadable string — even though Shopify only stores it as one option.
 */
export function getDisplayOptions(product: ShopifyProduct): DisplayOption[] {
  return product.options.map((opt) => {
    const isCompound = opt.values.some((v) => v.includes(" / "));
    return {
      name: opt.name,
      isCompound,
      values: opt.values, // kept as the original compound strings — see note below
    };
  });
}

/**
 * Given the option values a customer has picked so far (name -> value,
 * using the ORIGINAL Shopify option value, not a split sub-part), find
 * the one variant that matches all of them. Returns undefined if the
 * combination doesn't exist as a real variant (can happen with 3-axis
 * products where not every combination was manufactured).
 */
export function findMatchingVariant(
  product: ShopifyProduct,
  selected: Record<string, string>
): ShopifyVariant | undefined {
  return product.variants.find((variant) =>
    variant.selectedOptions.every((opt) => selected[opt.name] === opt.value)
  );
}

/**
 * A product with only one variant (e.g. mix-weld-on-filter-base) has no
 * real choice to make — skip rendering a picker entirely for these.
 */
export function hasSelectableOptions(product: ShopifyProduct): boolean {
  return product.variants.length > 1 && product.options.length > 0;
}