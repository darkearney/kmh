import type { Metadata } from "next";
import { generatePageMeta } from "@kmh/lib/metadata";
import { Container, Heading, Card, Badge } from "@/components/ui";
import { CtaBand } from "@/components/sections";

export const metadata: Metadata = generatePageMeta({
  title: "Resources — Guides, Standards & Technical Articles",
  description:
    "Technical guides, regulatory information, and practical articles on cement silos, batching plants, silo protection, and bulk material handling. Written by engineers, for engineers.",
  path: "/resources",
});

interface ResourceItem {
  title: string;
  excerpt: string;
  href: string;
  topicTag: string;
  date: string;
  readTime: string;
}

const resources: ResourceItem[] = [
  {
    title: "Cement Silo Dust Control: Regulations, Standards & Compliance",
    excerpt:
      "What Irish and UK regulations require for cement silo dust management. Covers filtration standards, pressure relief, overfill protection, and how to assess whether your current setup meets the standard.",
    href: "/resources/cement-silo-dust-control-regulations",
    topicTag: "Safety & Compliance",
    date: "2026-05-08",
    readTime: "12 min read",
  },
  {
    title: "The Anatomy of a High-Performance Bulk Storage Silo",
    excerpt:
      "A complete guide to the components, materials, and engineering decisions that determine silo performance and service life. Covers filtration, aeration, safety systems, ATEX compliance, and maintenance for UK and Irish operations.",
    href: "/resources/bulk-storage-silo-guide",
    topicTag: "Technical Guide",
    date: "2026-04-17",
    readTime: "18 min read",
  },
];

// TODO: Phase 6 content-migration branch will add more articles here.
// When WordPress headless is wired up, this page will pull articles
// dynamically via the WordPress API instead of this static array.

export default function ResourcesPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-navy py-12 md:py-16">
        <Container>
          <Heading
            level={1}
            eyebrow="Resources"
            className="[&_h1]:text-white [&_span]:text-amber"
          >
            Guides, Standards & Technical Articles
          </Heading>
          <p className="mt-4 text-lg text-slate-300 max-w-2xl">
            Practical information on cement silos, batching plants, silo
            protection systems, and bulk material handling — written by
            engineers, for the people who specify, operate, and maintain
            this equipment.
          </p>
        </Container>
      </section>

      {/* Topic filters — static for now, interactive later */}
      <section className="border-b border-slate-200">
        <Container>
          <div className="py-4 flex flex-wrap gap-2">
            <span className="px-3 py-1.5 text-sm font-medium text-white bg-navy rounded-full cursor-default">
              All
            </span>
            {["Safety & Compliance", "Technical Guide", "Maintenance"].map(
              (tag) => (
                <span
                  key={tag}
                  className="px-3 py-1.5 text-sm font-medium text-slate-600 bg-slate-100 rounded-full hover:bg-slate-200 transition-colors cursor-pointer"
                >
                  {tag}
                </span>
              )
            )}
          </div>
        </Container>
      </section>

      {/* Articles grid */}
      <section className="py-12 md:py-16">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {resources.map((resource) => (
              <Card key={resource.href} variant="outlined" href={resource.href}>
                <Badge variant="amber" size="sm">
                  {resource.topicTag}
                </Badge>
                <h2 className="mt-3 text-lg font-semibold text-navy leading-snug group-hover:text-amber-dark transition-colors">
                  {resource.title}
                </h2>
                <p className="mt-2 text-sm text-slate-500 line-clamp-3">
                  {resource.excerpt}
                </p>
                <div className="mt-4 flex items-center gap-3 text-xs text-slate-400">
                  <time dateTime={resource.date}>
                    {new Date(resource.date).toLocaleDateString("en-IE", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </time>
                  <span>·</span>
                  <span>{resource.readTime}</span>
                </div>
              </Card>
            ))}

            {/* Placeholder for future articles */}
            <div className="border-2 border-dashed border-slate-200 rounded-lg p-6 flex flex-col items-center justify-center text-center">
              <p className="text-sm font-medium text-slate-400">
                More articles coming soon
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Cement silo maintenance, storage comparisons, and more
              </p>
            </div>
          </div>
        </Container>
      </section>

      <CtaBand
        heading="Need Technical Advice?"
        subtitle="Our engineering team can help with silo specifications, protection system assessments, and batching plant design."
      />
    </>
  );
}