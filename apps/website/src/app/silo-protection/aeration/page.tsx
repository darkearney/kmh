import type { Metadata } from "next";
import { generatePageMeta } from "@kmh/lib/metadata";
import { ChildPageLayout } from "@/components/layout";
import { SpecTable, FAQAccordion } from "@/components/sections";
import { Heading, Button } from "@/components/ui";

export const metadata: Metadata = generatePageMeta({
  title: "Silo Aeration & Flow Aid Systems — Prevent Bridging & Rat-Holing",
  description:
    "Aeration nozzles, pads, and fluidising systems for cement silos. Prevent material bridging, rat-holing, and flow stoppages. Supply, installation & retrofit across UK & Ireland.",
  path: "/silo-protection/aeration",
});

export default function AerationPage() {
  return (
    <ChildPageLayout
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Silo Protection", href: "/silo-protection" },
        { label: "Aeration" },
      ]}
      eyebrow="Flow Aids"
      title="Silo Aeration & Flow Aid Systems"
      intro="Prevent material bridging, rat-holing, and discharge blockages in the silo cone section. Aeration systems introduce controlled low-pressure air to fluidise the stored material and ensure consistent, reliable discharge."
      parentLabel="All Silo Protection"
      parentHref="/silo-protection"
      siblings={[
        { label: "Pressure Relief Valves", href: "/silo-protection/pressure-relief-valves" },
        { label: "Filtration", href: "/silo-protection/filtration" },
        { label: "Level Monitoring", href: "/silo-protection/level-monitoring" },
      ]}
    >
      {/* Problem/solution layout */}
      <div className="mb-12">
        <Heading level={2} eyebrow="The Problem">
          Why Cement Stops Flowing
        </Heading>
        <p className="mt-4 text-slate-600 leading-relaxed">
          Cement is hygroscopic — it absorbs moisture from the air. In the
          damp, variable climates of Ireland and the UK, this is a constant
          challenge. Moisture causes cement to crust on the silo walls, form
          stable bridges across the cone section, and compact into dense
          pockets that resist gravity flow. The result is reduced discharge
          rates, inconsistent batching, and in severe cases, complete
          blockage.
        </p>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              problem: "Bridging",
              desc: "Material forms a stable arch across the cone section. Material above the bridge continues to discharge until a cavity forms, then flow stops completely. The bridge can hold tonnes of material above an empty discharge point.",
              icon: (
                <svg className="w-8 h-8 text-error" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m0-10.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                </svg>
              ),
            },
            {
              problem: "Rat-Holing",
              desc: "Material flows from directly above the outlet, creating a narrow channel (rat-hole) down through the stored material. The rest of the silo contents remain stagnant against the walls, reducing effective capacity and causing material degradation.",
              icon: (
                <svg className="w-8 h-8 text-error" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                </svg>
              ),
            },
            {
              problem: "Wall Build-Up",
              desc: "Moist cement adheres to the silo walls and cone surface, gradually reducing capacity and creating dead zones where old material degrades. Over time, the build-up can become structural, adding unplanned loading to the silo shell.",
              icon: (
                <svg className="w-8 h-8 text-error" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m0-10.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                </svg>
              ),
            },
          ].map((item) => (
            <div key={item.problem} className="bg-white rounded-lg p-5 border border-slate-200 text-center">
              <div className="flex justify-center mb-3">{item.icon}</div>
              <h3 className="text-base font-semibold text-navy">{item.problem}</h3>
              <p className="mt-2 text-sm text-slate-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* The solution */}
      <div className="mb-12">
        <Heading level={2} eyebrow="The Solution">
          How Aeration Fixes It
        </Heading>
        <p className="mt-4 text-slate-600 leading-relaxed">
          Aeration systems work by introducing a thin film of low-pressure
          air between the stored material and the silo wall or cone surface.
          This air film reduces the friction between the powder and the steel,
          allowing the material to flow under gravity. In effect, the
          aeration system makes the cement behave more like a liquid than a
          compacted powder.
        </p>
        <p className="mt-4 text-slate-600 leading-relaxed">
          The key is correct placement and sizing. Aeration nozzles or pads
          are positioned in the cone section where bridging and flow problems
          occur, and the air pressure and volume are set for the specific
          material. Too little air and the flow aid is ineffective; too much
          air and you can fluidise the material so aggressively that it floods
          the discharge point.
        </p>
      </div>

      {/* Aeration vs Vibration */}
      <div className="mb-12">
        <Heading level={2} eyebrow="Comparison">
          Aeration vs Vibration
        </Heading>
        <p className="mt-4 text-slate-600 leading-relaxed mb-6">
          Two approaches to flow aid, with different use cases:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg p-6 border-2 border-amber/30">
            <h3 className="text-base font-semibold text-navy">Aeration (Recommended)</h3>
            <ul className="mt-3 space-y-2">
              {[
                "Creates an air film that reduces wall friction",
                "Continuous or timed operation during discharge",
                "No mechanical impact on the silo structure",
                "Works with the material rather than against it",
                "Lower maintenance — no moving parts in the silo",
              ].map((item) => (
                <li key={item} className="flex items-start text-sm text-slate-600">
                  <svg className="w-4 h-4 mr-2 mt-0.5 text-amber flex-shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-lg p-6 border border-slate-200">
            <h3 className="text-base font-semibold text-navy">Vibration (Use with Caution)</h3>
            <ul className="mt-3 space-y-2">
              {[
                "Physical impact to break down bridges",
                "Effective for immediate blockage clearance",
                "Can compact material further if overused",
                "Adds cyclic loading to the silo structure",
                "Best used in short pulses, not continuously",
              ].map((item) => (
                <li key={item} className="flex items-start text-sm text-slate-600">
                  <svg className="w-4 h-4 mr-2 mt-0.5 text-slate-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-4 text-sm text-slate-500">
          We recommend aeration as the primary flow aid for cement silos.
          Vibrators have their place for breaking down severe bridges, but
          they should be used in short pulses rather than continuously — a
          common mistake on UK and Irish sites that often makes the problem
          worse by compacting the material further.
        </p>
      </div>

      {/* Troubleshooting tip */}
      <div className="mb-12 border-l-4 border-amber bg-amber/5 rounded-r-lg p-5">
        <p className="text-sm font-semibold text-navy">Troubleshooting Tip</p>
        <p className="mt-2 text-sm text-slate-700 leading-relaxed">
          If your discharge rate drops, check the filter first. A blinded
          filter prevents air from escaping the silo, creating back-pressure
          that fights the aeration system. Cleaning or replacing the filter
          elements often restores discharge flow without any changes to the
          aeration setup.
        </p>
      </div>

      {/* Specs */}
      <SpecTable
        heading="Aeration System Specifications"
        eyebrow="Technical Data"
        background="light"
        specs={[
          { label: "Type", value: "Aeration nozzles or aeration pads" },
          { label: "Air supply", value: "Low-pressure compressed air, typically 0.5–1.5 bar" },
          { label: "Air consumption", value: "Dependent on silo diameter and number of nozzles" },
          { label: "Mounting", value: "Welded flanged connections in the cone section" },
          { label: "Arrangement", value: "Typically 4–8 nozzles equally spaced around the cone" },
          { label: "Control", value: "Timed operation via solenoid valves, sequenced during discharge" },
          { label: "Materials", value: "Stainless steel nozzle bodies with sintered bronze or fabric diffuser elements" },
          { label: "Retrofit", value: "Can be installed on existing silos by welding mounting nozzles to the cone" },
        ]}
        note="MIX srl aeration nozzles and pads available from stock. Contact us for system design and sizing."
      />

      {/* Cross-sell */}
      <div className="mt-12 bg-slate-50 rounded-lg border border-slate-200 p-6">
        <Heading level={3}>
          Order Aeration Components
        </Heading>
        <p className="mt-2 text-sm text-slate-600">
          We supply MIX srl aeration nozzles and pads from stock. For
          complete aeration system design including air supply, solenoid
          valves, and control, contact our engineering team.
        </p>
        <Button variant="accent" size="md" as="a" href="/spares/mixers-aeration" className="mt-4">
          Browse Aeration Parts
        </Button>
      </div>

      {/* FAQ */}
      <div className="mt-12">
        <FAQAccordion
          heading="Aeration FAQs"
          background="white"
          faqs={[
            {
              question: "Can aeration be retrofitted to an existing silo?",
              answer:
                "Yes. Aeration nozzle mounting points can be welded onto the cone section of an existing silo. The work typically requires the silo to be emptied and cleaned, but the installation itself is straightforward. We can assess your silo and design an aeration system to suit.",
            },
            {
              question: "Does aeration work for all materials?",
              answer:
                "Aeration is most effective for fine, cohesive powders like cement, lime, fly ash, and similar materials. For granular materials like sand and aggregate, different flow aid approaches may be more appropriate. We can advise based on your specific material.",
            },
            {
              question: "What compressed air supply do I need?",
              answer:
                "Aeration systems use low-pressure air — typically 0.5 to 1.5 bar. The air volume depends on the number of nozzles and the silo diameter. A small dedicated compressor or a tapping from your site compressed air system is usually sufficient. The air must be clean and dry to prevent moisture entering the silo.",
            },
            {
              question: "Should aeration run continuously or on a timer?",
              answer:
                "Timed operation during discharge is standard. The aeration system activates when the discharge valve opens and runs in a sequence that cycles through the nozzle positions. Continuous aeration wastes compressed air and can over-fluidise the material, causing flooding at the discharge point.",
            },
          ]}
        />
      </div>
    </ChildPageLayout>
  );
}