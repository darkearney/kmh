import type { Metadata } from "next";
import { generatePageMeta } from "@kmh/lib/metadata";
import { ChildPageLayout } from "@/components/layout";
import { SpecTable, FAQAccordion, CtaBand } from "@/components/sections";
import { SectionWrapper, Heading } from "@/components/ui";

export const metadata: Metadata = generatePageMeta({
  title: "Vertical Cement Silos — Welded & Bolt-Together Configurations",
  description:
    "Vertical cement silos from 30 to 300+ tonnes. Welded and bolt-together construction. Designed, fabricated & installed for concrete batching plants and cement terminals.",
  path: "/cement-silos/vertical",
});

export default function VerticalCementSilosPage() {
  return (
    <ChildPageLayout
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Cement Silos", href: "/cement-silos" },
        { label: "Vertical Cement Silos" },
      ]}
      eyebrow="Configuration"
      title="Vertical Cement Silos"
      intro="The most common silo configuration for batching plants and cement storage facilities. Available in welded and bolt-together construction, from 30 to 300+ tonnes capacity."
      parentLabel="All Cement Silos"
      parentHref="/cement-silos"
      siblings={[
        { label: "Horizontal Silos", href: "/cement-silos/horizontal" },
        { label: "Modular & Relocatable", href: "/cement-silos/modular" },
      ]}
    >
      {/* Main content */}
      <div className="prose">
        <h2>Welded vs Bolt-Together Construction</h2>
        <p>
          Vertical cement silos can be fabricated as fully welded single-piece
          units or as bolt-together segmental silos. The right choice depends
          on your site access, installation constraints, and whether you need
          the silo to be relocatable.
        </p>
        <p>
          Welded silos are fabricated as complete units and delivered to site
          by low-loader. They offer maximum structural integrity and a cleaner
          internal finish, but require adequate road access and crane capacity
          for a single-lift installation.
        </p>
        <p>
          Bolt-together silos are delivered in sections and assembled on site.
          This makes them suitable for sites with restricted access or where
          future relocation is planned. Assembly typically takes 2–3 days with
          a mobile crane.
        </p>

        <h2>Applications</h2>
        <p>
          Vertical cement silos are used across a wide range of operations
          including ready-mixed concrete batching plants, precast concrete
          manufacturing facilities, cement distribution terminals, dry mortar
          and adhesive production, and quarrying operations where cement or
          lime storage is required for soil stabilisation.
        </p>

        <h2>Standard Features</h2>
        <p>
          Every vertical silo we supply includes a caged access ladder with
          rest platforms, roof-mounted safety hatch with safety grid, bin vent
          dust filter, pressure/vacuum relief valve, high-level indicator,
          discharge valve (butterfly or slide gate), and full steelwork
          including legs, cross-bracing, and foundation bolt template.
        </p>
      </div>

      {/* Specs — rendered outside prose for full width */}
      <div className="mt-12">
        <SpecTable
          heading="Vertical Silo Specifications"
          eyebrow="Technical Data"
          background="white"
          specs={[
            { label: "Capacity range", value: "30 tonnes to 300+ tonnes" },
            { label: "Diameter", value: "2.5m, 3.0m, 3.5m, or 4.0m" },
            { label: "Height (overall)", value: "8m to 22m depending on capacity" },
            { label: "Shell thickness", value: "5mm to 8mm (capacity dependent)" },
            { label: "Cone angle", value: "55° to 65°" },
            { label: "Leg configuration", value: "4 or 6 legs with cross-bracing" },
            { label: "Fill method", value: "Pneumatic top-fill via 5\" fill pipe" },
            { label: "Discharge height", value: "Typically 3.5m to 4.5m (screw conveyor compatible)" },
          ]}
          note="All dimensions and capacities are indicative. Each silo is designed to your specific requirements."
        />
      </div>

      {/* FAQ */}
      <div className="mt-12">
        <FAQAccordion
          heading="Vertical Silo FAQs"
          background="light"
          faqs={[
            {
              question: "What foundations do I need for a vertical cement silo?",
              answer:
                "This depends on the silo capacity, ground conditions, and local loading requirements. We provide a foundation bolt template and loading data with every silo so your groundworks contractor can design the pad. Typical foundations are reinforced concrete pads with holding-down bolts cast in.",
            },
            {
              question: "Can a vertical silo be relocated?",
              answer:
                "Welded silos can be relocated but require crane capacity for a full lift and suitable transport. Bolt-together silos are specifically designed for relocation — they can be disassembled into sections and re-erected on a new site.",
            },
            {
              question: "What maintenance does a vertical silo need?",
              answer:
                "Regular inspections should cover the filter element, pressure relief valve operation, shell condition (especially around the cone-to-cylinder junction), ladder and platform fixings, and paint condition. We recommend a full inspection at least annually.",
            },
          ]}
        />
      </div>
    </ChildPageLayout>
  );
}