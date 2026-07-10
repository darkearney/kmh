import { SectionWrapper, Heading, Card } from "@/components/ui";

export interface TypeCard {
  title: string;
  description: string;
  href: string;
}

interface TypeCardsGridProps {
  heading?: string;
  eyebrow?: string;
  cards: TypeCard[];
  columns?: 2 | 3 | 4;
  background?: "white" | "light";
}

export default function TypeCardsGrid({
  heading = "Types & Configurations",
  eyebrow = "Explore",
  cards,
  columns = 3,
  background = "light",
}: TypeCardsGridProps) {
  const colClasses = {
    2: "md:grid-cols-2",
    3: "md:grid-cols-2 lg:grid-cols-3",
    4: "md:grid-cols-2 lg:grid-cols-4",
  };

  return (
    <SectionWrapper background={background} padding="md">
      <Heading level={2} eyebrow={eyebrow}>
        {heading}
      </Heading>

      <div className={`mt-8 grid grid-cols-1 ${colClasses[columns]} gap-6`}>
        {cards.map((card) => (
          <Card key={card.href} variant="accent" href={card.href}>
            <h3 className="text-lg font-semibold text-navy group-hover:text-amber-dark transition-colors">
              {card.title}
            </h3>
            <p className="mt-2 text-sm text-slate-500">{card.description}</p>
            <span className="mt-4 inline-flex items-center text-sm font-medium text-navy group-hover:text-amber-dark transition-colors">
              {"Learn more →"}
            </span>
          </Card>
        ))}
      </div>
    </SectionWrapper>
  );
}