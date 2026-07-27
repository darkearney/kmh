import { SectionWrapper, Heading } from "@/components/ui";
import CtaInlineForm from "./CtaInlineForm";

interface CtaBandProps {
  heading: string;
  subtitle: string;
}

export default function CtaBand({ heading, subtitle }: CtaBandProps) {
  return (
    <SectionWrapper background="navy" padding="md">
      <div className="max-w-2xl mx-auto text-center">
        <Heading level={2} align="center" className="[&_h2]:text-white">
          {heading}
        </Heading>
        <p className="mt-4 text-slate-300">
          {subtitle}
        </p>
        <div className="mt-8">
          <CtaInlineForm />
        </div>
      </div>
    </SectionWrapper>
  );
}