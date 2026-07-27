import type { Metadata } from "next";
import { generatePageMeta } from "@kmh/lib/metadata";
import { ChildPageLayout } from "@/components/layout";
import { FAQAccordion, CtaBand } from "@/components/sections";
import { SectionWrapper, Heading, Badge } from "@/components/ui";

export const metadata: Metadata = generatePageMeta({
  title: "Readymix Concrete Batching Plants — Design, Fabrication & Installation",
  description:
    "Complete readymix concrete batching plant systems. Designed around your mixer, aggregate handling, and daily output requirements. Installed and commissioned on site.",
  path: "/batching-plants/readymix",
});

export default function ReadymixBatchingPlantsPage() {
  return (
    <ChildPageLayout
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Batching Plants", href: "/batching-plants" },
        { label: "Readymix Plants" },
      ]}
      eyebrow="Plant Type"
      title="Readymix Concrete Batching Plants"
      intro="High-output batching systems designed around your mixer type, aggregate handling setup, and daily production targets. From standalone cement feed upgrades to complete greenfield plant installations."
      parentLabel="All Batching Plants"
      parentHref="/batching-plants"
      siblings={[
        { label: "Precast Plants", href: "/batching-plants/precast" },
        { label: "Adhesives & Grout", href: "/batching-plants/adhesives-grout" },
        { label: "Fixed Plants", href: "/batching-plants/fixed" },
      ]}
    >
      {/* Main content */}
      <div className="prose">
        <h2>How We Approach Readymix Plant Projects</h2>
        <p>
          Every readymix operation is different. The mixer brand and model, the
          number of aggregate bins, how cement is delivered and stored, the
          water supply arrangement, whether admixtures are used — all of this
          determines the plant layout and specification.
        </p>
        <p>
          We start with a site visit to understand the existing setup (or the
          greenfield site), your target daily output, and any constraints
          around access, services, or planning. From there, our engineering
          team produces a full plant layout drawing with material flow,
          steelwork, and equipment specification.
        </p>

        <h2>Typical Scope of Supply</h2>
        <p>
          A readymix batching plant project from KMH typically includes cement
          storage silos with pneumatic fill systems, screw conveyors from silo
          discharge to the mixer weigh hopper, cement weigh hoppers with load
          cell systems, aggregate storage bins and belt or skip feed systems,
          water metering and admixture dosing, all structural steelwork
          including platforms, walkways and access ladders, and a batching
          control system with mix design storage and batch recording.
        </p>

        <h2>Upgrades and Retrofits</h2>
        <p>
          Not every project is a full new plant. Many of our readymix projects
          involve adding capacity to an existing operation — a second cement
          silo, a replacement screw conveyor, additional aggregate bins, or a
          control system upgrade. We design these upgrades to integrate
          seamlessly with your existing equipment.
        </p>
      </div>

      {/* Key stats */}
      <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { value: "60–120m³", label: "Typical daily output" },
          { value: "30–300t", label: "Silo capacity range" },
          { value: "8–12 weeks", label: "Fabrication lead time" },
          { value: "2–4 weeks", label: "On-site installation" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="bg-slate-50 rounded-lg p-4 text-center border border-slate-200"
          >
            <p className="text-xl font-bold text-navy">{stat.value}</p>
            <p className="mt-1 text-xs text-slate-500">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* FAQ */}
      <div className="mt-12">
        <FAQAccordion
          heading="Readymix Plant FAQs"
          background="light"
          faqs={[
            {
              question: "Can you work with my existing mixer?",
              answer:
                "Yes. We design the cement feed, aggregate handling, and batching systems to integrate with whatever mixer you have — whether it's a truck-mounted mixer, a pan mixer, or a twin-shaft mixer. The plant layout is engineered around your specific equipment.",
            },
            {
              question: "What output can I expect?",
              answer:
                "Output depends on mixer size, cycle time, and operational efficiency. A plant with a 2m³ mixer running 5-minute cycles on a single shift can produce around 80–100m³ per day. Our batching output estimator can help you model different scenarios.",
            },
            {
              question: "Do I need planning permission for a batching plant?",
              answer:
                "In most cases, yes — a batching plant is an industrial installation and will require planning permission. The requirements vary depending on your local authority and whether the site already has an industrial use planning designation. We can advise on the typical requirements but recommend engaging a planning consultant for your specific site.",
            },
          ]}
        />
      </div>
    </ChildPageLayout>
  );
}