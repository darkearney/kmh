import type { Metadata } from "next";
import { generatePageMeta } from "@kmh/lib/metadata";
import { getProductsForSlug } from "@/lib/shopify-helpers";
import { getProductListSchema } from "@/lib/product-schema";
import { collectionMeta } from "@/lib/shopify-collections";
import { Container, Heading, Breadcrumb, Button, ProductCard } from "@/components/ui";
import { CtaBand } from "@/components/sections";

export const metadata: Metadata = generatePageMeta({
  title: "Monitoring & Instrumentation — Level Gauges, PRVs & Safety Components",
  description:
    "Silo level gauges, pressure relief valves with proximity switches, and safety instrumentation. MIX srl range in stock.",
  path: "/spares/silo-monitoring",
});

export default async function MonitoringPage() {
  const meta = collectionMeta["silo-monitoring"];
  const products = await getProductsForSlug("silo-monitoring");

  return (
    <>
      {products.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(getProductListSchema(products, "/spares/silo-monitoring")) }}
        />
      )}

      {/* Header */}
      <section className="bg-navy py-10 md:py-14">
        <Container>
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Spare Parts", href: "/spares" },
              { label: "Silo Monitoring", href: "/spares/silo-monitoring" },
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
                <ProductCard key={product.id} product={product} collectionSlug="silo-monitoring" />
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

          <div className="mt-12">
            <Heading level={2} eyebrow="Learn More">
              Understanding Level Monitoring
            </Heading>
            <p className="mt-3 text-slate-600 max-w-2xl">
              {"Not sure which monitoring technology you need? Our guide compares rotary paddle, capacitance, radar, and load cell systems."}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button variant="primary" size="md" as="a" href="/silo-protection/level-monitoring">Level Monitoring Guide</Button>
              <Button variant="secondary" size="md" as="a" href="/silo-protection/pressure-relief-valves">Pressure Relief Valves</Button>
            </div>
          </div>
        </Container>
      </section>

      <CtaBand
        heading="Need Monitoring Equipment?"
        subtitle="Contact us with your silo details and we'll recommend the right monitoring solution."
      />
    </>
  );
}