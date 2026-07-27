import { revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

/**
 * On-demand ISR Revalidation Webhook
 *
 * WordPress fires this route when content is saved/updated.
 * Install a webhook plugin (e.g., WP Webhooks) that POSTs to:
 *   https://kearneymaterialhandling.com/api/revalidate
 *
 * Body: { "secret": "your_secret", "tag": "wp-pages" }
 *
 * Tags correspond to the cache tags in wordpress.ts:
 *   - "wp-pages" — revalidates all pages
 *   - "wp-posts" — revalidates all posts/resources
 *   - "wp-page-{slug}" — revalidates a specific page
 *   - "wp-post-{slug}" — revalidates a specific post
 */

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { secret, tag } = body;

    // Verify the secret matches
    if (secret !== process.env.REVALIDATION_SECRET) {
      return NextResponse.json(
        { message: "Invalid revalidation secret" },
        { status: 401 }
      );
    }

    if (!tag || typeof tag !== "string") {
      return NextResponse.json(
        { message: "Missing or invalid tag parameter" },
        { status: 400 }
      );
    }

    // Revalidate the specified cache tag
    // Next.js 16 requires a cache profile as second argument
    revalidateTag(tag, "default");

    return NextResponse.json({
      revalidated: true,
      tag,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Revalidation error:", error);
    return NextResponse.json(
      { message: "Error revalidating" },
      { status: 500 }
    );
  }
}
