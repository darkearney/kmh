import type { Metadata } from "next";
import { generatePageMeta } from "@/lib/metadata";
import { Container, Heading, Breadcrumb, Button } from "@/components/ui";
import { CtaBand } from "@/components/sections";

export const metadata: Metadata = generatePageMeta({
  title: "Mixers & Aeration — Aeration Nozzles, Pads & Flow Aid Components",
  description:
    "Aeration nozzles, pads, and flow aid components for cement silo cone sections. Prevent bridging and rat-holing. MIX srl components in stock.",
  path: "/spares/mixers-aeration",
});

const products = [
  {
    name: "Aeration Nozzle (Standard)",
    sku: "AER001",
    price: "€45.00",
    desc: "Stainless steel body with sintered bronze diffuser element. Flanged connection for cone section mounting.",
  },
  {
    name: "Aeration Pad 200mm",
    sku: "AER002",
    price: "€65.00",
    desc: "Fabric diffuser pad for cone section aeration. 200mm diameter, flanged mounting.",
  },
];

export default function MixersAerationPage() {
  return (
    <>
      <section className="bg-navy py-10 md:py-14">
        <Container>
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Spare Parts", href: "/spares" },
              { label: "Mixers & Aeration" },
            ]}
            className="[&_a]:text-slate-400 [&_a:hover]:text-white [&_span]:text-slate-300 [&_span.text-slate-300]:text-slate-500"
          />
          <div className="mt-6 max-w-2xl">
            <Heading level={1} eyebrow="Spare Parts" className="[&_h1]:text-white [&_span]:text-amber">
              {"Mixers & Aeration"}
            </Heading>
            <p className="mt-4 text-base text-slate-300">
              Aeration nozzles, pads, and flow aid components for cement silo
              cone sections. Prevent material bridging, rat-holing, and
              discharge blockages.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-12 md:py-16">
        <Container>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <div
                key={product.sku}
                className="bg-white border border-slate-200 rounded-lg p-5 hover:border-amber/50 hover:shadow-sm transition-all duration-200"
              >
                <div className="bg-slate-100 rounded aspect-square mb-4 flex items-center justify-center text-slate-300 text-xs">
                  Product image
                </div>
                <h3 className="text-sm font-semibold text-navy">{product.name}</h3>
                <p className="text-xs text-slate-400 mt-0.5">SKU: {product.sku}</p>
                <p className="text-xs text-slate-500 mt-2">{product.desc}</p>
                <p className="text-base font-bold text-navy mt-3">
                  {product.price}
                  <span className="text-xs font-normal text-slate-400 ml-1">excl. VAT</span>
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-slate-50 rounded-lg border border-slate-200 p-6">
            <Heading level={3}>
              Having Flow Problems?
            </Heading>
            <p className="mt-2 text-sm text-slate-600">
              {"If your silo is bridging or discharging inconsistently, it may need an aeration system retrofit. Our technical guide covers the causes and solutions."}
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Button variant="primary" size="md" as="a" href="/silo-protection/aeration">Aeration Guide</Button>
              <Button variant="secondary" size="md" as="a" href="/contact">Book a Silo Inspection</Button>
            </div>
          </div>
        </Container>
      </section>

      <CtaBand
        heading="Need Aeration Components?"
        subtitle="Contact us with your silo diameter and material type and we'll recommend the right aeration setup."
      />
    </>
  );
}