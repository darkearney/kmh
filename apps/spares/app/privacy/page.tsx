// apps/spares/app/privacy/page.tsx
//
// Rebuilt on the site's actual design primitives instead of raw
// Tailwind Typography classes — navy ContentHero matching Hero.tsx's
// treatment, PageSection for the surface-toned body area matching the
// homepage's alternating rhythm, and ProseContent rendering the Sanity
// body with real navy/slate/amber tokens instead of browser defaults.

import { notFound } from "next/navigation";
import { getLegalPageBySlug } from "@/sanity/lib/queries";
import { ContentHero } from "@/app/components/ui/ContentHero";
import { PageSection } from "@/app/components/ui/PageSection";
import { Container } from "@/app/components/ui/Container";
import { ProseContent } from "@/app/components/ui/ProseContent";

export const metadata = {
  title: "Privacy Policy | KMH Spares",
};

export default async function PrivacyPolicyPage() {
  const page = await getLegalPageBySlug("privacy");

  if (!page) {
    notFound();
  }

  const formattedDate = new Date(page.lastUpdated).toLocaleDateString(
    "en-IE",
    { year: "numeric", month: "long", day: "numeric" }
  );

  return (
    <>
      <ContentHero
        eyebrow="Legal"
        title={page.title}
        intro={`Last updated: ${formattedDate}`}
      />

      <PageSection tone="surface">
        <Container>
          {page.draftNotice && (
            <div className="mb-10 max-w-2xl rounded-md border border-amber bg-amber/10 px-5 py-4 text-sm text-navy">
              <strong className="font-semibold">Draft notice:</strong> this
              page has not yet been reviewed by a solicitor. Untick &quot;Show
              draft notice&quot; in Sanity once that review is complete.
            </div>
          )}

          <ProseContent value={page.body} />
        </Container>
      </PageSection>
    </>
  );
}