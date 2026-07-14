import type { ShopifyProduct } from "./shopify";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://kearneymaterialhandling.com";

export function getProductListSchema(products: ShopifyProduct[], collectionPath: string) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Spare Parts",
    url: `${SITE_URL}${collectionPath}`,
    numberOfItems: products.length,
    itemListElement: products.map((product, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Product",
        name: product.title,
        description: product.description,
        url: `${SITE_URL}${collectionPath}`,
        brand: {
          "@type": "Brand",
          name: product.vendor || "MIX srl",
        },
        offers: {
          "@type": "Offer",
          price: product.priceRange.minVariantPrice.amount,
          priceCurrency: product.priceRange.minVariantPrice.currencyCode,
          availability: product.availableForSale
            ? "https://schema.org/InStock"
            : "https://schema.org/OutOfStock",
          seller: {
            "@type": "Organization",
            name: "Kearney Material Handling",
          },
        },
        ...(product.images.edges[0]?.node?.url
          ? { image: product.images.edges[0].node.url }
          : {}),
      },
    })),
  };
}