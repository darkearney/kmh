interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  className?: string;
}

function generateBreadcrumbSchema(
  items: BreadcrumbItem[],
  siteUrl: string
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      ...(item.href ? { item: `${siteUrl}${item.href}` } : {}),
    })),
  };
}

export default function Breadcrumb({ items, className = "" }: BreadcrumbProps) {
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://kearneymaterialhandling.com";

  const schema = generateBreadcrumbSchema(items, siteUrl);

  return (
    <nav aria-label="Breadcrumb" className={`py-3 ${className}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <ol className="flex flex-wrap items-center gap-1 text-sm text-slate-500">
        {items.map((item, index) => (
          <li key={item.label} className="flex items-center gap-1">
            {index > 0 && (
              <span className="text-slate-300 mx-1" aria-hidden="true">
                /
              </span>
            )}
            {item.href && index < items.length - 1 ? (
              <a
                href={item.href}
                className="hover:text-navy transition-colors duration-150"
              >
                {item.label}
              </a>
            ) : (
              <span className="text-slate-700 font-medium" aria-current="page">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
