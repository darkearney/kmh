import { Container, Breadcrumb, Heading } from "@/components/ui";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PillarPageLayoutProps {
  breadcrumbs: BreadcrumbItem[];
  eyebrow?: string;
  title: string;
  intro: string;
  children: React.ReactNode;
}

export default function PillarPageLayout({
  breadcrumbs,
  eyebrow,
  title,
  intro,
  children,
}: PillarPageLayoutProps) {
  return (
    <>
      {/* Hero banner */}
      <section className="bg-navy py-12 md:py-16 lg:py-20">
        <Container>
          <Breadcrumb
            items={breadcrumbs}
            className="[&_a]:text-slate-400 [&_a:hover]:text-white [&_span]:text-slate-300 [&_span.text-slate-300]:text-slate-500"
          />
          <div className="mt-6 max-w-3xl">
            <Heading level={1} eyebrow={eyebrow} className="[&_h1]:text-white [&_span]:text-amber">
              {title}
            </Heading>
            <p className="mt-4 text-lg text-slate-300 leading-relaxed">
              {intro}
            </p>
          </div>
        </Container>
      </section>

      {/* Page content */}
      <div>{children}</div>
    </>
  );
}