import {
  Button,
  Card,
  Badge,
  Container,
  SectionWrapper,
  Heading,
  Breadcrumb,
} from "@/components/ui";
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

      {/* Hero — Phase 3 will build this properly */}
      <SectionWrapper background="navy" padding="lg">
        <div className="text-center">
          <Heading level={1} align="center" className="text-white [&_h1]:text-white">
            Cement Silos &amp; Batching Plant Systems
          </Heading>
          <p className="mt-6 text-lg text-slate-300 max-w-2xl mx-auto">
            Designed, fabricated &amp; installed across Ireland and the UK.
            30+ years of engineering expertise.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="accent" size="lg" as="a" href="/contact">
              Get a Quote
            </Button>
            <Button
              variant="secondary"
              size="lg"
              as="a"
              href="/cement-silos"
              className="border-white text-white hover:bg-white hover:text-navy"
            >
              Explore Our Silos
            </Button>
          </div>
        </div>
      </SectionWrapper>

      {/* Trust indicators */}
      <SectionWrapper background="white" padding="sm">
        <div className="flex flex-wrap justify-center gap-4 md:gap-8">
          <Badge variant="navy" size="md">30+ Years</Badge>
          <Badge variant="navy" size="md">CE Certified</Badge>
          <Badge variant="navy" size="md">Full Installation</Badge>
          <Badge variant="amber" size="md">Official MIX srl Agent</Badge>
        </div>
      </SectionWrapper>

      {/* What We Build — Phase 3 */}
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
                Learn more →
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
              Official MIX srl Agent — UK &amp; Ireland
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
            {/* Placeholder for spare parts image/collection grid */}
            <div className="bg-slate-100 rounded-lg h-64 flex items-center justify-center text-slate-400">
              Spare parts collection preview — Phase 9
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* CTA band */}
      <SectionWrapper background="navy" padding="md">
        <div className="text-center">
          <Heading level={2} align="center" className="text-white [&_h2]:text-white">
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

      {/* Breadcrumb demo — normally used on inner pages */}
      <Container className="py-4">
        <p className="text-xs text-slate-400">
          Component demo — Breadcrumb (used on inner pages):
        </p>
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Storage Silos", href: "/cement-silos" },
            { label: "Vertical Cement Silos" },
          ]}
        />
      </Container>
    </>
  );
}
