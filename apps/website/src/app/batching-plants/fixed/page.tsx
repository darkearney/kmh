import type { Metadata } from "next";
import { generatePageMeta } from "@kmh/lib/metadata";
import { ChildPageLayout } from "@/components/layout";
import { SpecTable, FAQAccordion } from "@/components/sections";
import { SectionWrapper, Heading, Button } from "@/components/ui";

export const metadata: Metadata = generatePageMeta({
  title: "Fixed Concrete Batching Plants — Permanent High-Output Installations",
  description:
    "Fixed and static batching plants for continuous concrete production. High output, minimal downtime, and full integration with cement silos, aggregate storage, and material handling.",
  path: "/batching-plants/fixed",
});

export default function FixedBatchingPlantsPage() {
  return (
    <ChildPageLayout
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Batching Plants", href: "/batching-plants" },
        { label: "Fixed Plants" },
      ]}
      eyebrow="Plant Type"
      title="Fixed Concrete Batching Plants"
      intro="Permanent high-output batching installations designed for continuous concrete production. Engineered for reliability, production efficiency, and seamless integration with your bulk material storage and handling systems."
      parentLabel="All Batching Plants"
      parentHref="/batching-plants"
      siblings={[
        { label: "Readymix Plants", href: "/batching-plants/readymix" },
        { label: "Precast Plants", href: "/batching-plants/precast" },
        { label: "Adhesives & Grout", href: "/batching-plants/adhesives-grout" },
      ]}
    >
      {/* Fixed vs Mobile comparison */}
      <div className="mb-12">
        <Heading level={2} eyebrow="Understanding the Difference">
          Fixed vs Mobile Batching Plants
        </Heading>
        <p className="mt-4 text-slate-600 leading-relaxed">
          A fixed batching plant is a permanent installation designed for
          continuous, high-volume concrete production over many years. Unlike
          mobile or relocatable plants, a fixed plant is built on permanent
          foundations with the infrastructure to support maximum production
          efficiency and minimal downtime.
        </p>

        <div className="mt-8 overflow-x-auto">
          <table className="w-full text-sm border border-slate-200 rounded-lg overflow-hidden">
            <thead>
              <tr className="bg-navy text-white">
                <th className="px-4 py-3 text-left font-medium">Factor</th>
                <th className="px-4 py-3 text-left font-medium">Fixed Plant</th>
                <th className="px-4 py-3 text-left font-medium">Mobile Plant</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {[
                { factor: "Output capacity", fixed: "High — designed for continuous production", mobile: "Moderate — limited by transport dimensions" },
                { factor: "Service life", fixed: "20–30+ years on one site", mobile: "Designed for relocation every 1–5 years" },
                { factor: "Foundation", fixed: "Permanent reinforced concrete", mobile: "Temporary pads or compacted base" },
                { factor: "Storage capacity", fixed: "Large — multiple silos and aggregate bins", mobile: "Limited by transport constraints" },
                { factor: "Automation", fixed: "Full — integrated control systems", mobile: "Basic to moderate" },
                { factor: "Planning", fixed: "Full planning permission required", mobile: "May qualify for temporary permissions" },
              ].map((row, i) => (
                <tr key={row.factor} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                  <td className="px-4 py-3 font-medium text-navy">{row.factor}</td>
                  <td className="px-4 py-3 text-slate-600">{row.fixed}</td>
                  <td className="px-4 py-3 text-slate-600">{row.mobile}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Content */}
      <div className="prose">
        <h2>What We Supply for Fixed Plant Projects</h2>
        <p>
          A fixed batching plant project from KMH covers the complete material
          handling and storage infrastructure around the mixer. This typically
          includes cement storage silos with pneumatic fill systems and screw
          conveyor discharge, aggregate storage bins with belt conveyor or
          skip hoist feed, cement and aggregate weigh hoppers with load cell
          weighing systems, water metering and admixture dosing equipment,
          all structural steelwork including platforms, walkways, access
          ladders, and handrails, and a batching control system with
          automated weighing, mix design storage, and batch recording.
        </p>
        <p>
          We design the plant layout to optimise material flow, minimise
          handling distances, and ensure safe access for operation and
          maintenance. The layout drawing integrates with your existing
          site infrastructure — access roads, service connections, drainage,
          and any neighbouring structures.
        </p>

        <h2>Designed for Continuous Operation</h2>
        <p>
          Fixed plants need to run reliably for years with minimal unplanned
          downtime. This means specifying components for long service life
          rather than minimum cost, designing for easy maintenance access
          (you should not need to shut down the plant to change a filter or
          grease a bearing), building in redundancy where practical (dual
          cement feed, standby compressor), and using robust structural
          steelwork designed for the full wind, snow, and seismic loading
          over a 25+ year design life.
        </p>

        <h2>Upgrades to Existing Fixed Plants</h2>
        <p>
          Many of our fixed plant projects involve upgrading or extending an
          existing installation rather than building from scratch. Common
          upgrade projects include adding cement silo capacity, replacing
          aging screw conveyors or belt conveyors, upgrading the control
          system from manual to automated batching, adding new aggregate
          bins for additional material grades, and retrofitting silo
          protection equipment to meet current safety standards.
        </p>
      </div>

      {/* Key stats */}
      <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { value: "80–200m³", label: "Typical daily output" },
          { value: "25+ years", label: "Design life" },
          { value: "10–14 weeks", label: "Fabrication lead time" },
          { value: "2–6 weeks", label: "On-site installation" },
        ].map((stat) => (
          <div key={stat.label} className="bg-slate-50 rounded-lg p-4 text-center border border-slate-200">
            <p className="text-xl font-bold text-navy">{stat.value}</p>
            <p className="mt-1 text-xs text-slate-500">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Aftercare cross-sell */}
      <div className="mt-12 bg-slate-50 rounded-lg border border-slate-200 p-6">
        <Heading level={3}>
          Spare Parts & Aftercare
        </Heading>
        <p className="mt-2 text-sm text-slate-600">
          As the official MIX srl agent for the UK and Ireland, we supply
          spare parts for silos, valves, filters, and monitoring equipment.
          We also offer scheduled maintenance and inspection services for
          fixed batching plant installations.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Button variant="accent" size="md" as="a" href="/spares">
            Browse Spare Parts
          </Button>
          <Button variant="secondary" size="md" as="a" href="/contact">
            Book an Inspection
          </Button>
        </div>
      </div>

      {/* FAQ */}
      <div className="mt-12">
        <FAQAccordion
          heading="Fixed Plant FAQs"
          background="light"
          faqs={[
            {
              question: "Do fixed batching plants integrate with existing silos and mixers?",
              answer:
                "Yes. Many of our projects involve designing new material handling and batching infrastructure around an existing mixer or integrating with existing silo installations. We survey the existing equipment and design the new systems to interface with what you have.",
            },
            {
              question: "What planning permissions are needed?",
              answer:
                "A fixed batching plant is a permanent industrial installation and will require full planning permission in most jurisdictions. The requirements vary depending on your local authority and the site's existing planning designation. We can advise on the typical requirements but recommend engaging a planning consultant for your specific site.",
            },
            {
              question: "How do you handle the installation on a live site?",
              answer:
                "Most of our fixed plant installations are on sites that are already operational. We plan the installation in phases to minimise disruption — typically fabricating and pre-assembling as much as possible off-site, then installing during planned shutdowns or in a sequence that allows existing production to continue.",
            },
            {
              question: "What ongoing maintenance is required?",
              answer:
                "Fixed plants should have a scheduled maintenance programme covering filters, valves, conveyor bearings and drives, weigh system calibration, and structural inspections. We can provide a recommended maintenance schedule specific to your plant and offer spare parts and service support on an ongoing basis.",
            },
          ]}
        />
      </div>
    </ChildPageLayout>
  );
}