/**
 * Maps Next.js spares page slugs to Shopify collection handles.
 *
 * Update these handles to match your actual Shopify collection URLs.
 * Find them in Shopify Admin → Products → Collections → click a collection
 * → the handle is the last part of the URL.
 *
 * Example: if the Shopify URL is /collections/silo-valves,
 * the handle is "silo-valves"
 */

export const collectionHandleMap: Record<string, string> = {
  "silo-valves": "silo-valves",
  "filters": "filters",
  "silo-monitoring": "silo-monitoring",
  "mixers-aeration": ["mixers", "aeration"],
  "silo-filling-conveying": "silo-filling-conveying",
};

/**
 * Metadata for each collection page — used for headings and descriptions
 * when Shopify collection data isn't available or needs supplementing.
 */
export const collectionMeta: Record<string, { title: string; eyebrow: string; description: string }> = {
  "silo-valves": {
    title: "Silo Valves",
    eyebrow: "Spare Parts",
    description:
      "Butterfly valves, slide gate valves, and pneumatic actuators for cement silo discharge. Manual and pneumatically actuated.",
  },
  "filters": {
    title: "Filters & Filtration",
    eyebrow: "Spare Parts",
    description:
      "Complete bin vent filter units and replacement cartridges for cement silos. MIX srl SkyFilter range with nominal filtration areas from 10m² to 24m².",
  },
  "silo-monitoring": {
    title: "Silo Monitoring & Instrumentation",
    eyebrow: "Spare Parts",
    description:
      "Level gauges, pressure relief valves, and safety instrumentation for cement silo monitoring and compliance.",
  },
  "mixers-aeration": {
    title: "Mixers & Aeration",
    eyebrow: "Spare Parts",
    description:
      "Aeration nozzles, pads, and flow aid components for cement silo cone sections. Prevent bridging and rat-holing.",
  },
  "silo-filling-conveying": {
    title: "Silo Filling & Conveying",
    eyebrow: "Spare Parts",
    description:
      "Fill pipes, couplings, inspection doors, and screw conveyor components for cement silo fill systems.",
  },
};