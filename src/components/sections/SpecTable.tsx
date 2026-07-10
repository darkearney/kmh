import { SectionWrapper, Heading } from "@/components/ui";

export interface SpecRow {
  label: string;
  value: string;
}

interface SpecTableProps {
  heading?: string;
  eyebrow?: string;
  specs: SpecRow[];
  note?: string;
  background?: "white" | "light";
}

export default function SpecTable({
  heading = "Technical Specifications",
  eyebrow = "Specifications",
  specs,
  note,
  background = "white",
}: SpecTableProps) {
  return (
    <SectionWrapper background={background} padding="md">
      <Heading level={2} eyebrow={eyebrow}>
        {heading}
      </Heading>

      <div className="mt-8 max-w-2xl">
        <div className="border border-slate-200 rounded-lg overflow-hidden">
          <table className="w-full text-sm">
            <tbody className="divide-y divide-slate-200">
              {specs.map((spec, index) => (
                <tr
                  key={spec.label}
                  className={index % 2 === 0 ? "bg-white" : "bg-slate-50"}
                >
                  <td className="px-4 py-3 font-medium text-navy w-2/5">
                    {spec.label}
                  </td>
                  <td className="px-4 py-3 text-slate-600">{spec.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {note && (
          <p className="mt-3 text-xs text-slate-400">{note}</p>
        )}
      </div>
    </SectionWrapper>
  );
}