import { SectionWrapper, Heading, Card, Button } from "@/components/ui";

interface ResourcePreviewItem {
  title: string;
  excerpt: string;
  href: string;
  topicTag?: string;
  date?: string;
}

interface ResourcesPreviewProps {
  resources: ResourcePreviewItem[];
}

export default function ResourcesPreview({ resources }: ResourcesPreviewProps) {
  return (
    <SectionWrapper background="white" padding="md">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
        <Heading level={2} eyebrow="Resources">
          Guides, Standards & Technical Articles
        </Heading>
        <Button variant="secondary" size="sm" as="a" href="/resources" className="flex-shrink-0">
          {"View all resources →"}
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {resources.map((resource) => (
          <Card key={resource.href} variant="outlined" href={resource.href}>
            {resource.topicTag && (
              <span className="inline-flex items-center px-2 py-0.5 text-xs font-medium text-amber-dark bg-amber/10 rounded mb-3">
                {resource.topicTag}
              </span>
            )}
            <h3 className="text-base font-semibold text-navy group-hover:text-amber-dark transition-colors leading-snug">
              {resource.title}
            </h3>
            <p className="mt-2 text-sm text-slate-500 line-clamp-3">
              {resource.excerpt}
            </p>
            {resource.date && (
              <p className="mt-4 text-xs text-slate-400">
                {new Date(resource.date).toLocaleDateString("en-IE", {
                  year: "numeric",
                  month: "long",
                })}
              </p>
            )}
          </Card>
        ))}
      </div>
    </SectionWrapper>
  );
}