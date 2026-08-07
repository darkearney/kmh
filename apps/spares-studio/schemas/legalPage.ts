// apps/spares-studio/schemas/legalPage.ts
//
// Identical to the schema in apps/spares/sanity/schemaTypes/legalPage.ts
// — Sanity Studio and the Next.js reader both need to know the same
// schema shape. Keep these two files in sync when the schema evolves;
// they're intentionally duplicated rather than shared because the two
// apps have different tsconfigs and dependency trees.

import { defineField, defineType } from "sanity";

export const legalPage = defineType({
  name: "legalPage",
  title: "Legal Page",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      description:
        "URL path — e.g. 'privacy' for /privacy, 'terms' for /terms",
      options: { source: "title" },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "lastUpdated",
      title: "Last Updated",
      type: "date",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "draftNotice",
      title: "Show draft/review notice banner",
      type: "boolean",
      description:
        "Tick this while the page is still pending legal review — shows an amber warning banner on the live page so it's never mistaken for finished.",
      initialValue: true,
    }),
    defineField({
      name: "body",
      title: "Body",
      type: "array",
      of: [
        {
          type: "block",
          styles: [
            { title: "Normal", value: "normal" },
            { title: "H2", value: "h2" },
            { title: "H3", value: "h3" },
          ],
          lists: [{ title: "Bullet", value: "bullet" }],
          marks: {
            decorators: [
              { title: "Bold", value: "strong" },
              { title: "Italic", value: "em" },
            ],
            annotations: [
              {
                name: "link",
                type: "object",
                title: "Link",
                fields: [
                  {
                    name: "href",
                    type: "url",
                    title: "URL",
                  },
                ],
              },
            ],
          },
        },
      ],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "seoDescription",
      title: "SEO Description",
      type: "text",
      rows: 2,
    }),
  ],
});