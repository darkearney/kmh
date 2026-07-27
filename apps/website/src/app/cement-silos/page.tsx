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
  title: "Cement Silos — Designed & Manufactured for Concrete, Quarry & Construction",
  description:
    "Vertical, horizontal & modular cement silos. Designed, fabricated & installed across Ireland and the UK. Capacities from 30 to 300+ tonnes.",
  path: "/cement-silos",
});

export default function CementSilosPage() {
  return (
    <PillarPageLayout
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Cement Silos" },
      ]}
      eyebrow="Storage Silos"
      title="Cement Silos"
      intro="Purpose-built cement storage silos for concrete batching plants, quarrying operations, and construction material supply. Every silo is designed around your site constraints, capacity requirements, and material handling setup."
    >
      {/* Type cards — links to child pages */}
      <TypeCardsGrid
        heading="Silo Types & Configurations"
        eyebrow="Choose Your Configuration"
        background="light"
        columns={3}
        cards={[
          {
            title: "Vertical Cement Silos",
            description:
              "Standard bolt-together and welded vertical silos from 30t to 300+ tonnes. The most common configuration for batching plants and cement terminals.",
            href: "/cement-silos/vertical",
          },
          {
            title: "Horizontal Cement Silos",
            description:
              "Low-profile silos for sites with height restrictions or where ground-level filling is preferred. Ideal for portable and semi-permanent setups.",
            href: "/cement-silos/horizontal",
          },
          {
            title: "Modular & Relocatable Silos",
            description:
              "Designed for rapid deployment and site-to-site relocation. Bolt-together construction with integrated steelwork and access platforms.",
            href: "/cement-silos/modular",
          },
        ]}
      />

      {/* Overview narrative */}
      <SectionWrapper background="white" padding="md">
        <div className="lg:flex lg:gap-16">
          <div className="lg:w-1/2">
            <Heading level={2} eyebrow="Engineering">
              Built for Your Operation
            </Heading>
            <p className="mt-4 text-slate-600 leading-relaxed">
              Every cement silo we manufacture starts with a site survey and a
              conversation about how your operation runs. Cement type, delivery
              frequency, fill method, discharge rate, environmental conditions —
              all of this shapes the final design.
            </p>
            <p className="mt-4 text-slate-600 leading-relaxed">
              We handle the full scope: structural design and calculations,
              fabrication at our own facility, delivery, crane installation, and
              commissioning. One team, one point of responsibility, from first
              enquiry to an operational silo on your site.
            </p>
            <Button variant="primary" size="md" as="a" href="/contact" className="mt-6">
              Discuss Your Requirements
            </Button>
          </div>
          <div className="mt-8 lg:mt-0 lg:w-1/2">
            <div className="bg-slate-100 rounded-lg aspect-[4/3] flex items-center justify-center text-slate-400 text-sm">
              Silo fabrication / installation photo
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* Specifications */}
      <SpecTable
        heading="Typical Specification Range"
        eyebrow="Technical Data"
        background="light"
        specs={[
          { label: "Capacity range", value: "30 tonnes to 300+ tonnes" },
          { label: "Diameter range", value: "2.5m to 4.0m" },
          { label: "Construction", value: "Welded or bolt-together segmental" },
          { label: "Shell material", value: "S275 / S355 structural steel" },
          { label: "Internal lining", value: "Shot-blasted, optional epoxy coating" },
          { label: "Cone angle", value: "55° to 65° (material dependent)" },
          { label: "Discharge", value: "Butterfly valve, slide gate, or screw conveyor" },
          { label: "Protection", value: "Pressure relief valve, bin vent filter, level indicator" },
          { label: "Access", value: "Roof hatch, side inspection doors, caged ladder" },
          { label: "Finish", value: "Primer + polyurethane topcoat (RAL colour to spec)" },
        ]}
        note="Specifications vary by application. All silos are designed to site-specific loading and environmental conditions."
      />

      {/* Tool preview */}
      <SectionWrapper background="white" padding="md">
        <div className="max-w-2xl mx-auto text-center">
          <Heading level={2} align="center" eyebrow="Interactive Tool">
            Silo Capacity Calculator
          </Heading>
          <p className="mt-4 text-slate-500">
            Work out the storage capacity you need based on your material type,
            daily consumption, and delivery schedule.
          </p>
          <div className="mt-8 bg-slate-100 rounded-lg h-48 flex items-center justify-center text-slate-400 text-sm">
            Calculator embed — Phase 8
          </div>
          <Button variant="accent" size="md" as="a" href="/tools/silo-capacity-calculator" className="mt-6">
            Open Full Calculator
          </Button>
        </div>
      </SectionWrapper>

      {/* FAQ */}
      <FAQAccordion
        heading="Cement Silo FAQs"
        background="light"
        faqs={[
          {
            question: "What capacity cement silo do I need?",
            answer:
              "This depends on your daily cement consumption, delivery frequency, and whether you need buffer stock. A typical readymix batching plant running 50–80m³ per day will usually need 60–100 tonnes of cement storage. Our calculator can help you work out the right capacity for your operation.",
          },
          {
            question: "How long does a cement silo last?",
            answer:
              "A well-maintained steel cement silo will typically last 25–40 years. The main factors affecting lifespan are the quality of the original fabrication, the paint system, and whether regular inspections and maintenance are carried out — particularly around the cone section, filter, and pressure relief valve.",
          },
          {
            question: "Can you install a silo on an existing site?",
            answer:
              "Yes. Most of our silo installations are on existing operational sites. We survey the site first to assess access for delivery and crane operations, foundation requirements, and any constraints from neighbouring structures or overhead services.",
          },
          {
            question: "Do your silos come with silo protection equipment?",
            answer:
              "Every silo we supply includes the required safety and protection equipment as standard — pressure relief valve, bin vent filter, and high-level indicator. Additional monitoring and aeration systems can be specified depending on the material and application.",
          },
          {
            question: "What is the lead time for a new cement silo?",
            answer:
              "Typical lead time from confirmed order to delivery is 8–12 weeks, depending on size and specification. We can often accommodate shorter timelines for standard configurations.",
          },
          {
            question: "Do you offer silo repairs and maintenance?",
            answer:
              "Yes. We offer inspection, maintenance, and repair services for existing silos — including structural repairs, repainting, filter replacement, and valve servicing. We can also retrofit protection equipment to older silos that may not meet current standards.",
          },
        ]}
      />

      {/* CTA */}
      <CtaBand
        heading="Need a Cement Silo Quote?"
        subtitle="Tell us about your capacity requirements, site conditions, and timeline. We'll come back with a proposal within 48 hours."
      />
    </PillarPageLayout>
  );
}