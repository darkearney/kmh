// apps/spares-studio/sanity.config.ts
//
// Standalone Studio — not embedded in Next.js, deployed separately to
// avoid the SWR/Next.js 16 compatibility issue. Reads the same Sanity
// project as apps/spares, so content edited here shows up on the live
// site immediately (subject to CDN cache).

import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { schemaTypes } from "./schemas";

export default defineConfig({
  name: "kmh-spares",
  title: "KMH Spares Content",
  projectId: "4wslnycv",
  dataset: "production",
  plugins: [structureTool(), visionTool()],
  schema: {
    types: schemaTypes,
  },
});