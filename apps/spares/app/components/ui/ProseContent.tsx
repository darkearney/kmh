// apps/spares/app/components/ui/ProseContent.tsx
//
// Renders Sanity Portable Text using the site's actual type scale and
// colour tokens (navy headings, slate-700 body, amber-dark links) —
// replacing the generic Tailwind Typography `prose prose-sm` class the
// old Privacy Policy used, which rendered with browser-default sizing
// and no relationship to the rest of the site at all.

import { PortableText, type PortableTextComponents } from "@portabletext/react";

const components: PortableTextComponents = {
  block: {
    h2: ({ children }) => (
      <h2 className="mb-4 mt-10 text-2xl font-bold tracking-[-0.01em] text-navy first:mt-0">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="mb-3 mt-8 text-lg font-semibold text-navy">
        {children}
      </h3>
    ),
    normal: ({ children }) => (
      <p className="mb-4 leading-relaxed text-slate-700">{children}</p>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="mb-4 ml-5 list-disc space-y-2 text-slate-700">
        {children}
      </ul>
    ),
  },
  marks: {
    strong: ({ children }) => (
      <strong className="font-semibold text-navy">{children}</strong>
    ),
    link: ({ value, children }) => (
      <a
        href={value?.href}
        className="text-amber-dark underline underline-offset-2 hover:text-navy"
        target={value?.href?.startsWith("http") ? "_blank" : undefined}
        rel={value?.href?.startsWith("http") ? "noopener noreferrer" : undefined}
      >
        {children}
      </a>
    ),
  },
};

export function ProseContent({ value }: { value: any[] }) {
  return (
    <div className="max-w-2xl">
      <PortableText value={value} components={components} />
    </div>
  );
}