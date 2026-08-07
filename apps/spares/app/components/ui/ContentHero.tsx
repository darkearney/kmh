// apps/spares/app/components/ui/ContentHero.tsx
//
// A simpler sibling of Hero.tsx for non-marketing pages — same navy
// background, eyebrow, and fluid H1 treatment, but no product collage
// (nothing to showcase on a Privacy Policy or FAQ page). Used at the
// top of every legal/content page from here on so they open with the
// same visual weight as the rest of the site instead of starting flat.

import { Container } from "./Container";
import { Eyebrow } from "./Eyebrow";

interface Props {
  eyebrow: string;
  title: string;
  intro?: string;
}

export function ContentHero({ eyebrow, title, intro }: Props) {
  return (
    <section className="bg-navy text-white">
      <Container className="py-16 md:py-20">
        <Eyebrow tone="white">{eyebrow}</Eyebrow>
        <h1 className="max-w-2xl text-[clamp(2rem,4.5vw,3rem)] font-extrabold leading-[1.05] tracking-[-0.01em]">
          {title}
        </h1>
        {intro && (
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-slate-300">
            {intro}
          </p>
        )}
      </Container>
    </section>
  );
}