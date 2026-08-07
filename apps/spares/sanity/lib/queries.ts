// apps/spares/sanity/lib/queries.ts

import { client } from "./client";

export interface LegalPageData {
  title: string;
  lastUpdated: string;
  draftNotice: boolean;
  body: any[]; // Portable Text blocks — typed loosely here, rendered via @portabletext/react
  seoDescription?: string;
}

export async function getLegalPageBySlug(
  slug: string
): Promise<LegalPageData | null> {
  const query = `*[_type == "legalPage" && slug.current == $slug][0]{
    title,
    lastUpdated,
    draftNotice,
    body,
    seoDescription
  }`;

  return client.fetch(
    query,
    { slug },
    { next: { tags: [`legal-page-${slug}`] } } // pairs with a future Sanity webhook -> revalidateTag, same pattern as the Shopify one
  );
}