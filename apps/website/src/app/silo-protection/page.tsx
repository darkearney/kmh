import type { Metadata } from "next";
import { generatePageMeta } from "@kmh/lib/metadata";
import { PillarPageLayout } from "@/components/layout";
import {
  AlternatingRows,
  FAQAccordion,
  CtaBand,
} from "@/components/sections";
import { SectionWrapper, Heading, Badge, Button } from "@/components/ui";

export const metadata: Metadata = generatePageMeta({
  title: "Silo Protection Systems — Pressure Relief, Filtration, Monitoring & Aeration",
  description:
    "Complete silo protection systems including pressure relief valves, dust filtration, level monitoring and aeration. Supply, installation & retrofit across Ireland and the UK.",
  path: "/silo-protection",
});

export default function SiloProtectionPage() {
  return (
    <PillarPageLayout
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Silo Protection" },
      ]}
      eyebrow="Safety & Compliance"
      title="Silo Protection Systems"
      intro="Pressure relief, dust filtration, level monitoring, and aeration systems that keep your silos operating safely, efficiently, and within regulatory compliance. We supply, install, and retrofit protection equipment for new and existing silo installations."
    >
      {/* Why it matters — urgency section */}
      <SectionWrapper background="light" padding="md">
        <div className="max-w-3xl">
          <Heading level={2} eyebrow="Why It Matters">
            Protection is Not Optional
          </Heading>
          <p className="mt-4 text-slate-600 leading-relaxed">
            An unprotected or poorly maintained silo is a serious safety and
            compliance risk. Over-pressurisation during pneumatic filling can
            cause structural failure. Blocked filters release harmful dust into
            the environment. Failed level indicators lead to overfilling and
            material spillage.
          </p>
          <p className="mt-4 text-slate-600 leading-relaxed">
            Every silo on your site should have, at minimum, a functioning
            pressure relief valve, a properly maintained bin vent filter, and
            a reliable high-level indicator. If any of your silos are missing
            these, or if the equipment hasn't been inspected recently, that
            needs to be addressed.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <Button variant="accent" size="md" as="a" href="/contact">
              Book a Silo Inspection
            </Button>
            <Button variant="secondary" size="md" as="a" href="/resources/cement-silo-dust-control-regulations">
              Read the Regulations Guide
            </Button>
          </div>
        </div>
      </SectionWrapper>

      {/* System components — alternating rows */}
      <AlternatingRows
        background="white"
        rows={[
          {
            eyebrow: "Pressure Relief",
            title: "Pressure & Vacuum Relief Valves",
            description:
              "Protect your silo shell from over-pressurisation during pneumatic filling and vacuum conditions during discharge. Every pneumatically filled silo must have a correctly sized pressure relief valve — it is the primary safety device preventing structural failure.",
            bullets: [
              "Sized to match your fill rate and silo volume",
              "Combined pressure/vacuum units available",
              "Annual inspection and testing recommended",
              "Retrofit to existing silos without downtime",
            ],
          },
          {
            eyebrow: "Filtration",
            title: "Bin Vent Dust Filters",
            description:
              "Capture displaced dust-laden air during silo filling. A properly functioning filter prevents cement dust emission to atmosphere, protects local air quality, and keeps your site compliant with environmental regulations.",
            bullets: [
              "Reverse-jet pulse cleaning for continuous operation",
              "Filter element replacement service available",
              "Differential pressure monitoring options",
              "Complete units or replacement elements from stock",
            ],
          },
          {
            eyebrow: "Monitoring",
            title: "Level Monitoring & Overfill Protection",
            description:
              "Know what is in your silo and prevent overfilling. Level indicators and continuous measurement systems give you accurate inventory data and trigger alarms before critical conditions are reached.",
            bullets: [
              "Point-level indicators for high-level alarms",
              "Continuous measurement for real-time inventory",
              "Load cell systems for weight-based monitoring",
              "Integration with plant control systems",
            ],
          },
          {
            eyebrow: "Aeration",
            title: "Aeration & Flow Aid Systems",
            description:
              "Prevent material bridging, rat-holing, and flow stoppages in the silo cone section. Aeration systems introduce low-pressure air to fluidise the material and ensure consistent, reliable discharge.",
            bullets: [
              "Aeration nozzles and pads for cone sections",
              "Fluidising systems for difficult-flow powders",
              "Air supply design and installation",
              "Retrofit to existing silos experiencing flow problems",
            ],
          },
        ]}
      />

      {/* Cross-sell to spare parts */}
      <SectionWrapper background="light" padding="md">
        <div className="lg:flex lg:items-center lg:gap-12">
          <div className="lg:w-1/2">
            <Heading level={2} eyebrow="Spare Parts">
              Replacement Parts from Stock
            </Heading>
            <p className="mt-4 text-slate-600 leading-relaxed">
              As the official MIX srl agent for the UK and Ireland, we hold a
              wide range of silo protection components — filter elements,
              pressure relief valves, aeration nozzles, level probes, and
              more. Most common items are available for next-day dispatch.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button variant="primary" size="md" as="a" href="/spares/filters">
                Filters
              </Button>
              <Button variant="secondary" size="md" as="a" href="/spares/silo-valves">
                Valves
              </Button>
              <Button variant="secondary" size="md" as="a" href="/spares/monitoring-instrumentation">
                Monitoring
              </Button>
            </div>
          </div>
          <div className="mt-8 lg:mt-0 lg:w-1/2">
            <div className="bg-white rounded-lg border border-slate-200 p-6">
              <div className="grid grid-cols-2 gap-4">
                {[
                  "Filter elements & cartridges",
                  "Pressure relief valves",
                  "Level probes & switches",
                  "Aeration nozzles & pads",
                  "Butterfly & slide gate valves",
                  "Gaskets & seal kits",
                ].map((item) => (
                  <div key={item} className="flex items-start text-sm text-slate-600">
                    <svg
                      className="w-4 h-4 mr-2 mt-0.5 text-amber flex-shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={2.5}
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* FAQ */}
      <FAQAccordion
        heading="Silo Protection FAQs"
        background="white"
        faqs={[
          {
            question: "How often should silo protection equipment be inspected?",
            answer:
              "Pressure relief valves and filters should be inspected at least annually, and more frequently on high-throughput silos. Level indicators should be tested regularly — monthly function checks are good practice. We offer scheduled inspection services if you need support with this.",
          },
          {
            question: "My silo doesn't have a pressure relief valve — can you retrofit one?",
            answer:
              "Yes. We can supply and install pressure relief valves on existing silos. The valve needs to be correctly sized for your silo volume and fill rate, so we will need to assess the silo before specifying the equipment. This is a straightforward retrofit in most cases.",
          },
          {
            question: "What are the regulations around silo dust emissions?",
            answer:
              "In Ireland and the UK, silo dust emissions are covered by environmental regulations including the Environmental Protection Act and associated guidance. Bin vent filters on every pneumatically filled silo are a minimum requirement. Our guide to cement silo dust control regulations covers this in detail.",
          },
          {
            question: "How do I know if my filter needs replacing?",
            answer:
              "Signs of a failing filter include visible dust emission from the filter exhaust during filling, higher than normal back-pressure readings, dust deposits around the filter housing, and longer fill times. If you are seeing any of these, the filter elements likely need replacing.",
          },
          {
            question: "Can you supply parts for non-KMH silos?",
            answer:
              "Yes. Most silo protection equipment uses standard connection sizes and mounting patterns. We can supply replacement filters, valves, and monitoring equipment for silos from any manufacturer. Send us the make, model, and connection details and we will source the right parts.",
          },
        ]}
      />

      {/* CTA */}
      <CtaBand
        heading="Concerned About Your Silo Protection?"
        subtitle="Book an inspection, order replacement parts, or discuss a retrofit. We can help you get your silos compliant and operating safely."
      />
    </PillarPageLayout>
  );
}