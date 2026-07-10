import { Container, Breadcrumb, Heading } from "@/components/ui";
import TableOfContents from "./TableOfContents";
import SidebarEmailSignup from "./SidebarEmailSignup";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface RelatedPost {
  title: string;
  href: string;
  topicTag?: string;
}

interface ResourceLayoutProps {
  breadcrumbs: BreadcrumbItem[];
  title: string;
  description: string;
  date: string;
  readTime?: string;
  author?: string;
  topicTag?: string;
  relatedPosts?: RelatedPost[];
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
  relatedPosts = [],
  children,
}: ResourceLayoutProps) {
  return (
    <>
      {/* Article header */}
      <section className="bg-navy py-10 md:py-14 lg:py-16">
        <Container>
          <Breadcrumb
            items={breadcrumbs}
            className="[&_a]:text-slate-400 [&_a:hover]:text-white [&_span]:text-slate-300 [&_span.text-slate-300]:text-slate-500"
          />
          <div className="mt-6 max-w-3xl">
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

      {/* Article content with sidebar */}
      <Container>
        <div className="py-12 md:py-16 lg:flex lg:gap-12">
          {/* Main article */}
          <article className="flex-1 min-w-0 prose">{children}</article>

          {/* Sidebar — hidden on mobile */}
          <aside className="hidden lg:block w-72 flex-shrink-0">
            <div className="sticky top-24 space-y-8">
              {/* Table of contents */}
              <TableOfContents />

              {/* Email signup */}
              <SidebarEmailSignup />

              {/* Related posts */}
              {relatedPosts.length > 0 && (
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
                    Related Articles
                  </h3>
                  <ul className="space-y-3">
                    {relatedPosts.map((post) => (
                      <li key={post.href}>
                        
                        <a  href={post.href}
                          className="block group"
                        >
                          {post.topicTag && (
                            <span className="text-xs text-amber-dark font-medium">
                              {post.topicTag}
                            </span>
                          )}
                          <span className="block text-sm text-slate-700 group-hover:text-navy transition-colors duration-150 leading-snug">
                            {post.title}
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* CTA card */}
              <div className="bg-slate-50 rounded-lg p-5 border border-slate-200">
                <p className="text-sm font-semibold text-navy">
                  Need expert advice?
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  {"Our engineering team can help with silo specifications, protection systems, and compliance."}
                </p>
                
                <a  href="/contact"
                  className="mt-3 inline-flex items-center px-4 py-2 bg-amber text-navy text-sm font-semibold rounded-lg hover:bg-amber-light transition-colors duration-150"
                >
                  Get in Touch
                </a>
              </div>
            </div>
          </aside>
        </div>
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