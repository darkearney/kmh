import type { Metadata } from "next";
import { generatePageMeta } from "@/lib/metadata";
import { Container, Heading, Breadcrumb, Button } from "@/components/ui";
import { CtaBand } from "@/components/sections";

export const metadata: Metadata = generatePageMeta({
  title: "Monitoring & Instrumentation — Level Gauges, PRVs & Safety Components",
  description:
    "Silo level gauges, pressure relief valves with proximity switches, and safety instrumentation. MIX srl range in stock. Official agent for UK & Ireland.",
  path: "/spares/monitoring-instrumentation",
});

const products = [
  {
    name: "Silo Level Gauge",
    sku: "SLG001",
    price: "€206.06",
    desc: "Visual level indicator for cement silo inventory monitoring.",
  },
  {
    name: "Pressure Relief Valve (without Proximity Switch)",
    sku: "VCP001",
    price: "€184.87",
    desc: "Combined pressure/vacuum relief valve for silo over-pressurisation protection. Standard version without loading interlock switch.",
  },
  {
    name: "Pressure Relief Valve (with Proximity Switch)",
    sku: "VCP002",
    price: "€245.00",
    desc: "Combined pressure/vacuum relief valve with proximity switch for loading control panel interlock. Confirms PRV is active before filling begins.",
  },
];

export default function MonitoringInstrumentationPage() {
  return (
    <>
      <section className="bg-navy py-10 md:py-14">
        <Container>
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Spare Parts", href: "/spares" },
              { label: "Monitoring & Instrumentation" },
            ]}
            className="[&_a]:text-slate-400 [&_a:hover]:text-white [&_span]:text-slate-300 [&_span.text-slate-300]:text-slate-500"
          />
          <div className="mt-6 max-w-2xl">
            <Heading level={1} eyebrow="Spare Parts" className="[&_h1]:text-white [&_span]:text-amber">
              {"Monitoring & Instrumentation"}
            </Heading>
            <p className="mt-4 text-base text-slate-300">
              Level gauges, pressure relief valves, and safety instrumentation
              for cement silo monitoring and compliance. MIX srl components in
              stock.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-12 md:py-16">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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

          <div className="mt-12">
            <Heading level={2} eyebrow="Learn More">
              Understanding Level Monitoring
            </Heading>
            <p className="mt-3 text-slate-600 max-w-2xl">
              {"Not sure which monitoring technology you need? Our technical guide compares rotary paddle, capacitance, radar, and load cell systems."}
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