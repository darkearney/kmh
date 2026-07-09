import { SectionWrapper, Heading, Button } from "@/components/ui";

interface FeaturedProjectProps {
  clientName: string;
  location: string;
  summary: string;
  products: string[];
  href?: string;
  imagePlaceholder?: boolean;
}

export default function FeaturedProject({
  clientName,
  location,
  summary,
  products,
  href,
  imagePlaceholder = true,
}: FeaturedProjectProps) {
  return (
    <SectionWrapper background="light" padding="md">
      <Heading level={2} align="center" eyebrow="Recent Project">
        Built, Delivered, Commissioned
      </Heading>

      <div className="mt-12 lg:flex lg:items-center lg:gap-12">
        {/* Image / placeholder */}
        <div className="lg:w-1/2">
          {imagePlaceholder ? (
            <div className="bg-slate-200 rounded-lg aspect-[4/3] flex items-center justify-center text-slate-400 text-sm">
              Project photo — to be added
            </div>
          ) : null}
        </div>

        {/* Project details */}
        <div className="mt-8 lg:mt-0 lg:w-1/2">
          <h3 className="text-xl font-bold text-navy">{clientName}</h3>
          <p className="mt-1 text-sm text-slate-500">{location}</p>

          <p className="mt-4 text-slate-600 leading-relaxed">{summary}</p>

          {/* Products supplied */}
          <div className="mt-6">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
              Scope of supply
            </h4>
            <ul className="flex flex-wrap gap-2">
              {products.map((product) => (
                <li
                  key={product}
                  className="px-3 py-1 text-xs font-medium text-navy bg-navy/5 rounded-full"
                >
                  {product}
                </li>
              ))}
            </ul>
          </div>

          {href && (
            <Button variant="primary" size="md" as="a" href={href} className="mt-8">
              View Full Project
            </Button>
          )}
        </div>
      </div>
    </SectionWrapper>
  );
}