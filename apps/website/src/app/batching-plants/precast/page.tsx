import type { Metadata } from "next";
import { generatePageMeta } from "@kmh/lib/metadata";
import { ChildPageLayout } from "@/components/layout";
import { FAQAccordion } from "@/components/sections";
import { Heading, Badge } from "@/components/ui";

export const metadata: Metadata = generatePageMeta({
  title: "Precast Concrete Batching Plants — Precision Batching for Precast Manufacturing",
  description:
    "Batching plant systems for precast concrete manufacturing. Precision weighing, multiple mix design storage, and integration with casting operations. Designed and installed across Ireland and the UK.",
  path: "/batching-plants/precast",
});

export default function PrecastBatchingPlantsPage() {
  return (
    <ChildPageLayout
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Batching Plants", href: "/batching-plants" },
        { label: "Precast Plants" },
      ]}
      eyebrow="Plant Type"
      title="Precast Concrete Batching Plants"
      intro="Batching systems built for the tighter tolerances, faster cycles, and consistent quality that precast manufacturing demands. Engineered to integrate with your casting operations, moulds, and production workflow."
      parentLabel="All Batching Plants"
      parentHref="/batching-plants"
      siblings={[
        { label: "Readymix Plants", href: "/batching-plants/readymix" },
        { label: "Adhesives & Grout", href: "/batching-plants/adhesives-grout" },
        { label: "Fixed Plants", href: "/batching-plants/fixed" },
      ]}
    >
      {/* What makes precast different */}
      <div className="mb-12">
        <Heading level={2} eyebrow="Why Precast is Different">
          Not the Same as Readymix
        </Heading>
        <p className="mt-4 text-slate-600 leading-relaxed">
          A readymix batching plant and a precast batching plant may look
          similar on paper, but the operational requirements are fundamentally
          different. Precast manufacturing needs tighter mix tolerances,
          faster batch-to-batch changeover, multiple mix designs stored and
          recalled on demand, and integration with a downstream production
          line rather than truck loading.
        </p>
        <p className="mt-4 text-slate-600 leading-relaxed">
          Getting the batching system wrong in a precast environment means
          rejected product, wasted curing time, and production downtime. We
          design precast batching systems around your specific product range,
          mix requirements, and production cycle.
        </p>
      </div>

      {/* Requirements-driven grid */}
      <div className="mb-12">
        <Heading level={2} eyebrow="Requirements">
          What a Precast Plant Needs to Deliver
        </Heading>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            {
              badge: "Precision",
              title: "Accurate, Repeatable Weighing",
              desc: "Load cell weighing systems with tolerances tighter than standard readymix. Every batch matches the mix design within defined limits, batch after batch.",
            },
            {
              badge: "Flexibility",
              title: "Multiple Mix Design Storage",
              desc: "Precast factories typically run several different concrete mixes in a single shift. The control system stores and recalls mix designs instantly, with no manual re-entry.",
            },
            {
              badge: "Speed",
              title: "Fast Cycle Times",
              desc: "Precast production is driven by mould turnaround. The batching system needs to deliver concrete to the casting area without becoming the bottleneck in the production cycle.",
            },
            {
              badge: "Integration",
              title: "Casting Line Interface",
              desc: "The batching plant feeds directly into your casting process — whether that is a skip, bucket, pump, or overhead distribution system. We design the interface to suit your production line.",
            },
            {
              badge: "Quality",
              title: "Admixture & Water Control",
              desc: "Precise admixture dosing and water metering to achieve consistent slump, strength, and finish quality across different product types and mix designs.",
            },
            {
              badge: "Records",
              title: "Batch Recording & Traceability",
              desc: "Full batch records with timestamps, actual weights, and mix identification. Essential for precast quality management systems and product certification.",
            },
          ].map((item) => (
            <div key={item.title} className="bg-white rounded-lg p-5 border border-slate-200">
              <Badge variant="amber" size="sm">{item.badge}</Badge>
              <h3 className="mt-3 text-base font-semibold text-navy">{item.title}</h3>
              <p className="mt-2 text-sm text-slate-500">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="prose">
        <h2>Typical Scope of Supply</h2>
        <p>
          A precast batching plant project typically includes cement storage
          silos with pneumatic fill and screw conveyor discharge, aggregate
          storage bins with belt or skip feed to the weigh hopper, precision
          weighing systems for cement, aggregates, water, and admixtures,
          a batching control system with mix design storage, batch recording,
          and production reporting, structural steelwork including platforms,
          walkways, and access ladders, and all mechanical and electrical
          interfaces with the mixer and casting line.
        </p>
        <p>
          We also supply systems for precast operations that use multiple
          binder types — cement, GGBS, fly ash, or microsilica — with
          individual storage and weighing for each material.
        </p>

        <h2>Indoor and Compact Layouts</h2>
        <p>
          Many precast operations run inside factory buildings with limited
          headroom and floor space. We design compact plant layouts that fit
          within existing building envelopes, with material handling routes
          that work around columns, cranes, and other fixed equipment. Where
          silos cannot be positioned inside the building, we design external
          silo installations with enclosed conveyor connections through the
          building wall.
        </p>
      </div>

      {/* FAQ */}
      <div className="mt-12">
        <FAQAccordion
          heading="Precast Plant FAQs"
          background="light"
          faqs={[
            {
              question: "Can you integrate with our existing mixer?",
              answer:
                "Yes. We design the cement feed, aggregate handling, and batching systems to integrate with whatever mixer you have — pan mixer, twin-shaft, planetary, or ring-pan. The plant layout is engineered around your specific equipment and production flow.",
            },
            {
              question: "How many mix designs can the control system handle?",
              answer:
                "Modern batching control systems can store hundreds of mix designs. The operator selects the required mix from a list, and the system automatically adjusts all material weights and sequences. Changeover between mixes takes seconds.",
            },
            {
              question: "Do you supply the control system?",
              answer:
                "Yes. We can supply a fully integrated batching control system with automated weighing, batch recording, and production reporting. We also work with third-party control system providers if you have an existing preferred platform or need to integrate with a factory-wide MES system.",
            },
            {
              question: "Can the plant handle self-compacting concrete (SCC)?",
              answer:
                "Yes. SCC mixes require precise control of water content, admixture dosing, and fines ratio. The weighing and dosing systems we specify are designed to handle the tighter tolerances that SCC production demands.",
            },
          ]}
        />
      </div>
    </ChildPageLayout>
  );
}