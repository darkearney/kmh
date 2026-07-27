import type { Metadata } from "next";
import { generatePageMeta } from "@kmh/lib/metadata";
import { getProductsForSlug } from "@/lib/shopify-helpers";
import { getProductListSchema } from "@/lib/product-schema";
import { collectionMeta } from "@/lib/shopify-collections";
import { Container, Heading, Breadcrumb, Button, ProductCard } from "@/components/ui";
import { CtaBand } from "@/components/sections";

export const metadata: Metadata = generatePageMeta({
  title: "Mixers & Aeration — Aeration Nozzles, Pads & Flow Aid Components",
  description:
    "Aeration nozzles, pads, and flow aid components for cement silo cone sections. MIX srl components in stock.",
  path: "/spares/mixers-aeration",
});

export default async function MixersAerationPage() {
const meta = collectionMeta["mixers-aeration"];
  const products = await getProductsForSlug("mixers-aeration");

  return (
    <>
      {products.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(getProductListSchema(products, "/spares/mixers-aeration")) }}
        />
      )}

      {/* Header */}
      <section className="bg-navy py-10 md:py-14">
        <Container>
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Spare Parts", href: "/spares" },
              { label: meta.title },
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
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} collectionSlug="mixers-aeration" />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-slate-500">
                {"Products are loading from our store. "}
                <a href="/contact" className="text-navy underline">Contact us</a>
                {" for availability and pricing."}
              </p>
            </div>
          )}

          <div className="mt-12 bg-slate-50 rounded-lg border border-slate-200 p-6">
            <Heading level={3}>Having Flow Problems?</Heading>
            <p className="mt-2 text-sm text-slate-600">
              {"If your silo is bridging or discharging inconsistently, it may need an aeration system retrofit."}
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Button variant="primary" size="md" as="a" href="/silo-protection/aeration">Aeration Guide</Button>
              <Button variant="secondary" size="md" as="a" href="/contact">Book an Inspection</Button>
            </div>
          </div>
        </Container>
      </section>

      <CtaBand
        heading="Need Aeration Components?"
        subtitle="Contact us with your silo diameter and material type and we'll recommend the right setup."
      />
    </>
  );
}