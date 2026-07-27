import type { Metadata } from "next";
import { generatePageMeta } from "@kmh/lib/metadata";
import { PillarPageLayout } from "@/components/layout";
import {
  AlternatingRows,
  FAQAccordion,
  CtaBand,
} from "@/components/sections";
import { SectionWrapper, Heading, Button, Badge } from "@/components/ui";

export const metadata: Metadata = generatePageMeta({
  title: "Batching Plant Systems — Concrete Batching for Readymix, Precast & Dry-Mix",
  description:
    "Complete concrete batching plant systems. Design, fabrication & installation for readymix, precast, adhesives & grout operations across Ireland and the UK.",
  path: "/batching-plants",
});

export default function BatchingPlantsPage() {
  return (
    <PillarPageLayout
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Batching Plants" },
      ]}
      eyebrow="Systems"
      title="Batching Plant Systems"
      intro="Complete concrete batching plant design, fabrication and installation for readymix, precast, adhesives and grout production. Every system is engineered around your output requirements, site layout, and material handling needs."
    >
      {/* Key capabilities — feature highlights */}
      <SectionWrapper background="light" padding="md">
        <Heading level={2} align="center" eyebrow="Capabilities">
          Turnkey Batching Solutions
        </Heading>
        <p className="mt-4 text-center text-slate-500 max-w-2xl mx-auto">
          From standalone mixers to full plant installations — we design, build,
          and commission batching systems that integrate with your existing
          infrastructure or deliver as a complete greenfield solution.
        </p>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              badge: "Design",
              title: "Engineered to Your Output",
              desc: "Plant layout, material flow, and control system design based on your production targets and mix requirements.",
            },
            {
              badge: "Fabrication",
              title: "Built In-House",
              desc: "Silos, steelwork, conveyors, platforms and access — all fabricated at our facility to your specification.",
            },
            {
              badge: "Installation",
              title: "Commissioned On Site",
              desc: "Delivered, installed, and commissioned by our own team. Full handover with operator training included.",
            },
          ].map((feature) => (
            <div
              key={feature.title}
              className="bg-white rounded-lg p-6 border border-slate-200"
            >
              <Badge variant="amber" size="sm">
                {feature.badge}
              </Badge>
              <h3 className="mt-3 text-base font-semibold text-navy">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm text-slate-500">{feature.desc}</p>
            </div>
          ))}
        </div>
      </SectionWrapper>

      {/* Alternating content rows — plant types */}
      <AlternatingRows
        background="white"
        rows={[
          {
            eyebrow: "Readymix",
            title: "Readymix Concrete Plants",
            description:
              "High-output batching systems for ready-mixed concrete production. Designed around your mixer type, aggregate handling setup, and daily throughput targets.",
            bullets: [
              "Wet and dry batching configurations",
              "Integration with existing aggregate bins and conveyors",
              "Cement silo supply with screw conveyor and weighing",
              "Full control system with batch recording",
            ],
          },
          {
            eyebrow: "Precast",
            title: "Precast Concrete Plants",
            description:
              "Batching systems optimised for precast manufacturing — tighter mix tolerances, faster cycle times, and integration with casting operations.",
            bullets: [
              "Precision weighing for consistent mix quality",
              "Multiple mix design storage and recall",
              "Compact layouts for indoor precast facilities",
              "Admixture dosing and water metering",
            ],
          },
          {
            eyebrow: "Specialist",
            title: "Adhesives, Grout & Dry-Mix Plants",
            description:
              "Bespoke batching and blending systems for non-concrete applications — tile adhesives, grouts, mortars, and specialist powder products.",
            bullets: [
              "Dry powder handling and blending",
              "Multi-silo configurations for different binders",
              "Bagging and packaging integration",
              "Dust containment and extraction",
            ],
          },
        ]}
      />

      {/* Tool preview */}
      <SectionWrapper background="light" padding="md">
        <div className="max-w-2xl mx-auto text-center">
          <Heading level={2} align="center" eyebrow="Interactive Tool">
            Batching Output Estimator
          </Heading>
          <p className="mt-4 text-slate-500">
            Estimate your daily and weekly concrete output based on batch size,
            cycle time, and operating hours.
          </p>
          <div className="mt-8 bg-white rounded-lg border border-slate-200 h-48 flex items-center justify-center text-slate-400 text-sm">
            Estimator embed — Phase 8
          </div>
          <Button variant="accent" size="md" as="a" href="/tools/batching-output-estimator" className="mt-6">
            Open Full Estimator
          </Button>
        </div>
      </SectionWrapper>

      {/* FAQ */}
      <FAQAccordion
        heading="Batching Plant FAQs"
        background="white"
        faqs={[
          {
            question: "Can you upgrade or extend an existing batching plant?",
            answer:
              "Yes. Many of our projects involve upgrading or extending plants that are already operational — adding silo capacity, replacing conveyors, upgrading control systems, or adding new material handling lines. We survey the existing setup and design the upgrade to integrate with what you have.",
          },
          {
            question: "What output can a typical batching plant achieve?",
            answer:
              "Output depends on mixer size, cycle time, and how the plant is configured. A well-designed readymix plant with a 2m³ mixer can typically produce 60–100m³ per day on a single shift. Our output estimator tool can help you model different configurations.",
          },
          {
            question: "Do you supply the control system?",
            answer:
              "Yes. We can supply a fully integrated batching control system with automated weighing, batch recording, and mix design storage. We also work with third-party control system providers if you have an existing preferred platform.",
          },
          {
            question: "How long does a batching plant installation take?",
            answer:
              "A typical plant installation takes 2–4 weeks on site, depending on complexity and site preparation. The fabrication lead time before that is usually 10–14 weeks from confirmed order.",
          },
          {
            question: "What ongoing support do you offer?",
            answer:
              "We supply spare parts for all the equipment we install, and as the official MIX srl agent for the UK and Ireland, we carry a wide range of silo and batching plant components. We also offer maintenance and inspection services.",
          },
        ]}
      />

      {/* CTA */}
      <CtaBand
        heading="Planning a Batching Plant Project?"
        subtitle="Whether it's a new installation, upgrade, or replacement — tell us about your requirements and we'll put together a proposal."
      />
    </PillarPageLayout>
  );
}