import type { Metadata } from "next";
import { generatePageMeta } from "@kmh/lib/metadata";
import { ChildPageLayout } from "@/components/layout";
import { SpecTable, FAQAccordion } from "@/components/sections";
import { SectionWrapper, Heading, Button } from "@/components/ui";

export const metadata: Metadata = generatePageMeta({
  title: "Horizontal Cement Silos — Low-Profile Storage for Restricted Sites",
  description:
    "Horizontal and low-level cement silos for sites with height restrictions. Modular construction, ground-level filling options, and rapid deployment. Designed and manufactured in Ireland.",
  path: "/cement-silos/horizontal",
});

export default function HorizontalCementSilosPage() {
  return (
    <ChildPageLayout
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Cement Silos", href: "/cement-silos" },
        { label: "Horizontal Silos" },
      ]}
      eyebrow="Configuration"
      title="Horizontal & Low-Level Cement Silos"
      intro="Low-profile cement storage for sites where height is restricted, planning constraints limit vertical construction, or rapid deployment and relocation are required."
      parentLabel="All Cement Silos"
      parentHref="/cement-silos"
      siblings={[
        { label: "Vertical Silos", href: "/cement-silos/vertical" },
        { label: "Modular & Relocatable", href: "/cement-silos/modular" },
      ]}
    >
      {/* Comparison: Horizontal vs Vertical */}
      <div className="mb-12">
        <Heading level={2} eyebrow="How They Compare">
          Horizontal vs Vertical — Which Do You Need?
        </Heading>
        <p className="mt-4 text-slate-600 leading-relaxed">
          The main reason to choose a horizontal silo over a vertical one is
          site constraints. If overhead power lines, planning height limits,
          or restricted crane access make a vertical silo impractical, a
          horizontal configuration gives you the storage capacity you need
          within a lower overall height.
        </p>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-slate-50 rounded-lg p-6 border border-slate-200">
            <h3 className="text-base font-semibold text-navy">
              Choose Horizontal When
            </h3>
            <ul className="mt-3 space-y-2">
              {[
                "Height restrictions from planning or overhead services",
                "Site access won't accommodate a tall vertical silo delivery",
                "You need a semi-portable or temporary installation",
                "Ground-level maintenance access is preferred",
                "The silo will be relocated between sites",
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

          <div className="bg-slate-50 rounded-lg p-6 border border-slate-200">
            <h3 className="text-base font-semibold text-navy">
              Choose Vertical When
            </h3>
            <ul className="mt-3 space-y-2">
              {[
                "No height restrictions on site",
                "You need maximum capacity in a small footprint",
                "Permanent installation with long service life",
                "Gravity discharge height is needed for screw conveyor feed",
                "Standard crane access is available for installation",
              ].map((item) => (
                <li key={item} className="flex items-start text-sm text-slate-600">
                  <svg className="w-4 h-4 mr-2 mt-0.5 text-navy flex-shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="prose">
        <h2>Design Considerations for Horizontal Silos</h2>
        <p>
          Horizontal silos sit lower to the ground than vertical types, but
          they are not foundation-free. The 2026 HSA (Ireland) and HSE (UK)
          safety guidance highlights the risk of settlement on soft ground
          for low-level silos. We specify a level, compacted hardcore base or
          a thin blinding layer of concrete to ensure the screw conveyor
          discharge remains at the correct pitch for the batching plant.
        </p>
        <p>
          The discharge arrangement on a horizontal silo is different from a
          vertical configuration. Because there is less head height above the
          discharge point, the cement relies more on aeration and mechanical
          assistance to flow reliably. We integrate aeration pads or nozzles
          in the base section and size them for the specific cement type to
          ensure consistent, blockage-free discharge.
        </p>

        <h2>Applications</h2>
        <p>
          Horizontal silos are commonly used on urban construction sites
          where planning conditions restrict building height, temporary
          batching setups for infrastructure or civil engineering projects,
          sites with overhead power lines or other height obstructions,
          portable and semi-permanent concrete production facilities, and
          any application where the silo may need to be relocated.
        </p>

        <h2>Safety Systems</h2>
        <p>
          All horizontal silos we supply include the same safety and protection
          equipment as our vertical units: pressure relief valve, bin vent
          dust filter, and high-level indicator. The loading control panel
          provides visual and audible alarms for the tanker driver during
          pneumatic filling, and we integrate a limit switch on the pressure
          relief valve that prevents the inlet valve from opening unless the
          safety systems are confirmed active.
        </p>
      </div>

      {/* Specs */}
      <div className="mt-12">
        <SpecTable
          heading="Horizontal Silo Specifications"
          eyebrow="Technical Data"
          background="white"
          specs={[
            { label: "Capacity range", value: "20 tonnes to 80 tonnes" },
            { label: "Overall height", value: "Typically 3m to 5m (vs 8–22m for vertical)" },
            { label: "Construction", value: "Welded or bolt-together segmental" },
            { label: "Transport", value: "Standard low-loader (no abnormal load permit required)" },
            { label: "Foundation", value: "Compacted hardcore or concrete blinding pad" },
            { label: "Discharge", value: "Screw conveyor with aeration-assisted flow" },
            { label: "Fill method", value: "Pneumatic top-fill or rear-fill depending on configuration" },
            { label: "Protection", value: "PRV, bin vent filter, high-level indicator, loading control panel" },
          ]}
          note="Capacities are lower than vertical silos of equivalent footprint due to the horizontal geometry. Contact us for site-specific sizing."
        />
      </div>

      {/* FAQ */}
      <div className="mt-12">
        <FAQAccordion
          heading="Horizontal Silo FAQs"
          background="light"
          faqs={[
            {
              question: "Are horizontal silos cheaper than vertical silos?",
              answer:
                "Not necessarily. While they use less steel in height, the horizontal geometry often requires more steelwork for the base frame and support structure, and the discharge arrangement is more complex. The main driver for choosing a horizontal silo is site constraints, not cost.",
            },
            {
              question: "Can a horizontal silo be transported on a standard lorry?",
              answer:
                "Yes — this is one of their advantages. Most horizontal silos fit within standard road transport dimensions and don't require abnormal load permits, police escorts, or night-time transport that large vertical silos sometimes need.",
            },
            {
              question: "Do horizontal silos have flow problems?",
              answer:
                "They can if not properly designed. The lower head of material above the discharge point means cement doesn't flow under gravity as readily as in a vertical silo. We address this with integrated aeration systems in the base section, sized for the specific material. Properly designed, a horizontal silo should discharge as reliably as a vertical one.",
            },
            {
              question: "What is the maximum capacity for a horizontal silo?",
              answer:
                "Practical maximum is around 80 tonnes for a single horizontal unit. Beyond that, the footprint and transport dimensions become impractical compared to a vertical silo. If you need more than 80 tonnes, a vertical silo or multiple horizontal units is usually the better approach.",
            },
          ]}
        />
      </div>
    </ChildPageLayout>
  );
}