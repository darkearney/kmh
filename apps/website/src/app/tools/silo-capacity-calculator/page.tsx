import type { Metadata } from "next";
import { generatePageMeta } from "@kmh/lib/metadata";
import { Container, Breadcrumb, Heading } from "@/components/ui";

function getCalculatorSchema() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://kearneymaterialhandling.com";
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Silo Capacity Calculator",
    url: `${siteUrl}/tools/silo-capacity-calculator`,
    description: "Calculate cement silo storage capacity based on diameter, height, cone angle, and material bulk density.",
    applicationCategory: "EngineeringApplication",
    operatingSystem: "Any",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "EUR",
    },
    provider: {
      "@type": "Organization",
      name: "Kearney Material Handling",
      url: siteUrl,
    },
  };
}import { SiloCalculator } from "@/components/tools";
import { FAQAccordion, CtaBand } from "@/components/sections";

export const metadata: Metadata = generatePageMeta({
  title: "Silo Capacity Calculator — Work Out Your Storage Requirements",
  description:
    "Calculate cement silo storage capacity based on diameter, height, cone angle, and material bulk density. Free interactive tool from Kearney Material Handling.",
  path: "/tools/silo-capacity-calculator",
});

export default function SiloCalculatorPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(getCalculatorSchema()) }}
      />

      {/* Header */}
      <section className="bg-navy py-10 md:py-14">
        <Container>
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Tools", href: "/tools" },
              { label: "Silo Capacity Calculator" },
            ]}
            className="[&_a]:text-slate-400 [&_a:hover]:text-white [&_span]:text-slate-300 [&_span.text-slate-300]:text-slate-500"
          />
          <div className="mt-6 max-w-2xl">
            <Heading
              level={1}
              eyebrow="Interactive Tool"
              className="[&_h1]:text-white [&_span]:text-amber"
            >
              Silo Capacity Calculator
            </Heading>
            <p className="mt-4 text-base text-slate-300">
              Work out the storage capacity of a vertical cement silo based
              on its dimensions and the material you are storing. Adjust the
              sliders to model different configurations.
            </p>
          </div>
        </Container>
      </section>

      {/* Calculator */}
      <section className="py-12 md:py-16">
        <Container>
          <SiloCalculator />
        </Container>
      </section>

      {/* FAQ */}
      <FAQAccordion
        heading="Calculator FAQs"
        background="light"
        faqs={[
          {
            question: "How accurate is this calculator?",
            answer:
              "This gives you an indicative capacity based on simple cylinder-plus-cone geometry. Real silo capacity is affected by the material angle of repose, whether the silo is filled centrally or off-centre, and the usable volume above the discharge point. For a precise capacity figure, contact our engineering team.",
          },
          {
            question: "What cone angle should I use?",
            answer:
              "For cement, cone half-angles of 55° to 65° are standard. Steeper cones (higher angles) promote better material flow but increase the overall silo height. The right angle depends on the material flow characteristics — cement typically needs at least 55° for reliable gravity discharge.",
          },
          {
            question: "What bulk density should I use for my material?",
            answer:
              "Bulk density varies depending on how compacted the material is. Loosely filled cement is around 1.1–1.3 t/m³, while settled cement can reach 1.5–1.6 t/m³. We use a settled bulk density of 1.5 t/m³ as the default for OPC, which gives a conservative capacity figure.",
          },
          {
            question: "Can I get a PDF of these results?",
            answer:
              "PDF export is coming soon. In the meantime, you can take a screenshot or note down the results and contact us with your requirements — we will produce a formal specification sheet as part of the quotation process.",
          },
        ]}
      />

      <CtaBand
        heading="Need a Silo Sized for Your Operation?"
        subtitle="These calculations give you a starting point. Our engineering team can produce a full specification based on your site conditions, material, and production requirements."
      />
    </>
  );
}