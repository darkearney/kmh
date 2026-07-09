import { Hero } from "@/components/sections";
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
            <div className="bg-slate-100 rounded-lg h-64 flex items-center justify-center text-slate-400 text-sm">
              Spare parts collection preview — Phase 9
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* CTA band */}
      <SectionWrapper background="navy" padding="md">
        <div className="text-center">
          <Heading level={2} align="center" className="[&_h2]:text-white">
            Need a Silo or Batching Plant Quote?
          </Heading>
          <p className="mt-4 text-slate-300 max-w-xl mx-auto">
            Tell us about your requirements and our engineering team will come
            back to you within 24 hours.
          </p>
          <Button variant="accent" size="lg" as="a" href="/contact" className="mt-8">
            Request a Quote
          </Button>
        </div>
      </SectionWrapper>
    </>
  );
}