import type { Metadata } from "next";
import { generatePageMeta } from "@kmh/lib/metadata";
import { getProductsForSlug } from "@/lib/shopify-helpers";
import { getProductListSchema } from "@/lib/product-schema";
import { collectionMeta } from "@/lib/shopify-collections";
import { Container, Heading, Breadcrumb, ProductCard } from "@/components/ui";
import { CtaBand } from "@/components/sections";

export const metadata: Metadata = generatePageMeta({
  title: "Fill & Conveying — Fill Pipes, Couplings, Inspection Doors & Conveyor Parts",
  description:
    "Silo fill pipes, couplings, inspection doors, and conveyor components for cement silo fill systems. MIX srl range in stock.",
  path: "/spares/silo-filling-conveying",
});

export default async function FillConveyingPage() {
const meta = collectionMeta["silo-filling-conveying"];
  const products = await getProductsForSlug("silo-filling-conveying");

  return (
    <>
      {products.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(getProductListSchema(products, "/spares/silo-filling-conveying")) }}
        />
      )}

      {/* Header */}
      <section className="bg-navy py-10 md:py-14">
        <Container>
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Spare Parts", href: "/spares" },
              { label: "Silo Filling & Conveying", href: "/spares/silo-filling-conveying" },
            ]}
            className="[&_a]:text-slate-400 [&_a:hover]:text-white [&_span]:text-slate-300 [&_span.text-slate-300]:text-slate-500"
          />
          <div className="mt-6 max-w-2xl">
            <Heading level={1} eyebrow={meta.eyebrow} className="[&_h1]:text-white [&_span]:text-amber">
              {meta.title}
            </Heading>
            <p className="mt-4 text-base text-slate-300">{meta.description}</p>
          </div>
        </Container>
      </section>

      <section className="py-12 md:py-16">
        <Container>
          {products.length > 0 ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} collectionSlug="silo-filling-conveying" />
                ))}
              </div>
              <p className="mt-6 text-xs text-slate-400">
                {"All prices ex-VAT. Contact us for current pricing, volume discounts, and availability."}
              </p>
            </>
          ) : (
            <div className="text-center py-12">
              <p className="text-slate-500">
                {"Products are loading from our store. "}
                <a href="/contact" className="text-navy underline">Contact us</a>
                {" for availability and pricing."}
              </p>
            </div>
          )}
        </Container>
      </section>

      <CtaBand
        heading="Need Fill or Conveyor Components?"
        subtitle="Contact us with the part description, silo make, and dimensions."
      />
    </>
  );
}