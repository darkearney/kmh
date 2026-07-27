import { SectionWrapper, Heading } from "@/components/ui";

const steps = [
  {
    label: "Survey & Scope",
    description:
      "We visit your site to understand the layout, access constraints, and operational requirements before any design work begins.",
  },
  {
    label: "Design & Engineering",
    description:
      "Our engineering team produces full GA drawings, structural calculations, and a detailed specification tailored to your site.",
  },
  {
    label: "In-House Fabrication",
    description:
      "Every silo and plant structure is fabricated at our own facility — no outsourcing, no unknowns, full quality control.",
  },
  {
    label: "Delivery & Installation",
    description:
      "We deliver, crane, and install on site with our own team, then commission the system and hand over to your operators.",
  },
];

export default function HowWeWork() {
  return (
    <SectionWrapper background="white" padding="md">
      <div className="lg:flex lg:items-start lg:gap-16">
        {/* Left column — heading and narrative */}
        <div className="lg:w-5/12 lg:sticky lg:top-24">
          <Heading level={2} eyebrow="How We Work">
            One Team, Start to Finish
          </Heading>
          <p className="mt-4 text-slate-500">
            You deal with one company from initial site visit through to a
            commissioned, operational system. No subcontractors, no gaps in
            accountability.
          </p>
        </div>

        {/* Right column — steps */}
        <div className="mt-10 lg:mt-0 lg:w-7/12">
          <div className="space-y-8">
            {steps.map((step, index) => (
              <div key={step.label} className="flex gap-5">
                {/* Step indicator */}
                <div className="flex-shrink-0 mt-1">
                  <div className="w-10 h-10 rounded-full bg-navy flex items-center justify-center">
                    <span className="text-sm font-bold text-amber">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                </div>

                {/* Step content */}
                <div>
                  <h3 className="text-base font-semibold text-navy">
                    {step.label}
                  </h3>
                  <p className="mt-1 text-sm text-slate-500 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}