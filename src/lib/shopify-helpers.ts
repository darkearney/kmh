import { getCollectionByHandle, type ShopifyProduct } from "./shopify";
import { collectionHandleMap } from "./shopify-collections";

/**
 * Fetches products for a spares page slug.
 */
export async function getProductsForSlug(slug: string): Promise<ShopifyProduct[]> {
  const handle = collectionHandleMap[slug];

  if (!handle) {
    console.warn(`[Shopify] No collection handle mapped for slug "${slug}"`);
    return [];
  }

  try {
    const collection = await getCollectionByHandle(handle);
    return collection?.products || [];
  } catch (error) {
    console.error(`[Shopify] Failed to fetch collection "${handle}":`, error);
    return [];
  }
}