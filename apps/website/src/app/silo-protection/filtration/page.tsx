import type { Metadata } from "next";
import { generatePageMeta } from "@kmh/lib/metadata";
import { ChildPageLayout } from "@/components/layout";
import { SpecTable, FAQAccordion } from "@/components/sections";
import { SectionWrapper, Heading, Button } from "@/components/ui";

export const metadata: Metadata = generatePageMeta({
  title: "Silo Dust Filters & Filtration Systems — Bin Vent Filters for Cement Silos",
  description:
    "Bin vent dust filtration systems for cement silos. Reverse-jet pulse cleaning filters, replacement elements, and complete filtration units. Official MIX srl agent.",
  path: "/silo-protection/filtration",
});

export default function FiltrationPage() {
  return (
    <ChildPageLayout
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Silo Protection", href: "/silo-protection" },
        { label: "Filtration" },
      ]}
      eyebrow="Protection Systems"
      title="Silo Dust Filters & Filtration"
      intro="Bin vent filtration systems that capture dust-laden air during pneumatic silo filling. We supply complete filter units, replacement elements, and retrofit installations for cement, lime, and powder silos."
      parentLabel="All Silo Protection"
      parentHref="/silo-protection"
      siblings={[
        { label: "Pressure Relief Valves", href: "/silo-protection/pressure-relief-valves" },
        { label: "Level Monitoring", href: "/silo-protection/level-monitoring" },
        { label: "Aeration", href: "/silo-protection/aeration" },
      ]}
    >
      <div className="prose">
        <h2>How Silo Filtration Works</h2>
        <p>
          When a silo is filled pneumatically, the incoming material displaces
          a large volume of air from inside the silo. This displaced air is
          laden with fine dust particles — cement dust, in most cases — that
          must be captured before the air is vented to atmosphere.
        </p>
        <p>
          A bin vent filter sits on top of the silo and passes the displaced
          air through filter elements (cartridges or bags) that capture the
          dust. The cleaned air exits to atmosphere. Periodically, a
          reverse-jet pulse of compressed air cleans the filter elements by
          blowing the accumulated dust cake back into the silo.
        </p>

        <h2>When to Replace Your Filter Elements</h2>
        <p>
          Filter elements have a finite service life and their performance
          degrades over time. Common signs that replacement is needed include
          visible dust emission from the filter exhaust during or after
          filling, rising differential pressure across the filter (measured by
          a pressure gauge or switch if fitted), dust accumulation around the
          filter housing or on the silo roof, and longer silo fill times as
          back-pressure restricts airflow.
        </p>
        <p>
          As a general guideline, filter elements should be inspected annually
          and replaced every 2–4 years depending on the fill frequency and
          material. High-throughput silos that fill daily may need more
          frequent replacement.
        </p>

        <h2>Complete Units & Replacement Elements</h2>
        <p>
          We supply both complete bin vent filter units for new installations
          and replacement filter elements for existing units. As the official
          MIX srl agent for the UK and Ireland, we carry MIX filter cartridges
          and elements in stock. We can also source compatible elements for
          filters from other manufacturers — send us the make and model and
          we will identify the right replacement.
        </p>
      </div>

      {/* Cross-sell to spare parts */}
      <div className="mt-12 bg-slate-50 rounded-lg border border-slate-200 p-6">
        <Heading level={3}>
          Order Replacement Filters
        </Heading>
        <p className="mt-2 text-sm text-slate-600">
          Browse our range of filter elements, cartridges, and complete
          filtration units. Most common items available for next-day dispatch.
        </p>
        <Button variant="accent" size="md" as="a" href="/spares/filters" className="mt-4">
          Browse Filters & Filtration Parts
        </Button>
      </div>

      {/* Specs */}
      <div className="mt-12">
        <SpecTable
          heading="Filter Specifications"
          eyebrow="Technical Data"
          background="white"
          specs={[
            { label: "Filter type", value: "Reverse-jet pulse cartridge" },
            { label: "Media", value: "Polyester spunbond (standard) or PTFE membrane (high-efficiency)" },
            { label: "Cleaning", value: "Automatic compressed air pulse cleaning" },
            { label: "Air supply", value: "6 bar clean, dry compressed air" },
            { label: "Connection", value: "Standard flange mounting to silo roof nozzle" },
            { label: "Filtration area", value: "3m² to 25m² depending on silo size and fill rate" },
            { label: "Emission standard", value: "< 10mg/m³ clean-side emission (PTFE media)" },
            { label: "Monitoring", value: "Optional differential pressure switch for element condition" },
          ]}
          note="Specifications for MIX srl filter units. Compatible replacements available for other manufacturers."
        />
      </div>

      {/* FAQ */}
      <div className="mt-12">
        <FAQAccordion
          heading="Filtration FAQs"
          background="light"
          faqs={[
            {
              question: "Can you supply filters for non-MIX silos?",
              answer:
                "Yes. While we are the official MIX srl agent, we can source compatible filter elements and complete units for silos from other manufacturers. Send us the filter housing make and model, or the element dimensions, and we will identify the right replacement.",
            },
            {
              question: "How do I size a filter for my silo?",
              answer:
                "Filter sizing depends on the silo volume, the pneumatic fill rate (typically expressed in tonnes per hour), and the material being stored. As a rough guide, a 100-tonne cement silo being filled at 60t/hr will need approximately 10–15m² of filtration area. We can help you size the correct unit.",
            },
            {
              question: "What compressed air supply do I need?",
              answer:
                "Most reverse-jet filters require 6 bar of clean, dry compressed air. The air consumption is relatively low — typically 50–100 litres per pulse — but the supply must be reliable and free of moisture and oil. If your existing compressor is marginal, we can advise on requirements.",
            },
          ]}
        />
      </div>
    </ChildPageLayout>
  );
}