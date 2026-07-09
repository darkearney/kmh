/**
 * WordPress Headless CMS — Data Fetching Layer
 *
 * Connects to the existing WordPress instance via REST API v2.
 * Content is fetched at build time (SSG) with ISR revalidation.
 *
 * Setup required on WordPress:
 * 1. Install WPGraphQL plugin (optional, for GraphQL queries)
 * 2. Install ACF Pro (for structured content fields)
 * 3. Create Application Password (Users → Profile → Application Passwords)
 * 4. Set WORDPRESS_API_URL in .env.local
 */

const WP_API_URL =
  process.env.WORDPRESS_API_URL || "https://kearneymaterialhandling.com/wp-json";

const WP_AUTH_TOKEN = process.env.WORDPRESS_AUTH_TOKEN || "";

// Default revalidation interval (seconds) — rebuild pages every 60s if content changed
export const WP_REVALIDATE = 60;

interface FetchOptions {
  revalidate?: number;
  tags?: string[];
}

/**
 * Base fetch wrapper for WordPress REST API
 */
async function wpFetch<T>(
  endpoint: string,
  options: FetchOptions = {}
): Promise<T> {
  const { revalidate = WP_REVALIDATE, tags } = options;

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  if (WP_AUTH_TOKEN) {
    const WP_USERNAME = process.env.WORDPRESS_USERNAME || "";
    headers["Authorization"] = `Basic ${Buffer.from(`${WP_USERNAME}:${WP_AUTH_TOKEN}`).toString("base64")}`;
  }

  const res = await fetch(`${WP_API_URL}${endpoint}`, {
    headers,
    next: {
      revalidate,
      ...(tags ? { tags } : {}),
    },
  });

  if (!res.ok) {
    throw new Error(
      `WordPress API error: ${res.status} ${res.statusText} — ${endpoint}`
    );
  }

  return res.json();
}

/**
 * Fetch all published pages
 */
export async function getPages() {
  return wpFetch<WPPage[]>("/wp/v2/pages?per_page=100&status=publish", {
    tags: ["wp-pages"],
  });
}

/**
 * Fetch a single page by slug
 */
export async function getPageBySlug(slug: string) {
  const pages = await wpFetch<WPPage[]>(
    `/wp/v2/pages?slug=${encodeURIComponent(slug)}&status=publish`,
    { tags: [`wp-page-${slug}`] }
  );
  return pages[0] || null;
}

/**
 * Fetch all published posts (resources/articles)
 */
export async function getPosts(perPage = 100) {
  return wpFetch<WPPost[]>(
    `/wp/v2/posts?per_page=${perPage}&status=publish&_embed`,
    { tags: ["wp-posts"] }
  );
}

/**
 * Fetch a single post by slug
 */
export async function getPostBySlug(slug: string) {
  const posts = await wpFetch<WPPost[]>(
    `/wp/v2/posts?slug=${encodeURIComponent(slug)}&status=publish&_embed`,
    { tags: [`wp-post-${slug}`] }
  );
  return posts[0] || null;
}

/**
 * Fetch posts by category slug
 */
export async function getPostsByCategory(categorySlug: string) {
  // First get the category ID
  const categories = await wpFetch<WPCategory[]>(
    `/wp/v2/categories?slug=${encodeURIComponent(categorySlug)}`
  );

  if (!categories[0]) return [];

  return wpFetch<WPPost[]>(
    `/wp/v2/posts?categories=${categories[0].id}&per_page=100&status=publish&_embed`,
    { tags: [`wp-category-${categorySlug}`] }
  );
}

/**
 * Fetch all categories
 */
export async function getCategories() {
  return wpFetch<WPCategory[]>("/wp/v2/categories?per_page=100", {
    tags: ["wp-categories"],
  });
}

/**
 * Fetch media by ID (for featured images)
 */
export async function getMedia(id: number) {
  return wpFetch<WPMedia>(`/wp/v2/media/${id}`, {
    tags: [`wp-media-${id}`],
  });
}

// ============================================
// WordPress REST API Types
// ============================================

export interface WPPage {
  id: number;
  slug: string;
  title: { rendered: string };
  content: { rendered: string };
  excerpt: { rendered: string };
  featured_media: number;
  date: string;
  modified: string;
  acf?: Record<string, unknown>; // ACF custom fields
}

export interface WPPost {
  id: number;
  slug: string;
  title: { rendered: string };
  content: { rendered: string };
  excerpt: { rendered: string };
  featured_media: number;
  date: string;
  modified: string;
  categories: number[];
  tags: number[];
  acf?: Record<string, unknown>;
  _embedded?: {
    "wp:featuredmedia"?: WPMedia[];
    "wp:term"?: WPCategory[][];
    author?: WPAuthor[];
  };
}

export interface WPCategory {
  id: number;
  name: string;
  slug: string;
  description: string;
  count: number;
}

export interface WPMedia {
  id: number;
  source_url: string;
  alt_text: string;
  media_details: {
    width: number;
    height: number;
    sizes: Record<
      string,
      { source_url: string; width: number; height: number }
    >;
  };
}

export interface WPAuthor {
  id: number;
  name: string;
  description: string;
  avatar_urls: Record<string, string>;
}
