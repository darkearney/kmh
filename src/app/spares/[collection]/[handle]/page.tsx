import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProductByHandle, getCollectionByHandle } from "@/lib/shopify";
import { collectionHandleMap, collectionMeta } from "@/lib/shopify-collections";
import { Container, Breadcrumb, Heading, Badge, Button } from "@/components/ui";
import { CtaBand } from "@/components/sections";
import AddToCartButton from "./AddToCartButton";
import ProductImageGallery from "./ProductImageGallery";

interface PageProps {
  params: Promise<{ collection: string; handle: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { collection, handle } = await params;
  const product = await getProductByHandle(handle);

  if (!product) {
    return { title: "Product Not Found" };
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://kearneymaterialhandling.com";
  const image = product.images.edges[0]?.node?.url;

  return {
    title: `${product.title} | Kearney Material Handling`,
    description: product.description.slice(0, 160),
    alternates: {
      canonical: `${siteUrl}/spares/${collection}/${handle}`,
    },
    openGraph: {
      title: product.title,
      description: product.description.slice(0, 160),
      url: `${siteUrl}/spares/${collection}/${handle}`,
      ...(image ? { images: [{ url: image }] } : {}),
    },
  };
}

function getProductSchema(product: Awaited<ReturnType<typeof getProductByHandle>>, path: string) {
  if (!product) return null;
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://kearneymaterialhandling.com";
  const image = product.images.edges[0]?.node?.url;

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: product.description,
    url: `${siteUrl}${path}`,
    ...(image ? { image } : {}),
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
        url: siteUrl,
      },
    },
    sku: product.variants.edges[0]?.node?.id || "",
  };
}

export default async function ProductPage({ params }: PageProps) {
  const { collection, handle } = await params;

  // Verify the collection exists
  const meta = collectionMeta[collection];
  if (!meta) notFound();

  // Fetch product
  const product = await getProductByHandle(handle);
  if (!product) notFound();

  // Fetch related products from the same collection
  const shopifyHandle = collectionHandleMap[collection];
  let relatedProducts: Awaited<ReturnType<typeof getCollectionByHandle>> = null;
  try {
    relatedProducts = await getCollectionByHandle(shopifyHandle);
  } catch {
    // Non-critical — just won't show related products
  }

  const related = (relatedProducts?.products || [])
    .filter((p) => p.handle !== handle)
    .slice(0, 4);

  const price = product.priceRange.minVariantPrice;
  const formattedPrice = new Intl.NumberFormat("en-IE", {
    style: "currency",
    currency: price.currencyCode,
  }).format(parseFloat(price.amount));

  const hasMultipleVariants =
    product.variants.edges.length > 1 ||
    (product.variants.edges.length === 1 &&
      product.variants.edges[0].node.title !== "Default Title");

  const productPath = `/spares/${collection}/${handle}`;
  const schema = getProductSchema(product, productPath);

  return (
    <>
      {schema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      )}

      {/* Header */}
      <section className="bg-navy py-6 md:py-10">
        <Container>
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Spare Parts", href: "/spares" },
              { label: meta.title, href: `/spares/${collection}` },
              { label: product.title },
            ]}
            className="[&_a]:text-slate-400 [&_a:hover]:text-white [&_span]:text-slate-300 [&_span.text-slate-300]:text-slate-500"
          />
        </Container>
      </section>

      {/* Product detail */}
      <section className="py-10 md:py-16">
        <Container>
          <div className="lg:flex lg:gap-12">
            {/* Images */}
            <div className="lg:w-1/2">
              <ProductImageGallery images={product.images.edges.map((e) => e.node)} title={product.title} />
            </div>

            {/* Details */}
            <div className="mt-8 lg:mt-0 lg:w-1/2">
              {product.vendor && (
                <p className="text-sm text-slate-400 mb-1">{product.vendor}</p>
              )}

              <h1 className="text-2xl md:text-3xl font-bold text-navy">
                {product.title}
              </h1>

              {/* Availability */}
              <div className="mt-3">
                {product.availableForSale ? (
                  <Badge variant="success" size="sm">In Stock</Badge>
                ) : (
                  <Badge variant="default" size="sm" className="bg-red-50 text-error">Out of Stock</Badge>
                )}
              </div>

              {/* Price */}
              <p className="text-3xl font-bold text-navy mt-4">
                {formattedPrice}
                <span className="text-sm font-normal text-slate-400 ml-2">
                  excl. VAT
                </span>
              </p>

              {/* Description */}
              {product.description && (
                <div className="mt-6 text-sm text-slate-600 leading-relaxed">
                  <p>{product.description}</p>
                </div>
              )}

              {/* Variants */}
              {hasMultipleVariants && (
                <div className="mt-6">
                  <h3 className="text-sm font-medium text-navy mb-2">
                    Options
                  </h3>
                  <div className="space-y-2">
                    {product.variants.edges.map((edge) => {
                      const variant = edge.node;
                      const variantPrice = new Intl.NumberFormat("en-IE", {
                        style: "currency",
                        currency: variant.price.currencyCode,
                      }).format(parseFloat(variant.price.amount));

                      return (
                        <div
                          key={variant.id}
                          className="flex items-center justify-between p-3 border border-slate-200 rounded-lg text-sm"
                        >
                          <div>
                            <span className="font-medium text-navy">
                              {variant.title}
                            </span>
                            {variant.selectedOptions
                              .filter((o) => o.name !== "Title")
                              .map((o) => (
                                <span key={o.name} className="text-slate-400 ml-2">
                                  {o.name}: {o.value}
                                </span>
                              ))}
                          </div>
                          <span className="font-semibold text-navy">
                            {variantPrice}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Add to cart */}
              <div className="mt-8">
                <AddToCartButton
                  variantId={product.variants.edges[0]?.node.id || ""}
                  available={product.availableForSale}
                />
              </div>

              {/* Tags */}
              {product.tags.length > 0 && (
                <div className="mt-6 flex flex-wrap gap-2">
                  {product.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 text-xs text-slate-500 bg-slate-100 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              {/* Enquiry CTA */}
              <div className="mt-8 bg-slate-50 border border-slate-200 rounded-lg p-5">
                <p className="text-sm font-semibold text-navy">
                  Need help with this product?
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  {"Not sure if this is the right part? Contact us with your silo make and model and we'll confirm compatibility."}
                </p>
                <Button variant="secondary" size="sm" as="a" href="/contact" className="mt-3">
                  Contact Us
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Related products */}
      {related.length > 0 && (
        <section className="bg-slate-50 border-t border-slate-200 py-12 md:py-16">
          <Container>
            <Heading level={2} eyebrow="Related Products">
              {"You Might Also Need"}
            </Heading>
            <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
              {related.map((relProduct) => {
                const relImage = relProduct.images.edges[0]?.node;
                const relPrice = new Intl.NumberFormat("en-IE", {
                  style: "currency",
                  currency: relProduct.priceRange.minVariantPrice.currencyCode,
                }).format(parseFloat(relProduct.priceRange.minVariantPrice.amount));

                return (
                <a  
                    key={relProduct.id}
                    href={`/spares/${collection}/${relProduct.handle}`}
                    className="group bg-white border border-slate-200 rounded-lg p-4 hover:border-amber/50 hover:shadow-sm transition-all duration-200"
                  >
                    {relImage ? (
                      <img
                        src={relImage.url}
                        alt={relImage.altText || relProduct.title}
                        className="w-full rounded aspect-square object-contain bg-slate-50 mb-3"
                      />
                    ) : (
                      <div className="bg-slate-100 rounded aspect-square mb-3 flex items-center justify-center text-slate-300 text-xs">
                        No image
                      </div>
                    )}
                    <h3 className="text-xs font-semibold text-navy group-hover:text-amber-dark transition-colors line-clamp-2">
                      {relProduct.title}
                    </h3>
                    <p className="text-sm font-bold text-navy mt-1">{relPrice}</p>
                  </a>
                );
              })}
            </div>
          </Container>
        </section>
      )}

      <CtaBand
        heading="Can't Find What You Need?"
        subtitle="Contact us with the part description, silo make, and model. We can source components from any manufacturer."
      />
    </>
  );
}