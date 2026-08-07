// apps/spares/lib/shopify/types.ts
//
// Scoped deliberately to the quote-only flow: no cart, no checkout, no
// availableForSale/shipping fields. Every product on the site routes into
// the existing QuoteProvider regardless of its `pricingModel` metafield —
// that field is kept here for future use (to eventually branch into
// Add to Cart) but isn't acted on yet.

/** One buyable line: a specific combination of the product's options. */
export interface ShopifyVariant {
  id: string;            // Shopify GID, e.g. "gid://shopify/ProductVariant/..."
  sku: string;            // e.g. "SUF100AC010" — what actually goes in the quote request
  title: string;          // Shopify's auto-generated variant title, e.g. "Box of 10"
  selectedOptions: {
    name: string;         // e.g. "Size", "Material", "Pack Quantity"
    value: string;        // e.g. "DN250", "AISI 304", "Box of 100"
  }[];
  weightGrams: number | null;
}

/**
 * A single Option axis and every value it can take across this product's
 * variants — this is what drives the dropdown/chip picker UI. Derived from
 * the variant list, not fetched separately.
 */
export interface ShopifyOption {
  name: string;           // "Size" | "Material" | "Pack Quantity" | ... (product-specific)
  values: string[];       // every distinct value present across this product's variants
}

/** The four KMH-specific metafields carried by every product. */
export interface KmhMetafields {
  categoryGroup: string | null;   // "silo-valves" | "filters" | "monitoring-safety" | "accessories" | "aeration" | "mixers" | "rubber-sleeves-conveying"
  pricingModel: "Live Price" | "Quote" | null; // not branched on yet — see note above
  industry: string[] | null;      // split from the semicolon-separated raw value at fetch time
  sourceBrand: "MIX" | "WAM" | "KMH" | null;
}

export interface ShopifyProduct {
  id: string;
  handle: string;          // matches "URL handle" from the import — the routing key
  title: string;
  descriptionHtml: string;
  vendor: string;          // "MIX srl" | "WAM / WAMGROUP" | "KMH Spares"
  productType: string;     // e.g. "Butterfly Valves" — human-readable Type field
  tags: string[];
  options: ShopifyOption[];
  variants: ShopifyVariant[];
  metafields: KmhMetafields;
  featuredImage: { url: string; altText: string | null } | null;
}

/** Slimmer shape for collection grids — no need for full variant/option detail there. */
export interface ShopifyProductSummary {
  id: string;
  handle: string;
  title: string;
  vendor: string;
  variantCount: number;
  featuredImage: { url: string; altText: string | null } | null;
  metafields: Pick<KmhMetafields, "categoryGroup" | "sourceBrand" | "industry">;
}

export interface ShopifyCollection {
  id: string;
  handle: string;
  title: string;
  descriptionHtml: string;
  products: ShopifyProductSummary[];
}

/**
 * What actually gets added to a quote — deliberately small and decoupled
 * from the full ShopifyProduct shape, matching the existing
 * QuoteProvider/hubspot-quote.ts line-item interface. Build this from a
 * ShopifyProduct + a chosen ShopifyVariant at the point of "Add to Quote".
 */
export interface QuoteLineInput {
  productHandle: string;
  productTitle: string;
  variantTitle: string;
  sku: string;
  quantity: number;
}