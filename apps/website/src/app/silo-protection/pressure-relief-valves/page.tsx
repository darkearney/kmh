import type { Metadata } from "next";
import { generatePageMeta } from "@kmh/lib/metadata";
import { ChildPageLayout } from "@/components/layout";
import { SpecTable, FAQAccordion } from "@/components/sections";
import { Heading, Button } from "@/components/ui";

export const metadata: Metadata = generatePageMeta({
  title: "Silo Pressure Relief Valves — Over-Pressurisation Protection for Cement Silos",
  description:
    "Pressure and vacuum relief valves for cement silos. Prevent structural damage during pneumatic filling. Supply, installation & retrofit. Official MIX srl agent for UK & Ireland.",
  path: "/silo-protection/pressure-relief-valves",
});

export default function PressureReliefValvesPage() {
  return (
    <ChildPageLayout
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Silo Protection", href: "/silo-protection" },
        { label: "Pressure Relief Valves" },
      ]}
      eyebrow="Safety Critical"
      title="Pressure & Vacuum Relief Valves"
      intro="The primary safety device preventing silo structural failure during pneumatic filling. Every pneumatically filled silo must have a correctly sized, properly maintained pressure relief valve."
      parentLabel="All Silo Protection"
      parentHref="/silo-protection"
      siblings={[
        { label: "Filtration", href: "/silo-protection/filtration" },
        { label: "Level Monitoring", href: "/silo-protection/level-monitoring" },
        { label: "Aeration", href: "/silo-protection/aeration" },
      ]}
    >
      {/* Safety warning callout */}
      <div className="mb-12 border-l-4 border-amber bg-amber/5 rounded-r-lg p-5 md:p-6">
        <p className="text-sm font-semibold text-navy">
          Why This Matters
        </p>
        <p className="mt-2 text-sm text-slate-700 leading-relaxed">
          A silo is a pressure vessel, but it is not designed like a tank. If
          a tanker driver blows through at the end of a delivery without
          proper relief, or if the filter becomes blocked during filling, the
          internal pressure can exceed the silo shell design limits within
          seconds. The result can be roof buckling, shell distortion, filter
          ejection, or complete structural failure. A functioning pressure
          relief valve is the last line of defence against this.
        </p>
      </div>

      {/* Content */}
      <div className="prose">
        <h2>How Pressure Relief Valves Work</h2>
        <p>
          During pneumatic silo filling, a tanker pumps cement into the silo
          using compressed air. The displaced air inside the silo exits
          through the bin vent filter. If the filter cannot handle the
          airflow — because of a blockage, undersizing, or higher-than-expected
          fill rates — pressure builds inside the silo.
        </p>
        <p>
          A pressure relief valve (PRV) is mounted on the silo roof and
          opens automatically when the internal pressure exceeds a set
          threshold, venting the excess pressure before it reaches levels
          that could damage the silo structure. Combined pressure/vacuum
          relief valves also protect against negative pressure (vacuum)
          during material discharge, which can cause the silo shell to
          collapse inward.
        </p>

        <h2>Integration with Loading Control</h2>
        <p>
          In our current specifications, we integrate a limit switch on the
          pressure relief valve that feeds back to the loading control panel.
          The inlet valve cannot open unless the safety systems — including
          the PRV — are confirmed active. This means the tanker driver
          receives a visual and audible confirmation that the silo is safe
          to fill before offloading begins.
        </p>
        <p>
          This approach follows the HSA (Ireland) Safety Alert guidance
          regarding cement tanker deliveries, which emphasises that the
          silo safety systems must communicate with the tanker driver
          throughout the filling process.
        </p>

        <h2>Sizing a Pressure Relief Valve</h2>
        <p>
          The PRV must be sized to match the maximum fill rate and the silo
          volume. An undersized valve will not vent fast enough to prevent
          pressure build-up. An oversized valve may not seat properly at
          lower pressures. The correct sizing calculation considers the
          maximum pneumatic delivery rate in tonnes per hour, the silo free
          volume above the material surface, the filter capacity and
          condition, and the silo shell design pressure rating.
        </p>
        <p>
          If you are unsure whether your existing PRV is correctly sized for
          your fill rate, we can assess it and recommend the right
          replacement if needed.
        </p>
      </div>

      {/* Warning signs */}
      <div className="mt-12 mb-12">
        <Heading level={2} eyebrow="Inspection">
          Signs Your PRV Needs Attention
        </Heading>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            {
              sign: "Valve crusted shut",
              detail: "Cement dust accumulation can prevent the valve from opening. If the valve disc doesn't move freely when manually tested, it needs cleaning or replacement immediately.",
            },
            {
              sign: "Visible corrosion on the valve body",
              detail: "Corrosion can compromise the seal and affect the opening pressure. Surface rust alone may not be critical, but pitting or structural corrosion means replacement.",
            },
            {
              sign: "Silo roof distortion or cracking",
              detail: "Any visible deformation of the silo roof plate, welds, or mounting flanges may indicate that the silo has experienced over-pressurisation — possibly because the PRV failed to open.",
            },
            {
              sign: "No record of recent inspection",
              detail: "PRVs should be inspected and function-tested at least annually. If there is no record of when the valve was last tested, it should be inspected as a priority.",
            },
            {
              sign: "Dust emission from the PRV during filling",
              detail: "A small amount of dust venting during high-rate filling can be normal, but continuous or heavy dust emission suggests the valve is opening too frequently — the filter may be undersized or blocked.",
            },
            {
              sign: "No limit switch or loading interlock",
              detail: "If the tanker driver can fill the silo without the safety systems confirming that the PRV is functional, there is a gap in the safety chain that should be addressed.",
            },
          ].map((item) => (
            <div key={item.sign} className="bg-white rounded-lg p-4 border border-slate-200">
              <div className="flex items-start gap-3">
                <svg className="w-5 h-5 text-error flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                </svg>
                <div>
                  <h3 className="text-sm font-semibold text-navy">{item.sign}</h3>
                  <p className="mt-1 text-xs text-slate-600">{item.detail}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Cross-sell */}
      <div className="mb-12 bg-slate-50 rounded-lg border border-slate-200 p-6">
        <Heading level={3}>
          Order Replacement Valves
        </Heading>
        <p className="mt-2 text-sm text-slate-600">
          We supply MIX srl and WAM VCP pressure relief valves from stock.
          Both combined pressure/vacuum units and pressure-only configurations
          available. Proximity switch versions for loading interlock systems.
        </p>
        <Button variant="accent" size="md" as="a" href="/spares/silo-valves" className="mt-4">
          Browse Silo Valves
        </Button>
      </div>

      {/* Specs */}
      <div className="mt-12">
        <SpecTable
          heading="Pressure Relief Valve Specifications"
          eyebrow="Technical Data"
          background="white"
          specs={[
            { label: "Type", value: "Combined pressure/vacuum relief (standard)" },
            { label: "Set pressure", value: "Typically 50–200 mbar (application dependent)" },
            { label: "Connection", value: "Flanged mounting, DN200 to DN400" },
            { label: "Body material", value: "Aluminium alloy (standard) or stainless steel" },
            { label: "Seal material", value: "Nitrile or silicone (temperature dependent)" },
            { label: "Options", value: "Proximity switch for loading interlock confirmation" },
            { label: "Certification", value: "ATEX certified for dust explosion zones" },
            { label: "Maintenance", value: "Annual inspection and function test recommended" },
          ]}
          note="We supply both MIX srl and WAM pressure relief valves. Contact us with your silo details for correct sizing."
        />
      </div>

      {/* FAQ */}
      <div className="mt-12">
        <FAQAccordion
          heading="Pressure Relief Valve FAQs"
          background="light"
          faqs={[
            {
              question: "How often should a pressure relief valve be inspected?",
              answer:
                "At minimum, annually. On high-throughput silos that fill daily, six-monthly inspections are recommended. The inspection should confirm the valve disc moves freely, the seal is intact, there is no cement crusting preventing operation, and the proximity switch (if fitted) is functioning.",
            },
            {
              question: "Can you retrofit a PRV to an existing silo?",
              answer:
                "Yes. If your silo does not have a pressure relief valve, or the existing valve is undersized or beyond repair, we can retrofit a correctly sized unit. This typically involves cutting a mounting hole in the silo roof, welding a flanged nozzle, and installing the new valve. The work can usually be done without taking the silo out of service for more than a day.",
            },
            {
              question: "What is the difference between a PRV and a filter?",
              answer:
                "They serve different functions. The filter captures dust from displaced air during normal filling. The PRV is a safety device that opens only when pressure exceeds safe limits — it is a backup that protects the silo if the filter cannot handle the airflow. Both are essential, and one does not replace the other.",
            },
            {
              question: "Do I need ATEX-certified pressure relief valves?",
              answer:
                "If your silo stores a combustible dust (which includes cement in certain conditions), and the silo is classified as an ATEX zone, then yes — the PRV should be ATEX certified. Both the MIX srl and WAM valves we supply are available in ATEX-certified versions.",
            },
          ]}
        />
      </div>
    </ChildPageLayout>
  );
}