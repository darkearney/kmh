// apps/spares/lib/shopify/queries.ts
//
// Quote-only scope: deliberately excludes availableForSale, cost/price
// fields, and anything cart-related. Add those back in when live pricing
// is switched on — the types file has pricingModel already in place for
// that branch.

import type {
  ShopifyProduct,
  ShopifyProductSummary,
  ShopifyCollection,
  ShopifyOption,
} from "./types";

const SHOPIFY_STORE_DOMAIN = process.env.SHOPIFY_STORE_DOMAIN!;
const SHOPIFY_STOREFRONT_TOKEN = process.env.SHOPIFY_STOREFRONT_TOKEN!;
const API_VERSION = "2026-01"; // keep this in sync with the version pinned on your webhook subscriptions

async function shopifyFetch<T>(
  query: string,
  variables: Record<string, unknown>,
  tags: string[]
): Promise<T> {
  const res = await fetch(
    `https://${SHOPIFY_STORE_DOMAIN}/api/${API_VERSION}/graphql.json`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Shopify-Storefront-Access-Token": SHOPIFY_STOREFRONT_TOKEN,
      },
      body: JSON.stringify({ query, variables }),
      next: { tags }, // pairs with revalidateTag() in the webhook route
    }
  );

  if (!res.ok) {
    throw new Error(`Shopify Storefront API error: ${res.status}`);
  }

  const json = await res.json();
  if (json.errors) {
    throw new Error(`Shopify GraphQL error: ${JSON.stringify(json.errors)}`);
  }
  return json.data;
}

// ---------------------------------------------------------------------------
// Single product, by handle — powers the PDP
// ---------------------------------------------------------------------------

const PRODUCT_QUERY = /* GraphQL */ `
  query ProductByHandle($handle: String!) {
    product(handle: $handle) {
      id
      handle
      title
      descriptionHtml
      vendor
      productType
      tags
      featuredImage {
        url
        altText
      }
      options {
        name
        values
      }
      variants(first: 100) {
        edges {
          node {
            id
            sku
            title
            selectedOptions {
              name
              value
            }
            weight
          }
        }
      }
      categoryGroup: metafield(namespace: "kmh", key: "category_group") {
        value
      }
      pricingModel: metafield(namespace: "kmh", key: "pricing_model") {
        value
      }
      industry: metafield(namespace: "kmh", key: "industry") {
        value
      }
      sourceBrand: metafield(namespace: "kmh", key: "source_brand") {
        value
      }
    }
  }
`;

export async function getProductByHandle(
  handle: string
): Promise<ShopifyProduct | null> {
  const data = await shopifyFetch<{ product: any }>(
    PRODUCT_QUERY,
    { handle },
    [`product-${handle}`] // matches the tag the webhook route revalidates
  );

  if (!data.product) return null;
  const p = data.product;

  const variants = p.variants.edges.map((e: any) => ({
    id: e.node.id,
    sku: e.node.sku,
    title: e.node.title,
    selectedOptions: e.node.selectedOptions,
    weightGrams: e.node.weight ?? null,
  }));

  return {
    id: p.id,
    handle: p.handle,
    title: p.title,
    descriptionHtml: p.descriptionHtml,
    vendor: p.vendor,
    productType: p.productType,
    tags: p.tags,
    options: p.options as ShopifyOption[],
    variants,
    featuredImage: p.featuredImage,
    metafields: {
      categoryGroup: p.categoryGroup?.value ?? null,
      pricingModel: p.pricingModel?.value ?? null,
      industry: p.industry?.value
        ? p.industry.value.split(";").map((s: string) => s.trim())
        : null,
      sourceBrand: p.sourceBrand?.value ?? null,
    },
  };
}

// ---------------------------------------------------------------------------
// Collection grid, by handle — powers the 23 category pages
// ---------------------------------------------------------------------------

const COLLECTION_QUERY = /* GraphQL */ `
  query CollectionByHandle($handle: String!, $first: Int!) {
    collection(handle: $handle) {
      id
      handle
      title
      descriptionHtml
      products(first: $first) {
        edges {
          node {
            id
            handle
            title
            vendor
            featuredImage {
              url
              altText
            }
            variants(first: 1) {
              edges {
                node {
                  id
                  sku
                }
              }
            }
            variantsCount: variants(first: 100) {
              edges {
                node {
                  id
                }
              }
            }
            categoryGroup: metafield(namespace: "kmh", key: "category_group") {
              value
            }
            industry: metafield(namespace: "kmh", key: "industry") {
              value
            }
            sourceBrand: metafield(namespace: "kmh", key: "source_brand") {
              value
            }
          }
        }
      }
    }
  }
`;

export async function getCollectionByHandle(
  handle: string,
  first = 60 // your largest collection today is 52 variants on one product, not 52 products — 60 is safe headroom for products-per-collection
): Promise<ShopifyCollection | null> {
  const data = await shopifyFetch<{ collection: any }>(
    COLLECTION_QUERY,
    { handle, first },
    [`collection-${handle}`]
  );

  if (!data.collection) return null;
  const c = data.collection;

  const products: ShopifyProductSummary[] = c.products.edges.map(
    (e: any) => ({
      id: e.node.id,
      handle: e.node.handle,
      title: e.node.title,
      vendor: e.node.vendor,
      variantCount: e.node.variantsCount.edges.length,
      firstVariantSku: e.node.variants.edges[0]?.node.sku ?? "",
      featuredImage: e.node.featuredImage,
      metafields: {
        categoryGroup: e.node.categoryGroup?.value ?? null,
        sourceBrand: e.node.sourceBrand?.value ?? null,
        industry: e.node.industry?.value
          ? e.node.industry.value.split(";").map((s: string) => s.trim())
          : null,
      },
    })
  );

  return {
    id: c.id,
    handle: c.handle,
    title: c.title,
    descriptionHtml: c.descriptionHtml,
    products,
  };
}