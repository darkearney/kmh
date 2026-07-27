import type { Metadata } from "next";
import { generatePageMeta } from "@kmh/lib/metadata";
import { ChildPageLayout } from "@/components/layout";
import { SpecTable, FAQAccordion } from "@/components/sections";
import { Heading } from "@/components/ui";

export const metadata: Metadata = generatePageMeta({
  title: "Adhesive & Grout Batching Plants — Dry-Mix Production Systems",
  description:
    "Batching and blending systems for tile adhesives, grout, render, mortar, and specialist dry-mix products. Precision dosing, dust control, and bagging integration.",
  path: "/batching-plants/adhesives-grout",
});

export default function AdhesivesGroutBatchingPlantsPage() {
  return (
    <ChildPageLayout
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Batching Plants", href: "/batching-plants" },
        { label: "Adhesives & Grout" },
      ]}
      eyebrow="Plant Type"
      title="Adhesive & Grout Batching Plants"
      intro="Batching, weighing, and blending systems for dry-mix manufacturing — tile adhesives, grouts, renders, mortars, and specialist powder products. Engineered for precision dosing, dust containment, and consistent product quality."
      parentLabel="All Batching Plants"
      parentHref="/batching-plants"
      siblings={[
        { label: "Readymix Plants", href: "/batching-plants/readymix" },
        { label: "Precast Plants", href: "/batching-plants/precast" },
        { label: "Fixed Plants", href: "/batching-plants/fixed" },
      ]}
    >
      {/* What makes this different — callout */}
      <div className="mb-12 bg-navy rounded-lg p-6 md:p-8">
        <p className="text-sm font-medium text-amber uppercase tracking-wider mb-2">
          Not Standard Concrete Batching
        </p>
        <p className="text-white leading-relaxed">
          Dry-mix adhesive and grout production is fundamentally different from
          concrete batching. You are handling multiple fine powders — cement,
          fillers, polymers, cellulose ethers, and micro-additives — that
          require precise low-volume dosing, controlled blending sequences,
          and rigorous dust containment. A standard concrete batching plant
          cannot do this. The equipment needs to be designed from the ground
          up for dry powder handling.
        </p>
      </div>

      {/* Multi-material handling */}
      <div className="mb-12">
        <Heading level={2} eyebrow="Material Handling">
          Multiple Materials, One Integrated System
        </Heading>
        <p className="mt-4 text-slate-600 leading-relaxed">
          A typical adhesive or grout formulation uses five to ten different
          raw materials in varying proportions — from bulk cement at hundreds
          of kilograms per batch to polymer additives at fractions of a
          kilogram. The batching system needs to weigh and dose each material
          accurately and deliver them in the correct sequence to the mixer.
        </p>

        <div className="mt-8 space-y-4">
          {[
            {
              material: "Cement & Binders",
              detail: "Bulk storage in sealed silos with pneumatic fill, screw conveyor discharge, and load cell weighing. Multiple silos for different binder types (OPC, white cement, GGBS).",
            },
            {
              material: "Fillers & Sands",
              detail: "Dried and graded sands and mineral fillers stored in bins or silos with vibrating feeder or screw discharge. Moisture control is critical for product consistency.",
            },
            {
              material: "Polymers & Additives",
              detail: "Low-volume, high-value additives requiring micro-dosing systems with accuracy to within a few grams. Sealed storage to prevent moisture absorption and contamination.",
            },
            {
              material: "Fibres & Reinforcement",
              detail: "Polypropylene or glass fibres dosed by weight into the mixer at the correct point in the blending cycle to ensure even distribution without fibre balling.",
            },
          ].map((item) => (
            <div key={item.material} className="flex gap-4 p-4 bg-slate-50 rounded-lg border border-slate-200">
              <div className="flex-shrink-0 w-2 rounded-full bg-amber" />
              <div>
                <h3 className="text-sm font-semibold text-navy">{item.material}</h3>
                <p className="mt-1 text-sm text-slate-600">{item.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="prose">
        <h2>Downstream Integration</h2>
        <p>
          The batching and blending system is only one part of a dry-mix
          production line. We design our plants to interface with ribbon
          blenders, ploughshare mixers, or paddle blenders for the mixing
          stage, and with bagging machines, palletisers, and bulk filling
          systems for the packaging stage. The entire material flow from
          raw material storage through to finished product packaging is
          engineered as a single system.
        </p>

        <h2>Dust Containment</h2>
        <p>
          Fine powder handling generates significant dust at every transfer
          point. Every silo vent, weigh hopper inlet, mixer feed point, and
          bagging station needs effective dust extraction and filtration. We
          design the dust containment as an integral part of the plant, not
          as an afterthought — with extraction points sized for the actual
          airflow at each transfer point and filtration systems that meet
          environmental and workplace exposure limits.
        </p>

        <h2>Recipe Management</h2>
        <p>
          Adhesive and grout manufacturers typically produce dozens of
          different products from the same plant. The control system needs
          to store and manage a large library of recipes, handle recipe
          versioning when formulations change, and produce full batch
          records for quality traceability. We can supply control systems
          with recipe management built in, or interface with your existing
          ERP or production management system.
        </p>
      </div>

      {/* Specs */}
      <div className="mt-12">
        <SpecTable
          heading="Typical System Specification"
          eyebrow="Technical Data"
          background="light"
          specs={[
            { label: "Primary binder storage", value: "2–6 sealed silos, 30–100t each" },
            { label: "Filler/sand storage", value: "Bins or silos with dried, graded material" },
            { label: "Additive dosing", value: "Micro-dosing systems, accuracy ±5g to ±50g" },
            { label: "Weighing", value: "Multi-stage load cell systems for each material group" },
            { label: "Mixing", value: "Interface with ribbon, ploughshare, or paddle blender" },
            { label: "Output", value: "Configurable for bagging (5–50kg), big bag, or bulk tanker" },
            { label: "Control", value: "PLC with recipe management, batch recording, and reporting" },
            { label: "Dust containment", value: "Extraction and filtration at all transfer points" },
          ]}
          note="Every dry-mix plant is designed to the specific product range and production volumes. Contact us to discuss your requirements."
        />
      </div>

      {/* FAQ */}
      <div className="mt-12">
        <FAQAccordion
          heading="Adhesive & Grout Plant FAQs"
          background="white"
          faqs={[
            {
              question: "Can one plant produce multiple product types?",
              answer:
                "Yes — this is standard for dry-mix manufacturing. The control system stores multiple recipes and the operator selects the product to batch. Changeover between products typically requires a short mixer clean-out cycle but no mechanical changes to the plant.",
            },
            {
              question: "What about cross-contamination between products?",
              answer:
                "Cross-contamination is managed through mixer clean-out procedures between product changes, dedicated storage for materials that must not be mixed, and controlled material flow paths. For products with strict contamination requirements (e.g., white cement products), we can design segregated material handling paths.",
            },
            {
              question: "Do you supply the mixer?",
              answer:
                "We design the batching system to interface with your chosen mixer, but we can also source and supply the mixer as part of a complete plant package. The mixer type — ribbon blender, ploughshare, or paddle — depends on your product types and production volumes.",
            },
            {
              question: "What throughput can we expect?",
              answer:
                "Throughput depends on batch size, mixing time, and packaging speed. A well-designed plant can typically produce 5–15 tonnes per hour of finished product, depending on the product type and packaging format. We can model throughput scenarios for your specific product range.",
            },
          ]}
        />
      </div>
    </ChildPageLayout>
  );
}