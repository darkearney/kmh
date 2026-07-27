import type { Metadata } from "next";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://kearneymaterialhandling.com";
const SITE_NAME = "Kearney Material Handling";

interface PageMetaInput {
  title: string;
  description: string;
  path: string;
  ogImage?: string;
  noIndex?: boolean;
}

/**
 * Generate consistent Metadata for any page
 */
export function generatePageMeta({
  title,
  description,
  path,
  ogImage,
  noIndex = false,
}: PageMetaInput): Metadata {
  const url = `${SITE_URL}${path}`;
  const image = ogImage || `${SITE_URL}/og-default.jpg`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: `${title} | ${SITE_NAME}`,
      description,
      url,
      siteName: SITE_NAME,
      images: [{ url: image, width: 1200, height: 630 }],
      type: "website",
      locale: "en_IE",
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE_NAME}`,
      description,
      images: [image],
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
  };
}

/**
 * Generate Organization JSON-LD schema (included on every page via layout)
 */
export function getOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    description:
      "Cement silos, batching plant systems & material handling equipment. Designed, fabricated & installed across Ireland and the UK.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Ballykilleen",
      addressLocality: "Edenderry",
      addressRegion: "Co. Offaly",
      postalCode: "R45 HY30",
      addressCountry: "IE",
    },
    telephone: "+353469731461",
    email: "info@kearneymh.com",
    areaServed: [
      { "@type": "Country", name: "Ireland" },
      { "@type": "Country", name: "United Kingdom" },
    ],
    sameAs: [
      "https://ie.linkedin.com/company/kearneymaterialhandling",
    ],
  };
}

/**
 * Generate LocalBusiness JSON-LD schema
 */
export function getLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: SITE_NAME,
    url: SITE_URL,
    image: `${SITE_URL}/logo.png`,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Ballykilleen",
      addressLocality: "Edenderry",
      addressRegion: "Co. Offaly",
      postalCode: "R45 HY30",
      addressCountry: "IE",
    },
    telephone: "+353469731461",
    email: "info@kearneymh.com",
    geo: {
      "@type": "GeoCoordinates",
      latitude: 53.3448,
      longitude: -7.0482,
    },
    openingHours: "Mo-Fr 08:00-17:00",
    priceRange: "$$",
  };
}

/**
 * Generate FAQPage JSON-LD schema from Q&A pairs
 */
export function getFAQSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

/**
 * Generate Article JSON-LD schema for resource pages
 */
export function getArticleSchema({
  title,
  description,
  path,
  datePublished,
  dateModified,
  authorName,
  image,
}: {
  title: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified: string;
  authorName: string;
  image?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    url: `${SITE_URL}${path}`,
    datePublished,
    dateModified,
    author: {
      "@type": "Person",
      name: authorName,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/logo.png`,
      },
    },
    ...(image ? { image } : {}),
  };
}
