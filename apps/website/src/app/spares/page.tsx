import type { Metadata } from "next";
import { generatePageMeta } from "@kmh/lib/metadata";
import { Container, Heading, Breadcrumb, Card, Badge, Button } from "@/components/ui";
import { CtaBand } from "@/components/sections";

export const metadata: Metadata = generatePageMeta({
  title: "Spare Parts — Silo Valves, Filters, Monitoring & Aeration Components",
  description:
    "Silo and batching plant spare parts. Official MIX srl agent for the UK & Ireland. Butterfly valves, filters, level monitoring, aeration nozzles, and more.",
  path: "/spares",
});

const collections = [
  {
    title: "Silo Valves",
    description:
      "Butterfly valves, slide gate valves, and discharge valves for cement silos and batching plant systems. Manual and pneumatically actuated.",
    href: "/spares/silo-valves",
    count: "8+ products",
  },
  {
    title: "Filters & Filtration",
    description:
      "Bin vent filter units, replacement cartridges, fan-assisted filters, and filter mounting hardware. MIX srl SkyFilter range in stock.",
    href: "/spares/filters",
    count: "4+ products",
  },
  {
    title: "Silo Monitoring & Instrumentation",
    description:
      "Level gauges, pressure relief valves with proximity switches, and silo safety components for overfill protection and compliance.",
    href: "/spares/silo-monitoring",
    count: "3+ products",
  },
  {
    title: "Mixers & Aeration",
    description:
      "Aeration nozzles, pads, and flow aid components for cement silo cone sections. Prevent bridging, rat-holing, and discharge blockages.",
    href: "/spares/mixers-aeration",
    count: "2+ products",
  },
  {
    title: "Silo Filling & Conveying",
    description:
      "Fill pipes, couplings, inspection doors, and conveyor components for silo fill systems and material transfer lines.",
    href: "/spares/silo-filling-conveying",
    count: "6+ products",
  },
];

export default function SparesPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-navy py-12 md:py-16">
        <Container>
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Spare Parts" },
            ]}
            className="[&_a]:text-slate-400 [&_a:hover]:text-white [&_span]:text-slate-300 [&_span.text-slate-300]:text-slate-500"
          />
          <div className="mt-6 max-w-3xl">
            <Heading
              level={1}
              eyebrow="Spare Parts & Aftercare"
              className="[&_h1]:text-white [&_span]:text-amber"
            >
              {"Silo & Batching Plant Components"}
            </Heading>
            <p className="mt-4 text-lg text-slate-300">
              Replacement parts for cement silos, batching plants, and bulk
              material handling systems. Official MIX srl agent for the UK
              and Ireland.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Badge variant="amber" size="md">Official MIX srl Agent</Badge>
              <Badge variant="default" size="md" className="bg-white/10 text-slate-300">Next-Day Dispatch Available</Badge>
            </div>
          </div>
        </Container>
      </section>

      {/* Trust bar */}
      <section className="border-b border-slate-200 bg-white">
        <Container>
          <div className="py-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { value: "30+", label: "Years in business" },
              { value: "UK & IE", label: "Coverage" },
              { value: "MIX srl", label: "Official agent" },
              { value: "Next day", label: "Dispatch on stock items" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-lg font-bold text-navy">{stat.value}</p>
                <p className="text-xs text-slate-500 mt-0.5">{stat.label}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Collections grid */}
      <section className="py-12 md:py-16">
        <Container>
          <Heading level={2} eyebrow="Browse by Category">
            Find the Parts You Need
          </Heading>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {collections.map((collection) => (
              <Card
                key={collection.href}
                variant="outlined"
                href={collection.href}
                padding="lg"
              >
                <div className="flex items-start justify-between">
                  <h3 className="text-lg font-semibold text-navy group-hover:text-amber-dark transition-colors">
                    {collection.title}
                  </h3>
                  <Badge variant="default" size="sm">
                    {collection.count}
                  </Badge>
                </div>
                <p className="mt-3 text-sm text-slate-500">
                  {collection.description}
                </p>
                <span className="mt-4 inline-flex items-center text-sm font-medium text-navy group-hover:text-amber-dark transition-colors">
                  {"Browse range →"}
                </span>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Can't find what you need */}
      <section className="bg-slate-50 border-t border-slate-200">
        <Container>
          <div className="py-12 md:py-16 lg:flex lg:items-center lg:justify-between gap-8">
            <div>
              <Heading level={2} eyebrow="Can't Find It?">
                We Can Source It
              </Heading>
              <p className="mt-3 text-slate-600 max-w-xl">
                {"If the part you need isn't listed, get in touch with the make, model, and part description. We can source components for silos and batching equipment from any manufacturer — not just MIX srl."}
              </p>
            </div>
            <div className="mt-6 lg:mt-0 flex-shrink-0">
              <Button variant="accent" size="lg" as="a" href="/contact">
                Request a Part
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <CtaBand
        heading="Need Parts Urgently?"
        subtitle="Call us directly for stock availability and next-day dispatch. We carry a wide range of MIX srl components ready to ship."
      />
    </>
  );
}