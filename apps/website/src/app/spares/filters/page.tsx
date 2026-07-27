import type { Metadata } from "next";
import { generatePageMeta } from "@kmh/lib/metadata";
import { getProductsForSlug } from "@/lib/shopify-helpers";
import { getProductListSchema } from "@/lib/product-schema";
import { collectionMeta } from "@/lib/shopify-collections";
import { Container, Heading, Breadcrumb, Button, ProductCard } from "@/components/ui";
import { CtaBand } from "@/components/sections";

export const metadata: Metadata = generatePageMeta({
  title: "Silo Filters & Filtration — Replacement Cartridges & Complete Units",
  description:
    "Bin vent filter units, replacement cartridges, and fan-assisted filters for cement silos. MIX srl SkyFilter range. Official agent for UK & Ireland.",
  path: "/spares/filters",
});

export default async function FiltersPage() {
  const meta = collectionMeta["filters"];
  const products = await getProductsForSlug("filters");
  const featured = products[0];
  const rest = products.slice(1);

  return (
    <>
      {products.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(getProductListSchema(products, "/spares/filters")) }}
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
            <>
              {/* Featured product */}
              {featured && <ProductCard product={featured} layout="featured" collectionSlug="filters" />}

              {/* Remaining products */}
              {rest.length > 0 && (
                <>
                  <Heading level={2} eyebrow="Also Available">
                    Replacement Cartridges & Accessories
                  </Heading>
                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {rest.map((product) => (
                      <ProductCard key={product.id} product={product} collectionSlug="filters" />
                    ))}
                  </div>
                </>
              )}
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

      <section className="bg-slate-50 border-t border-slate-200">
        <Container>
          <div className="py-12 md:py-16">
            <Heading level={2} eyebrow="Learn More">
              Filtration Technical Information
            </Heading>
            <p className="mt-3 text-slate-600 max-w-2xl">
              {"Not sure which filter or cartridge you need? Our technical guide covers sizing, replacement intervals, and compliance."}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button variant="primary" size="md" as="a" href="/silo-protection/filtration">Filtration Systems</Button>
              <Button variant="secondary" size="md" as="a" href="/resources/cement-silo-dust-control-regulations">Dust Control Guide</Button>
            </div>
          </div>
        </Container>
      </section>

      <CtaBand
        heading="Need a Filter Replacement?"
        subtitle="Contact us with your silo make and model and we'll identify the correct filter or cartridge."
      />
    </>
  );
}