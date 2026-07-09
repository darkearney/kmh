/**
 * Shopify Storefront API — Data Fetching Layer
 *
 * Connects to the existing KMH Spares Shopify store via Storefront API.
 * Products and collections are fetched at build time with ISR.
 * Cart and checkout operations happen client-side.
 *
 * Setup required on Shopify:
 * 1. Create a custom app (Settings → Apps → Develop apps)
 * 2. Enable Storefront API with scopes:
 *    - unauthenticated_read_product_listings
 *    - unauthenticated_read_product_inventory
 *    - unauthenticated_read_checkouts
 *    - unauthenticated_write_checkouts
 * 3. Copy the Storefront access token to .env.local
 */

const SHOPIFY_DOMAIN =
  process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN || "kmhspares.myshopify.com";
const SHOPIFY_TOKEN =
  process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN || "";

const STOREFRONT_URL = `https://${SHOPIFY_DOMAIN}/api/2024-10/graphql.json`;

// Default revalidation — products don't change as often as content
export const SHOPIFY_REVALIDATE = 300; // 5 minutes

/**
 * Base GraphQL fetch wrapper for Shopify Storefront API
 */
async function shopifyFetch<T>(
  query: string,
  variables: Record<string, unknown> = {},
  revalidate = SHOPIFY_REVALIDATE
): Promise<T> {
  const res = await fetch(STOREFRONT_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Shopify-Storefront-Access-Token": SHOPIFY_TOKEN,
    },
    body: JSON.stringify({ query, variables }),
    next: { revalidate },
  });

  if (!res.ok) {
    throw new Error(`Shopify API error: ${res.status} ${res.statusText}`);
  }

  const json = await res.json();

  if (json.errors) {
    throw new Error(
      `Shopify GraphQL error: ${json.errors.map((e: { message: string }) => e.message).join(", ")}`
    );
  }

  return json.data;
}

// ============================================
// Product Queries
// ============================================

const PRODUCT_FRAGMENT = `
  fragment ProductFields on Product {
    id
    title
    handle
    description
    descriptionHtml
    availableForSale
    productType
    vendor
    tags
    priceRange {
      minVariantPrice {
        amount
        currencyCode
      }
      maxVariantPrice {
        amount
        currencyCode
      }
    }
    images(first: 5) {
      edges {
        node {
          url
          altText
          width
          height
        }
      }
    }
    variants(first: 10) {
      edges {
        node {
          id
          title
          availableForSale
          price {
            amount
            currencyCode
          }
          selectedOptions {
            name
            value
          }
        }
      }
    }
  }
`;

/**
 * Fetch all products
 */
export async function getProducts(first = 50) {
  const data = await shopifyFetch<{
    products: { edges: { node: ShopifyProduct }[] };
  }>(
    `
    ${PRODUCT_FRAGMENT}
    query GetProducts($first: Int!) {
      products(first: $first, sortKey: TITLE) {
        edges {
          node {
            ...ProductFields
          }
        }
      }
    }
    `,
    { first }
  );

  return data.products.edges.map((edge) => edge.node);
}

/**
 * Fetch a single product by handle (slug)
 */
export async function getProductByHandle(handle: string) {
  const data = await shopifyFetch<{ productByHandle: ShopifyProduct | null }>(
    `
    ${PRODUCT_FRAGMENT}
    query GetProduct($handle: String!) {
      productByHandle(handle: $handle) {
        ...ProductFields
      }
    }
    `,
    { handle }
  );

  return data.productByHandle;
}

/**
 * Fetch products in a collection by handle
 */
export async function getCollectionByHandle(handle: string) {
  const data = await shopifyFetch<{
    collectionByHandle: ShopifyCollection | null;
  }>(
    `
    ${PRODUCT_FRAGMENT}
    query GetCollection($handle: String!) {
      collectionByHandle(handle: $handle) {
        id
        title
        handle
        description
        descriptionHtml
        image {
          url
          altText
          width
          height
        }
        products(first: 50, sortKey: TITLE) {
          edges {
            node {
              ...ProductFields
            }
          }
        }
      }
    }
    `,
    { handle }
  );

  if (!data.collectionByHandle) return null;

  return {
    ...data.collectionByHandle,
    products: data.collectionByHandle.products.edges.map((edge) => edge.node),
  };
}

/**
 * Fetch all collections
 */
export async function getCollections() {
  const data = await shopifyFetch<{
    collections: { edges: { node: ShopifyCollectionSummary }[] };
  }>(`
    query GetCollections {
      collections(first: 20, sortKey: TITLE) {
        edges {
          node {
            id
            title
            handle
            description
            image {
              url
              altText
              width
              height
            }
            productsCount: products(first: 0) {
              edges {
                node {
                  id
                }
              }
            }
          }
        }
      }
    }
  `);

  return data.collections.edges.map((edge) => edge.node);
}

// ============================================
// Cart / Checkout (client-side operations)
// ============================================

/**
 * Create a new checkout
 */
export async function createCheckout(
  lineItems: { variantId: string; quantity: number }[]
) {
  const data = await shopifyFetch<{
    checkoutCreate: {
      checkout: { id: string; webUrl: string };
      checkoutUserErrors: { message: string }[];
    };
  }>(
    `
    mutation CheckoutCreate($lineItems: [CheckoutLineItemInput!]!) {
      checkoutCreate(input: { lineItems: $lineItems }) {
        checkout {
          id
          webUrl
        }
        checkoutUserErrors {
          message
        }
      }
    }
    `,
    { lineItems },
    0 // no cache for mutations
  );

  if (data.checkoutCreate.checkoutUserErrors.length > 0) {
    throw new Error(
      data.checkoutCreate.checkoutUserErrors
        .map((e) => e.message)
        .join(", ")
    );
  }

  return data.checkoutCreate.checkout;
}

// ============================================
// Types
// ============================================

export interface ShopifyProduct {
  id: string;
  title: string;
  handle: string;
  description: string;
  descriptionHtml: string;
  availableForSale: boolean;
  productType: string;
  vendor: string;
  tags: string[];
  priceRange: {
    minVariantPrice: ShopifyMoney;
    maxVariantPrice: ShopifyMoney;
  };
  images: {
    edges: {
      node: ShopifyImage;
    }[];
  };
  variants: {
    edges: {
      node: ShopifyVariant;
    }[];
  };
}

export interface ShopifyCollection {
  id: string;
  title: string;
  handle: string;
  description: string;
  descriptionHtml: string;
  image: ShopifyImage | null;
  products: {
    edges: {
      node: ShopifyProduct;
    }[];
  };
}

export interface ShopifyCollectionSummary {
  id: string;
  title: string;
  handle: string;
  description: string;
  image: ShopifyImage | null;
}

export interface ShopifyMoney {
  amount: string;
  currencyCode: string;
}

export interface ShopifyImage {
  url: string;
  altText: string | null;
  width: number;
  height: number;
}

export interface ShopifyVariant {
  id: string;
  title: string;
  availableForSale: boolean;
  price: ShopifyMoney;
  selectedOptions: {
    name: string;
    value: string;
  }[];
}
