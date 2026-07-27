import type { Metadata } from "next";
import { generatePageMeta } from "@kmh/lib/metadata";
import { ChildPageLayout } from "@/components/layout";
import { SpecTable, FAQAccordion } from "@/components/sections";
import { Heading } from "@/components/ui";

export const metadata: Metadata = generatePageMeta({
  title: "Modular & Relocatable Cement Silos — Bolt-Together for Rapid Deployment",
  description:
    "Modular bolt-together cement silos designed for rapid deployment and site-to-site relocation. Prefabricated sections, integrated steelwork, and full safety systems.",
  path: "/cement-silos/modular",
});

export default function ModularCementSilosPage() {
  return (
    <ChildPageLayout
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Cement Silos", href: "/cement-silos" },
        { label: "Modular & Relocatable" },
      ]}
      eyebrow="Configuration"
      title="Modular & Relocatable Cement Silos"
      intro="Bolt-together cement silos designed for rapid deployment, phased installations, and site-to-site relocation. Prefabricated in sections at our facility, assembled on site in days."
      parentLabel="All Cement Silos"
      parentHref="/cement-silos"
      siblings={[
        { label: "Vertical Silos", href: "/cement-silos/vertical" },
        { label: "Horizontal Silos", href: "/cement-silos/horizontal" },
      ]}
    >
      {/* Key stats banner */}
      <div className="mb-12 grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { value: "2–3 days", label: "Typical assembly time" },
          { value: "30–150t", label: "Capacity range" },
          { value: "100%", label: "Relocatable" },
          { value: "No welding", label: "On-site assembly" },
        ].map((stat) => (
          <div key={stat.label} className="bg-navy rounded-lg p-4 text-center">
            <p className="text-xl font-bold text-amber">{stat.value}</p>
            <p className="mt-1 text-xs text-slate-300">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Main content */}
      <div className="prose">
        <h2>Why Modular?</h2>
        <p>
          Not every silo installation is permanent. Infrastructure projects,
          phased construction developments, temporary batching setups, and
          rental fleet operations all need cement storage that can be deployed
          quickly and moved when the project moves. That is what modular silos
          are designed for.
        </p>
        <p>
          Every modular silo we manufacture is fabricated in sections at our
          Edenderry facility — shell rings, cone section, roof, legs, and
          cross-bracing — then transported to site on standard vehicles and
          assembled using bolted connections. No on-site welding, no abnormal
          load permits, no heavy crane lifts for the full assembly. A mobile
          crane assembles the sections in sequence, and the silo is
          operational within two to three days.
        </p>

        <h2>Designed for Relocation</h2>
        <p>
          The key difference between a modular silo and a standard welded silo
          that happens to be disassemblable is that modular silos are
          designed from the outset with relocation in mind. This means bolted
          flanged connections at every joint rather than site welds, matched
          markings on every section for rapid re-assembly, gaskets and seals
          that can be replaced during relocation, integrated lifting points
          on each section, and a foundation bolt template that standardises
          the base dimensions across installations.
        </p>
        <p>
          When a modular silo needs to move, the process is the reverse of
          assembly: disconnect services, unbolt the sections from top to
          bottom, transport, and re-erect on the new site. The same silo can
          be relocated multiple times over its service life.
        </p>

        <h2>Applications</h2>
        <p>
          Modular silos are widely used in temporary batching plants for
          civil engineering and infrastructure projects, rental and hire
          fleet operations, phased construction developments where cement
          storage needs to expand over time, remote or restricted-access
          sites where a full-size crane is not available, and operations
          that need to establish cement storage quickly and may relocate
          within one to five years.
        </p>

        <h2>Same Safety Standards</h2>
        <p>
          Modular construction does not mean reduced safety specification.
          Every modular silo includes the full suite of protection equipment
          — pressure relief valve, bin vent filter, high-level indicator, and
          loading control panel — identical to our welded vertical silos. The
          structural design is CE-certified and calculated for the same wind,
          snow, and seismic loading as a permanent installation.
        </p>
      </div>

      {/* How it's built — process steps */}
      <div className="mt-12">
        <Heading level={2} eyebrow="Process">
          From Factory to Operational in Days
        </Heading>
        <div className="mt-8 space-y-6">
          {[
            {
              step: "01",
              title: "Fabrication",
              desc: "Shell rings, cone, roof, legs, and all steelwork fabricated and trial-assembled at our Edenderry facility. Every section marked and matched.",
            },
            {
              step: "02",
              title: "Transport",
              desc: "Sections loaded onto standard flatbed vehicles. No abnormal load permits needed — every section fits within standard road transport dimensions.",
            },
            {
              step: "03",
              title: "Foundation",
              desc: "Simple reinforced concrete pad with pre-set holding-down bolts. We provide the foundation template and loading data for your groundworks contractor.",
            },
            {
              step: "04",
              title: "Assembly",
              desc: "Mobile crane erects sections in sequence — legs, cone, shell rings, roof. All connections bolted with gaskets. Typically 2–3 days for a complete silo.",
            },
            {
              step: "05",
              title: "Commission",
              desc: "Safety systems tested, filter and PRV checked, first fill supervised. Handover to your operators with full documentation.",
            },
          ].map((item) => (
            <div key={item.step} className="flex gap-5">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 rounded-full bg-amber/10 flex items-center justify-center">
                  <span className="text-sm font-bold text-amber-dark">{item.step}</span>
                </div>
              </div>
              <div>
                <h3 className="text-base font-semibold text-navy">{item.title}</h3>
                <p className="mt-1 text-sm text-slate-600">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Specs */}
      <div className="mt-12">
        <SpecTable
          heading="Modular Silo Specifications"
          eyebrow="Technical Data"
          background="light"
          specs={[
            { label: "Capacity range", value: "30 tonnes to 150 tonnes" },
            { label: "Diameter", value: "2.5m, 3.0m, or 3.5m" },
            { label: "Construction", value: "Bolted flanged sections with gaskets" },
            { label: "Shell sections", value: "3 to 6 rings depending on capacity" },
            { label: "Assembly time", value: "2–3 days with mobile crane" },
            { label: "Transport", value: "Standard flatbed — no abnormal load permits" },
            { label: "Relocation", value: "Full disassembly and re-erection capability" },
            { label: "Design life", value: "25+ years with multiple relocations" },
            { label: "Protection", value: "PRV, bin vent filter, high-level indicator, loading control panel" },
            { label: "Certification", value: "CE marked, structural calculations to Eurocode" },
          ]}
          note="All modular silos are trial-assembled at our facility before dispatch to ensure correct fit-up on site."
        />
      </div>

      {/* FAQ */}
      <div className="mt-12">
        <FAQAccordion
          heading="Modular Silo FAQs"
          background="white"
          faqs={[
            {
              question: "How many times can a modular silo be relocated?",
              answer:
                "There is no fixed limit. The steel structure has the same design life as a welded silo — 25 to 40 years. Bolted connections, gaskets, and seals should be inspected and replaced as needed during each relocation. We have seen modular silos relocated four or five times over a 15-year period without structural issues.",
            },
            {
              question: "Is a modular silo as strong as a welded silo?",
              answer:
                "Yes. The structural design is calculated to the same Eurocode standards and the same wind, snow, and seismic loading as a welded silo. The bolted flanged connections are engineered to transfer the full design loads. Every modular silo is CE marked.",
            },
            {
              question: "Do I need a crane for the full assembly?",
              answer:
                "Yes, but not a large one. A 50–80 tonne mobile crane is typically sufficient for modular silo assembly, depending on the silo height and site conditions. This is significantly smaller than the crane needed to install a full welded silo as a single lift.",
            },
            {
              question: "Can I add capacity later by adding more rings?",
              answer:
                "In some cases, yes — this is one of the advantages of modular construction. If the foundation and leg steelwork are designed with future expansion in mind, additional shell rings can be inserted to increase capacity. This needs to be planned at the design stage.",
            },
          ]}
        />
      </div>
    </ChildPageLayout>
  );
}