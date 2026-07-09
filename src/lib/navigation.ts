export interface NavChild {
  label: string;
  href: string;
  description?: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavChild[];
}

export const navigation: NavItem[] = [
  {
    label: "Storage Silos",
    href: "/cement-silos",
    children: [
      {
        label: "Cement Silos",
        href: "/cement-silos",
        description: "Vertical, horizontal & modular silos for cement & powder storage",
      },
      {
        label: "Aggregate Silos",
        href: "/aggregate-silos",
        description: "Heavy-duty storage for sand, gravel & crushed stone",
      },
      {
        label: "Batching Plant Silos",
        href: "/cement-silos/batching-plant-silos",
        description: "Silos engineered for integration with concrete batching plants",
      },
    ],
  },
  {
    label: "Batching Plants",
    href: "/batching-plants",
    children: [
      {
        label: "Readymix Plants",
        href: "/batching-plants/readymix",
        description: "Complete batching systems for ready-mixed concrete production",
      },
      {
        label: "Precast Plants",
        href: "/batching-plants/precast",
        description: "Batching systems for precast concrete manufacturing",
      },
      {
        label: "Adhesives & Grout",
        href: "/batching-plants/adhesives-grout",
        description: "Dry-mix batching for adhesives, grout & specialist products",
      },
      {
        label: "Fixed Plants",
        href: "/batching-plants/fixed",
        description: "Permanent high-output concrete batching installations",
      },
    ],
  },
  {
    label: "Silo Protection",
    href: "/silo-protection",
    children: [
      {
        label: "Pressure Relief Valves",
        href: "/silo-protection/pressure-relief-valves",
        description: "Prevent over-pressurisation during pneumatic filling",
      },
      {
        label: "Filtration",
        href: "/silo-protection/filtration",
        description: "Dust filtration systems for safe, compliant silo operation",
      },
      {
        label: "Level Monitoring",
        href: "/silo-protection/level-monitoring",
        description: "Accurate inventory and overfill protection systems",
      },
      {
        label: "Aeration",
        href: "/silo-protection/aeration",
        description: "Flow aids to prevent bridging and rat-holing",
      },
    ],
  },
  {
    label: "Spare Parts",
    href: "/spares",
    children: [
      {
        label: "Silo Valves",
        href: "/spares/silo-valves",
        description: "Butterfly, slide gate & discharge valves",
      },
      {
        label: "Filters & Filtration",
        href: "/spares/filters",
        description: "Replacement filter elements, cartridges & complete units",
      },
      {
        label: "Monitoring & Instrumentation",
        href: "/spares/monitoring-instrumentation",
        description: "Level probes, pressure switches & load cells",
      },
      {
        label: "Mixers & Aeration",
        href: "/spares/mixers-aeration",
        description: "Aeration nozzles, pads & mixer wear parts",
      },
    ],
  },
  {
    label: "Resources",
    href: "/resources",
  },
  {
    label: "Contact",
    href: "/contact",
  },
];
