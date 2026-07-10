import { SectionWrapper, Heading } from "@/components/ui";

export interface ContentRow {
  eyebrow?: string;
  title: string;
  description: string;
  bullets?: string[];
}

interface AlternatingRowsProps {
  rows: ContentRow[];
  background?: "white" | "light";
}

export default function AlternatingRows({
  rows,
  background = "white",
}: AlternatingRowsProps) {
  return (
    <SectionWrapper background={background} padding="md">
      <div className="space-y-16 md:space-y-24">
        {rows.map((row, index) => (
          <div
            key={row.title}
            className={`lg:flex lg:items-center lg:gap-16 ${
              index % 2 === 1 ? "lg:flex-row-reverse" : ""
            }`}
          >
            {/* Image placeholder */}
            <div className="lg:w-1/2">
              <div className="bg-slate-100 rounded-lg aspect-[4/3] flex items-center justify-center text-slate-400 text-sm">
                Image — {row.title}
              </div>
            </div>

            {/* Text content */}
            <div className="mt-8 lg:mt-0 lg:w-1/2">
              <Heading level={3} eyebrow={row.eyebrow}>
                {row.title}
              </Heading>
              <p className="mt-3 text-slate-600 leading-relaxed">
                {row.description}
              </p>
              {row.bullets && row.bullets.length > 0 && (
                <ul className="mt-4 space-y-2">
                  {row.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start text-sm text-slate-600">
                      <svg
                        className="w-4 h-4 mr-2 mt-0.5 text-amber flex-shrink-0"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={2.5}
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M4.5 12.75l6 6 9-13.5"
                        />
                      </svg>
                      {bullet}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}