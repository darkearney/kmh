import type { Metadata } from "next";
import { generatePageMeta } from "@kmh/lib/metadata";
import { PillarPageLayout } from "@/components/layout";
import {
  TypeCardsGrid,
  SpecTable,
  FAQAccordion,
  CtaBand,
} from "@/components/sections";
import { SectionWrapper, Heading, Button } from "@/components/ui";

export const metadata: Metadata = generatePageMeta({
  title: "Aggregate Silos & Bins — Storage for Sand, Gravel & Crushed Stone",
  description:
    "Heavy-duty aggregate storage silos and bins for quarrying, readymix, and construction operations. Designed, fabricated & installed across Ireland and the UK.",
  path: "/aggregate-silos",
});

export default function AggregateSilosPage() {
  return (
    <PillarPageLayout
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Aggregate Silos" },
      ]}
      eyebrow="Storage Solutions"
      title="Aggregate Silos & Storage Bins"
      intro="Heavy-duty storage for sand, gravel, crushed stone, and recycled aggregates. Built for the demands of quarrying, readymix, and construction material supply operations."
    >
      {/* Type cards */}
      <TypeCardsGrid
        heading="Storage Configurations"
        eyebrow="Choose Your Setup"
        background="light"
        columns={3}
        cards={[
          {
            title: "Vertical Aggregate Silos",
            description:
              "Enclosed vertical storage for controlled aggregate handling. Keeps material dry and segregated, with metered discharge for batching integration.",
            href: "/aggregate-silos/vertical",
          },
          {
            title: "Hopper-Style Bins",
            description:
              "Open-top or covered storage hoppers for high-volume aggregate operations. Quick fill via loader or conveyor, gravity discharge to belt or skip.",
            href: "/aggregate-silos/hopper-style",
          },
          {
            title: "Modular Storage Systems",
            description:
              "Multi-bay modular bin systems for operations handling several aggregate grades. Bolt-together construction for easy expansion or relocation.",
            href: "/aggregate-silos/modular",
          },
        ]}
      />

      {/* Overview */}
      <SectionWrapper background="white" padding="md">
        <div className="lg:flex lg:gap-16">
          <div className="lg:w-1/2">
            <Heading level={2} eyebrow="Why It Matters">
              Aggregate Storage Done Right
            </Heading>
            <p className="mt-4 text-slate-600 leading-relaxed">
              Poor aggregate storage costs you money in material
              contamination, moisture variability, and production downtime.
              Properly engineered storage keeps grades segregated, controls
              moisture content, and ensures consistent feed to your batching
              or processing plant.
            </p>
            <p className="mt-4 text-slate-600 leading-relaxed">
              We design aggregate storage around the specific materials you
              handle, your throughput requirements, and how the storage
              integrates with your wider material handling flow — whether
              that is loader-fed bins, conveyor-fed silos, or a combination
              of both.
            </p>
            <Button variant="primary" size="md" as="a" href="/contact" className="mt-6">
              Discuss Your Requirements
            </Button>
          </div>
          <div className="mt-8 lg:mt-0 lg:w-1/2">
            <div className="bg-slate-100 rounded-lg aspect-[4/3] flex items-center justify-center text-slate-400 text-sm">
              Aggregate storage installation photo
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* Specs */}
      <SpecTable
        heading="Typical Specification Range"
        eyebrow="Technical Data"
        background="light"
        specs={[
          { label: "Capacity range", value: "20m³ to 200m³ per bay" },
          { label: "Materials stored", value: "Sand, gravel, crushed rock, recycled aggregates, stone dust" },
          { label: "Construction", value: "Welded steel with wear-resistant lining options" },
          { label: "Fill method", value: "Loader, conveyor, or grab crane" },
          { label: "Discharge", value: "Gravity via gate valve, belt feeder, or vibrating feeder" },
          { label: "Lining options", value: "Hardox wear plate, UHMWPE, or ceramic tile for abrasive materials" },
          { label: "Drainage", value: "Perforated floor or drainage channels for moisture control" },
          { label: "Covers", value: "Open-top, partial roof, or fully enclosed (application dependent)" },
          { label: "Finish", value: "Primer + polyurethane topcoat or hot-dip galvanised" },
        ]}
        note="All dimensions and capacities are indicative. Each storage system is designed to your specific operation and materials."
      />

      {/* FAQ */}
      <FAQAccordion
        heading="Aggregate Storage FAQs"
        background="white"
        faqs={[
          {
            question: "How do I prevent cross-contamination between aggregate grades?",
            answer:
              "Proper bin design with adequate dividing walls, correct filling procedures, and appropriate bin geometry all contribute to keeping grades separate. We design bin configurations with these factors in mind, and can include features like extended divider walls and controlled fill points to minimise contamination risk.",
          },
          {
            question: "Do I need covered or enclosed aggregate storage?",
            answer:
              "It depends on the material and the application. For batching plant operations where moisture content affects mix design, covered or enclosed storage is strongly recommended. For general stockpile management, open-top bins may be sufficient. We can advise based on your specific materials and quality requirements.",
          },
          {
            question: "What wear protection is available for abrasive aggregates?",
            answer:
              "For highly abrasive materials like crushed basalt or recycled aggregates, we can line bins with Hardox wear plate, UHMWPE plastic liners, or ceramic tile systems. The right choice depends on the material abrasiveness, impact loading, and expected throughput.",
          },
          {
            question: "Can aggregate bins be integrated with a batching plant?",
            answer:
              "Yes — this is one of the most common configurations. We design aggregate bin systems that feed directly into batching plants via belt conveyor, skip hoist, or drag chain. The bin layout is designed around the plant geometry and required aggregate grades.",
          },
        ]}
      />

      {/* CTA */}
      <CtaBand
        heading="Need Aggregate Storage?"
        subtitle="Tell us about your materials, volumes, and site layout. We'll design a storage solution that fits your operation."
      />
    </PillarPageLayout>
  );
}