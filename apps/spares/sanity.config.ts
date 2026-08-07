// apps/spares/sanity.config.ts
//
// Studio configuration — this is what renders at /studio (see the route
// file below). Deliberately minimal for now: one plugin (structure tool),
// the schema we've defined so far. Add @sanity/vision back in later if
// you want a GROQ playground inside the Studio itself.

import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { schema } from "./sanity/schemaTypes";
import { apiVersion, dataset, projectId } from "./sanity/env";

export default defineConfig({
  basePath: "/studio",
  projectId,
  dataset,
  schema,
  plugins: [structureTool()],
});