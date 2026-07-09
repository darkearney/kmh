import { Container, Breadcrumb, Heading } from "@/components/ui";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface ResourceLayoutProps {
  breadcrumbs: BreadcrumbItem[];
  title: string;
  description: string;
  date: string;
  readTime?: string;
  author?: string;
  topicTag?: string;
  children: React.ReactNode;
}

export default function ResourceLayout({
  breadcrumbs,
  title,
  description,
  date,
  readTime,
  author,
  topicTag,
  children,
}: ResourceLayoutProps) {
  return (
    <>
      {/* Article header */}
      <section className="bg-navy py-10 md:py-14 lg:py-16">
        <Container size="narrow">
          <Breadcrumb
            items={breadcrumbs}
            className="[&_a]:text-slate-400 [&_a:hover]:text-white [&_span]:text-slate-300 [&_span.text-slate-300]:text-slate-500"
          />
          <div className="mt-6">
            {topicTag && (
              <span className="inline-flex items-center px-2.5 py-1 text-xs font-medium text-amber border border-amber/30 rounded mb-4">
                {topicTag}
              </span>
            )}
            <Heading level={1} className="[&_h1]:text-white">
              {title}
            </Heading>
            <p className="mt-4 text-base text-slate-300 leading-relaxed">
              {description}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-slate-400">
              {author && <span>{author}</span>}
              {author && <span className="text-slate-600">·</span>}
              <time dateTime={date}>
                {new Date(date).toLocaleDateString("en-IE", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </time>
              {readTime && (
                <>
                  <span className="text-slate-600">·</span>
                  <span>{readTime}</span>
                </>
              )}
            </div>
          </div>
        </Container>
      </section>

      {/* Article content */}
      <Container size="narrow">
        <article className="py-12 md:py-16 prose">{children}</article>
      </Container>

      {/* Bottom CTA */}
      <section className="bg-slate-50 border-t border-slate-200">
        <Container size="narrow">
          <div className="py-12 md:py-16 text-center">
            <p className="text-lg font-semibold text-navy">
              Need help with your silo or batching plant?
            </p>
            <p className="mt-2 text-sm text-slate-500">
              Our engineering team can advise on the right solution for your operation.
            </p>
            
            <a  href="/contact"
              className="mt-6 inline-flex items-center px-6 py-3 bg-amber text-navy text-sm font-semibold rounded-lg hover:bg-amber-light transition-colors duration-150"
            >
              Get in Touch
            </a>
          </div>
        </Container>
      </section>
    </>
  );
}