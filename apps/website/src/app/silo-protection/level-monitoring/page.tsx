import type { Metadata } from "next";
import { generatePageMeta } from "@kmh/lib/metadata";
import { ChildPageLayout } from "@/components/layout";
import { FAQAccordion } from "@/components/sections";
import { Heading, Button, Badge } from "@/components/ui";

export const metadata: Metadata = generatePageMeta({
  title: "Silo Level Monitoring — Overfill Protection & Inventory Measurement",
  description:
    "Silo level monitoring systems for overfill protection and inventory management. Point-level indicators, continuous measurement, and load cell systems. Supply and installation across UK & Ireland.",
  path: "/silo-protection/level-monitoring",
});

export default function LevelMonitoringPage() {
  return (
    <ChildPageLayout
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Silo Protection", href: "/silo-protection" },
        { label: "Level Monitoring" },
      ]}
      eyebrow="Monitoring Systems"
      title="Silo Level Monitoring & Overfill Protection"
      intro="Know what is in your silo and prevent overfilling. From simple high-level alarms to continuous measurement systems that feed real-time inventory data to your plant control system."
      parentLabel="All Silo Protection"
      parentHref="/silo-protection"
      siblings={[
        { label: "Pressure Relief Valves", href: "/silo-protection/pressure-relief-valves" },
        { label: "Filtration", href: "/silo-protection/filtration" },
        { label: "Aeration", href: "/silo-protection/aeration" },
      ]}
    >
      {/* Two jobs */}
      <div className="mb-12">
        <Heading level={2} eyebrow="Two Jobs, Different Solutions">
          Overfill Protection vs Inventory Measurement
        </Heading>
        <p className="mt-4 text-slate-600 leading-relaxed">
          Level monitoring does two distinct jobs: safety (preventing
          overfill events) and operations (knowing how much material you
          have). Different technologies suit each job, and most sites need
          both.
        </p>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg p-6 border-2 border-error/20">
            <Badge variant="default" size="sm" className="bg-error/10 text-error">Safety</Badge>
            <h3 className="mt-3 text-base font-semibold text-navy">Overfill Protection</h3>
            <p className="mt-2 text-sm text-slate-600">
              A high-level alarm that triggers when material reaches a
              critical level, alerting the operator or automatically stopping
              the fill. This is a safety requirement — every silo must have
              one.
            </p>
            <p className="mt-3 text-xs text-slate-500">
              Technology: point-level indicator (rotary paddle, capacitance
              probe, or vibrating fork)
            </p>
          </div>

          <div className="bg-white rounded-lg p-6 border-2 border-info/20">
            <Badge variant="default" size="sm" className="bg-info/10 text-info">Operations</Badge>
            <h3 className="mt-3 text-base font-semibold text-navy">Inventory Measurement</h3>
            <p className="mt-2 text-sm text-slate-600">
              Continuous measurement that tells you how much material is in
              the silo at any time. Used for ordering, production planning,
              and operational efficiency. Useful but not a safety requirement.
            </p>
            <p className="mt-3 text-xs text-slate-500">
              Technology: radar, ultrasonic, guided wave, or load cells
            </p>
          </div>
        </div>
      </div>

      {/* Technology comparison */}
      <div className="mb-12">
        <Heading level={2} eyebrow="Choosing the Right Technology">
          Level Monitoring Technologies Compared
        </Heading>

        <div className="mt-8 space-y-4">
          {[
            {
              tech: "Rotary Paddle",
              type: "Point-level",
              pros: "Simple, reliable, low cost, well-proven in cement. Mechanical paddle rotation stops when covered by material, triggering the alarm.",
              cons: "Single-point only — tells you the level has reached that point, not how full the silo is. Moving parts require periodic maintenance.",
              best: "High-level overfill protection on cement silos. The standard choice for most installations.",
            },
            {
              tech: "Capacitance Probe",
              type: "Point-level or continuous",
              pros: "No moving parts, works well with fine powders. Can be configured for point-level or continuous measurement depending on the probe length.",
              cons: "Can be affected by material build-up on the probe. Requires calibration for different materials.",
              best: "Multi-point level detection or continuous measurement in clean, consistent powder applications.",
            },
            {
              tech: "Radar / Ultrasonic",
              type: "Continuous",
              pros: "Non-contact measurement — nothing inside the silo to maintain or get buried. Gives a continuous level reading from empty to full.",
              cons: "Dust during filling can affect ultrasonic readings. Radar is more reliable in dusty conditions but higher cost.",
              best: "Real-time inventory monitoring, especially on high-value materials where accurate stock data matters.",
            },
            {
              tech: "Load Cells",
              type: "Continuous (weight-based)",
              pros: "Measures actual weight of material, not level — the most accurate method for inventory. Not affected by material angle of repose, bridging, or dust.",
              cons: "Higher installation cost. Requires structural integration with the silo legs. Wind loading can affect readings on tall silos.",
              best: "Precise inventory and batching weight verification. Commonly used on silos that feed weigh batching systems.",
            },
          ].map((item) => (
            <div key={item.tech} className="bg-white rounded-lg border border-slate-200 overflow-hidden">
              <div className="p-5">
                <div className="flex items-center gap-3 mb-3">
                  <h3 className="text-base font-semibold text-navy">{item.tech}</h3>
                  <Badge variant="navy" size="sm">{item.type}</Badge>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div>
                    <p className="font-medium text-success text-xs uppercase tracking-wider mb-1">Strengths</p>
                    <p className="text-slate-600">{item.pros}</p>
                  </div>
                  <div>
                    <p className="font-medium text-error text-xs uppercase tracking-wider mb-1">Limitations</p>
                    <p className="text-slate-600">{item.cons}</p>
                  </div>
                  <div>
                    <p className="font-medium text-navy text-xs uppercase tracking-wider mb-1">Best for</p>
                    <p className="text-slate-600">{item.best}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="prose">
        <h2>Overfill Events — What Happens and Why</h2>
        <p>
          An overfill event occurs when cement is pushed out of the top of
          the silo because the level has exceeded the safe maximum. This
          creates a significant dust release, can cause structural loading
          beyond design limits on the silo roof, and results in material
          waste and site contamination. Overfill protection — typically a
          rotary paddle high-level indicator connected to the loading
          control panel — prevents this by stopping the fill automatically
          when the material reaches the alarm level.
        </p>

        <h2>Integration with Plant Control</h2>
        <p>
          Modern level monitoring systems can feed directly into your plant
          control system. This allows automated re-order triggers when
          stock drops below a set level, real-time inventory display for
          production planning, historical data logging for consumption
          analysis, and remote monitoring via IoT-connected sensors so
          you can check silo levels without being on site.
        </p>
      </div>

      {/* Cross-sell */}
      <div className="mt-12 bg-slate-50 rounded-lg border border-slate-200 p-6">
        <Heading level={3}>
          Order Level Monitoring Equipment
        </Heading>
        <p className="mt-2 text-sm text-slate-600">
          We supply MIX srl level gauges, rotary paddle indicators, and
          mounting hardware from stock. Contact us for radar and load cell
          system quotations.
        </p>
        <Button variant="accent" size="md" as="a" href="/spares/monitoring-instrumentation" className="mt-4">
          Browse Monitoring Equipment
        </Button>
      </div>

      {/* FAQ */}
      <div className="mt-12">
        <FAQAccordion
          heading="Level Monitoring FAQs"
          background="light"
          faqs={[
            {
              question: "Do I need both a high-level alarm and continuous measurement?",
              answer:
                "The high-level alarm is a safety requirement — every silo should have one. Continuous measurement is an operational tool that helps with ordering and production planning. Many sites start with a high-level alarm only and add continuous measurement later when they want better inventory visibility.",
            },
            {
              question: "How often should level indicators be tested?",
              answer:
                "High-level alarms should be function-tested regularly — monthly is good practice. The test should confirm the indicator detects material, the alarm signal reaches the control panel, and the loading interlock stops the fill when triggered. Document each test.",
            },
            {
              question: "Can you retrofit level monitoring to an existing silo?",
              answer:
                "Yes. Point-level indicators can be installed through a mounting nozzle welded to the silo shell. Radar and ultrasonic sensors mount on the silo roof. Load cells require modification to the silo leg steelwork. We can assess your silo and recommend the best option for a retrofit.",
            },
            {
              question: "What about silos storing materials other than cement?",
              answer:
                "Different materials have different dielectric properties, bulk densities, and flow characteristics that affect which level measurement technology works best. We can advise on the right solution for your specific material — whether it is cement, fly ash, lime, GGBS, or aggregates.",
            },
          ]}
        />
      </div>
    </ChildPageLayout>
  );
}