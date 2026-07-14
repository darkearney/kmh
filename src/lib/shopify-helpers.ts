import { getCollectionByHandle, type ShopifyProduct } from "./shopify";
import { collectionHandleMap } from "./shopify-collections";

/**
 * Fetches products for a spares page slug.
 * Handles single collection handles and merged multi-collection handles
 * (e.g. "mixers-aeration" pulls from both "mixers" and "aeration").
 */
export async function getProductsForSlug(slug: string): Promise<ShopifyProduct[]> {
  const handles = collectionHandleMap[slug];

  if (!handles) {
    console.warn(`[Shopify] No collection handle mapped for slug "${slug}"`);
    return [];
  }

  // Single collection
  if (typeof handles === "string") {
    try {
      const collection = await getCollectionByHandle(handles);
      return collection?.products || [];
    } catch (error) {
      console.error(`[Shopify] Failed to fetch collection "${handles}":`, error);
      return [];
    }
  }

  // Multiple collections — merge products
  const allProducts: ShopifyProduct[] = [];

  for (const handle of handles) {
    try {
      const collection = await getCollectionByHandle(handle);
      if (collection?.products) {
        allProducts.push(...collection.products);
      }
    } catch (error) {
      console.error(`[Shopify] Failed to fetch collection "${handle}":`, error);
    }
  }

  // Deduplicate by product ID
  const seen = new Set<string>();
  return allProducts.filter((product) => {
    if (seen.has(product.id)) return false;
    seen.add(product.id);
    return true;
  });
}