import { Hero, HowWeWork, FeaturedProject, ResourcesPreview, CtaBand } from "@/components/sections";
import { SectionWrapper, Heading, Card, Badge, Button, Container } from "@/components/ui";
import { getOrganizationSchema, getLocalBusinessSchema } from "@/lib/metadata";

export default function Home() {
  return (
    <>
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(getOrganizationSchema()),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(getLocalBusinessSchema()),
        }}
      />

      {/* Hero */}
      <Hero
        title="Cement Silos & Batching Plant Systems"
        highlight="Designed. Fabricated. Installed."
        subtitle="Engineering bulk storage and material handling solutions for concrete, quarrying and construction operations across Ireland and the UK."
        primaryCta={{ label: "Get a Quote", href: "/contact" }}
        secondaryCta={{ label: "Explore Our Silos", href: "/cement-silos" }}
        trustIndicators={[
          "30+ years in operation",
          "CE certified fabrication",
          "Full design-to-installation service",
          "Official MIX srl spare parts agent",
        ]}
      />

      {/* What We Build */}
      <SectionWrapper background="light" padding="md">
        <Heading level={2} align="center" eyebrow="What We Build">
          Engineered for Performance
        </Heading>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              title: "Cement Silos",
              desc: "Vertical, horizontal & modular silos for cement, lime & powder storage.",
              href: "/cement-silos",
            },
            {
              title: "Aggregate Silos",
              desc: "Heavy-duty storage for sand, gravel & crushed stone operations.",
              href: "/aggregate-silos",
            },
            {
              title: "Batching Plants",
              desc: "Complete concrete batching systems for readymix, precast & dry-mix.",
              href: "/batching-plants",
            },
            {
              title: "Silo Protection",
              desc: "Pressure relief, filtration, level monitoring & aeration systems.",
              href: "/silo-protection",
            },
          ].map((item) => (
            <Card key={item.title} variant="accent" href={item.href}>
              <h3 className="text-lg font-semibold text-navy group-hover:text-amber-dark transition-colors">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-slate-500">{item.desc}</p>
              <span className="mt-4 inline-flex items-center text-sm font-medium text-navy group-hover:text-amber-dark transition-colors">
                {"Learn more →"}
              </span>
            </Card>
          ))}
        </div>
      </SectionWrapper>

      {/* How We Work */}
      <HowWeWork />

      {/* Featured Project */}
      <FeaturedProject
        clientName="Featured Project"
        location="Ireland"
        summary="Full design, fabrication and installation of cement storage silos and batching plant integration. Delivered turnkey with commissioning and operator handover."
        products={[
          "Cement silos",
          "Screw conveyors",
          "Silo protection systems",
          "Steelwork & platforms",
        ]}
      />

      {/* Resources */}
      <ResourcesPreview
        resources={[
          {
            title: "Cement Silo Dust Control: Regulations, Standards & Compliance",
            excerpt: "What the regulations require, what equipment a compliant silo installation should have, and how to assess your current setup.",
            href: "/resources/cement-silo-dust-control-regulations",
            topicTag: "Safety & Compliance",
            date: "2026-05-08",
          },
          {
            title: "The Anatomy of a High-Performance Bulk Storage Silo",
            excerpt: "A complete guide to the components, materials and engineering decisions that determine silo performance and service life.",
            href: "/resources/bulk-storage-silo-guide",
            topicTag: "Technical Guide",
            date: "2026-04-17",
          },
          {
            title: "Cement Silo Maintenance & Inspection",
            excerpt: "A practical guide to scheduled inspections, common failure points, and preventative maintenance for cement storage silos.",
            href: "/resources/cement-silo-maintenance-inspection",
            topicTag: "Maintenance",
            date: "2026-03-10",
          },
        ]}
      />

      {/* Spare Parts */}
      <SectionWrapper background="white" padding="md">
        <div className="lg:flex lg:items-center lg:gap-16">
          <div className="lg:w-1/2">
            <Heading level={2} eyebrow="Spare Parts & Aftercare">
              {"Official MIX srl Agent — UK & Ireland"}
            </Heading>
            <p className="mt-4 text-slate-500">
              Silo valves, filters, monitoring instruments, aeration systems and
              mixer parts — sourced directly from MIX srl and delivered across
              the UK and Ireland.
            </p>
            <Button variant="primary" size="md" as="a" href="/spares" className="mt-6">
              Browse Spare Parts
            </Button>
          </div>
          <div className="mt-8 lg:mt-0 lg:w-1/2">
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: "Silo Valves", href: "/spares/silo-valves" },
                { label: "Filters", href: "/spares/filters" },
                { label: "Monitoring", href: "/spares/monitoring-instrumentation" },
                { label: "Aeration", href: "/spares/mixers-aeration" },
              ].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="bg-slate-50 border border-slate-200 rounded-lg p-4 text-sm font-medium text-navy hover:border-amber/50 hover:bg-amber/5 transition-all duration-200 text-center"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* CTA band */}
      <CtaBand
        heading="Need a Silo or Batching Plant Quote?"
        subtitle="Tell us about your requirements and our engineering team will come back to you within 24 hours."
      />
    </>
  );
}