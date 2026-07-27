import type { Metadata } from "next";
import { generatePageMeta } from "@kmh/lib/metadata";
import { getProductsForSlug } from "@/lib/shopify-helpers";
import { getProductListSchema } from "@/lib/product-schema";
import { collectionMeta } from "@/lib/shopify-collections";
import { Container, Heading, Breadcrumb, Button, ProductCard } from "@/components/ui";
import { CtaBand } from "@/components/sections";

export const metadata: Metadata = generatePageMeta({
  title: "Silo Valves — Butterfly, Slide Gate & Discharge Valves",
  description:
    "Butterfly valves, slide gate valves, and discharge valves for cement silos. Manual and pneumatically actuated. Official MIX srl agent for UK & Ireland.",
  path: "/spares/silo-valves",
});

export default async function SiloValvesPage() {
  const meta = collectionMeta["silo-valves"];
  const products = await getProductsForSlug("silo-valves");

  return (
    <>
      {products.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(getProductListSchema(products, "/spares/silo-valves")) }}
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
            <Heading
              level={1}
              eyebrow={meta.eyebrow}
              className="[&_h1]:text-white [&_span]:text-amber"
            >
              {meta.title}
            </Heading>
            <p className="mt-4 text-base text-slate-300">
              {meta.description}
            </p>
          </div>
        </Container>
      </section>

      {/* Products */}
      <section className="py-12 md:py-16">
        <Container>
          {products.length > 0 ? (
            <>
              <div className="prose max-w-3xl mb-12">
                <p>
                  All butterfly valves feature splined shafts, aluminium alloy
                  bodies with pivoting vanes, and non-toxic seals rated from
                  -15°C to +100°C. Available for manual operation or with
                  pneumatic actuator for automated control.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} collectionSlug="silo-valves" />
                ))}
              </div>

              <p className="mt-6 text-xs text-slate-400">
                {"Prices shown are ex-VAT. Contact us for volume pricing or if you need a size not listed."}
              </p>
            </>
          ) : (
            <div className="text-center py-12">
              <p className="text-slate-500">
                {"Products are loading from our store. If this persists, "}
                <a href="/contact" className="text-navy underline">
                  contact us directly
                </a>
                {" for availability and pricing."}
              </p>
            </div>
          )}
        </Container>
      </section>

      {/* Cross-links */}
      <section className="bg-slate-50 border-t border-slate-200">
        <Container>
          <div className="py-12 md:py-16">
            <Heading level={2} eyebrow="Related">
              You Might Also Need
            </Heading>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button variant="secondary" size="md" as="a" href="/spares/filters">Filters</Button>
              <Button variant="secondary" size="md" as="a" href="/spares/silo-monitoring">Silo Monitoring</Button>
              <Button variant="secondary" size="md" as="a" href="/spares/mixers-aeration">Aeration</Button>
            </div>
          </div>
        </Container>
      </section>

      <CtaBand
        heading="Need Valves or Actuators?"
        subtitle="Contact us for stock availability, volume pricing, or help identifying the right valve for your silo."
      />
    </>
  );
}