import { Container, Breadcrumb, Heading } from "@/components/ui";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface SiblingLink {
  label: string;
  href: string;
}

interface ChildPageLayoutProps {
  breadcrumbs: BreadcrumbItem[];
  eyebrow?: string;
  title: string;
  intro: string;
  parentLabel: string;
  parentHref: string;
  siblings?: SiblingLink[];
  children: React.ReactNode;
}

export default function ChildPageLayout({
  breadcrumbs,
  eyebrow,
  title,
  intro,
  parentLabel,
  parentHref,
  siblings = [],
  children,
}: ChildPageLayoutProps) {
  return (
    <>
      {/* Hero banner — slightly smaller than pillar */}
      <section className="bg-navy py-10 md:py-14 lg:py-16">
        <Container>
          <Breadcrumb
            items={breadcrumbs}
            className="[&_a]:text-slate-400 [&_a:hover]:text-white [&_span]:text-slate-300 [&_span.text-slate-300]:text-slate-500"
          />
          <div className="mt-6 max-w-3xl">
            <Heading level={1} eyebrow={eyebrow} className="[&_h1]:text-white [&_span]:text-amber">
              {title}
            </Heading>
            <p className="mt-4 text-base text-slate-300 leading-relaxed">
              {intro}
            </p>
          </div>
        </Container>
      </section>

      {/* Content area with sidebar */}
      <Container>
        <div className="py-12 md:py-16 lg:flex lg:gap-12">
          {/* Main content */}
          <div className="flex-1 min-w-0">{children}</div>

          {/* Sidebar — hidden on mobile, visible on lg+ */}
          <aside className="hidden lg:block w-72 flex-shrink-0">
            <div className="sticky top-24 space-y-8">
              {/* Back to parent pillar */}
              <div>
                
                <a  href={parentHref}
                  className="inline-flex items-center text-sm font-medium text-navy hover:text-amber-dark transition-colors duration-150"
                >
                  <svg className="w-4 h-4 mr-1.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
                  </svg>
                  {parentLabel}
                </a>
              </div>

              {/* Sibling pages */}
              {siblings.length > 0 && (
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
                    Related
                  </h3>
                  <ul className="space-y-1.5">
                    {siblings.map((sibling) => (
                      <li key={sibling.href}>
                        
                        <a  href={sibling.href}
                          className="block text-sm text-slate-600 hover:text-navy transition-colors duration-150 py-1"
                        >
                          {sibling.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* CTA card */}
              <div className="bg-slate-50 rounded-lg p-5 border border-slate-200">
                <p className="text-sm font-semibold text-navy">
                  Need a quote?
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Tell us about your requirements and we&apos;ll come back within 24 hours.
                </p>
                
                <a  href="/contact"
                  className="mt-3 inline-flex items-center px-4 py-2 bg-amber text-navy text-sm font-semibold rounded-lg hover:bg-amber-light transition-colors duration-150"
                >
                  Get a Quote
                </a>
              </div>
            </div>
          </aside>
        </div>
      </Container>
    </>
  );
}