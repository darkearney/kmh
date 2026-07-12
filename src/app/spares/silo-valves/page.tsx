import type { Metadata } from "next";
import { generatePageMeta } from "@/lib/metadata";
import { Container, Heading, Breadcrumb, Button } from "@/components/ui";
import { CtaBand } from "@/components/sections";

export const metadata: Metadata = generatePageMeta({
  title: "Silo Valves — Butterfly, Slide Gate & Discharge Valves",
  description:
    "Butterfly valves, slide gate valves, and discharge valves for cement silos. Manual and pneumatically actuated. Official MIX srl agent for UK & Ireland.",
  path: "/spares/silo-valves",
});

const products = [
  { name: "Butterfly Valve 150mm", sku: "SVA150C2A61", price: "€135.00" },
  { name: "Butterfly Valve 200mm", sku: "SVA200C2A61", price: "€145.00" },
  { name: "Butterfly Valve 250mm", sku: "SVA250C2A61", price: "€156.86" },
  { name: "Butterfly Valve 300mm", sku: "SVA300C2A61", price: "€175.00" },
  { name: "Pneumatic Actuator DA63", sku: "APD063F05", price: "€195.00" },
  { name: "Pneumatic Actuator DA75", sku: "APD075F05", price: "€220.00" },
  { name: "Pneumatic Actuator DA100", sku: "APD100F07", price: "€265.00" },
  { name: "Pneumatic Actuator DA115", sku: "APD115F07", price: "€310.00" },
];

export default function SiloValvesPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-navy py-10 md:py-14">
        <Container>
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Spare Parts", href: "/spares" },
              { label: "Silo Valves" },
            ]}
            className="[&_a]:text-slate-400 [&_a:hover]:text-white [&_span]:text-slate-300 [&_span.text-slate-300]:text-slate-500"
          />
          <div className="mt-6 max-w-2xl">
            <Heading
              level={1}
              eyebrow="Spare Parts"
              className="[&_h1]:text-white [&_span]:text-amber"
            >
              Silo Valves
            </Heading>
            <p className="mt-4 text-base text-slate-300">
              Butterfly valves, slide gate valves, and pneumatic actuators for
              cement silo discharge. Aluminium alloy bodies with powder seals,
              available in sizes from 150mm to 300mm.
            </p>
          </div>
        </Container>
      </section>

      {/* Product intro */}
      <section className="py-12 md:py-16">
        <Container>
          <div className="prose max-w-3xl mb-12">
            <p>
              All butterfly valves feature splined shafts, aluminium alloy
              bodies with pivoting vanes, and non-toxic seals rated from
              -15°C to +100°C. Available for manual operation or with
              pneumatic actuator for automated control. Actuators include
              the DA series double-acting pneumatic units compatible with
              all valve sizes.
            </p>
          </div>

          {/* Product grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {products.map((product) => (
              <div
                key={product.sku}
                className="bg-white border border-slate-200 rounded-lg p-5 hover:border-amber/50 hover:shadow-sm transition-all duration-200"
              >
                {/* Image placeholder */}
                <div className="bg-slate-100 rounded aspect-square mb-4 flex items-center justify-center text-slate-300 text-xs">
                  Product image
                </div>
                <h3 className="text-sm font-semibold text-navy">
                  {product.name}
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  SKU: {product.sku}
                </p>
                <p className="text-base font-bold text-navy mt-2">
                  {product.price}
                  <span className="text-xs font-normal text-slate-400 ml-1">
                    excl. VAT
                  </span>
                </p>
              </div>
            ))}
          </div>

          <p className="mt-6 text-xs text-slate-400">
            {"Prices shown are ex-VAT. These are indicative list prices — contact us for volume pricing or if you need a size not listed."}
          </p>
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
              <Button variant="secondary" size="md" as="a" href="/spares/monitoring-instrumentation">Monitoring</Button>
              <Button variant="secondary" size="md" as="a" href="/spares/mixers-aeration">Aeration</Button>
              <Button variant="secondary" size="md" as="a" href="/silo-protection/pressure-relief-valves">About Pressure Relief Valves</Button>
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