"use client";

// apps/spares/app/components/layout/Header.tsx

import { useState } from "react";
import { Container } from "@/app/components/ui/Container";
import { Logo } from "./Logo";
import { QuoteTriggerButton } from "@/app/components/quote/QuoteDrawer";

interface Category {
  name: string;
  href: string;
  children: { name: string; href: string }[];
}

const CATEGORIES: Category[] = [
  {
    name: "Silo Valves",
    href: "/category/silo-valves",
    children: [
      { name: "Butterfly Valves", href: "/collections/butterfly-valves" },
      { name: "Slide Gate Valves", href: "/collections/slide-gate-valves" },
      { name: "Pinch Valves", href: "/collections/pinch-valves" },
      { name: "Pressure Relief Valves", href: "/collections/pressure-relief-valves" },
      { name: "Valve Actuators", href: "/collections/valve-actuators" },
    ],
  },
  {
    name: "Filters",
    href: "/category/filters",
    children: [
      { name: "Bin Vent Filters", href: "/collections/bin-vent-filters" },
      { name: "Fan-Assisted Filters", href: "/collections/fan-assisted-filters" },
      { name: "Filter Cartridges & Bags", href: "/collections/filter-cartridges-bags" },
      { name: "Filter Accessories", href: "/collections/filter-accessories" },
    ],
  },
  {
    name: "Monitoring & Safety",
    href: "/category/monitoring-safety",
    children: [
      { name: "Level Indicators", href: "/collections/level-indicators" },
      { name: "Pressure Gauges", href: "/collections/pressure-gauges" },
      { name: "Valve Position Indicators", href: "/collections/valve-position-indicators" },
      { name: "Manholes & Access Hatches", href: "/collections/manholes-access-hatches" },
    ],
  },
  {
    name: "Accessories",
    href: "/category/accessories",
    children: [
      { name: "Silo Discharge Equipment", href: "/collections/silo-discharge-equipment" },
      { name: "Rotary Valves", href: "/collections/rotary-valves" },
      { name: "Screw Conveyors & Spares", href: "/collections/screw-conveyors-spares" },
    ],
  },
  {
    name: "Aeration",
    href: "/category/aeration",
    children: [
      { name: "Aeration Pads", href: "/collections/aeration-pads" },
      { name: "Aeration Nozzles & Discs", href: "/collections/aeration-nozzles-discs" },
    ],
  },
  {
    name: "Mixers",
    href: "/collections/mixers",
    children: [
      { name: "Batch Mixers", href: "/collections/batch-mixers" },
      { name: "Continuous Mixers", href: "/collections/continuous-mixers" },
      { name: "Ribbon Mixers", href: "/collections/ribbon-mixers" },
    ],
  },
];

export function Header() {
  const [openCategory, setOpenCategory] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const activeCategory = CATEGORIES.find((c) => c.name === openCategory);

  return (
    <header
      className="sticky top-0 z-40 border-b border-slate-200 bg-white"
      onMouseLeave={() => setOpenCategory(null)}
    >
      <Container className="flex h-16 items-center justify-between">
        <Logo />

        <nav className="hidden items-center gap-1 lg:flex">
          {CATEGORIES.map((cat) => (
            <a
              key={cat.href}
              href={cat.href}
              onMouseEnter={() => setOpenCategory(cat.name)}
              className={`border-b-2 px-4 py-5 text-sm font-medium transition-colors ${
                openCategory === cat.name
                  ? "border-amber text-navy"
                  : "border-transparent text-navy hover:text-amber-dark"
              }`}
            >
              {cat.name}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <QuoteTriggerButton />
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="rounded p-2 text-navy lg:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? "✕" : "☰"}
          </button>
        </div>
      </Container>

      {activeCategory && activeCategory.children.length > 0 && (
        <div className="absolute left-0 w-full border-t border-slate-200 bg-white shadow-lg">
          <Container className="py-8">
            <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
              {activeCategory.children.map((child) => (
                <a key={child.href} href={child.href} className="group block">
                  <div className="mb-3 aspect-square overflow-hidden rounded-lg bg-gradient-to-br from-slate-100 to-slate-200">
                    <div className="flex h-full items-center justify-center font-mono text-xs text-slate-400">
                      category
                    </div>
                  </div>
                  <div className="text-sm font-semibold text-navy">
                    {child.name}
                  </div>
                  <div className="mt-0.5 text-xs font-medium text-amber-dark group-hover:underline">
                    Browse range →
                  </div>
                </a>
              ))}
            </div>
          </Container>
        </div>
      )}

      {mobileOpen && (
        <nav className="border-t border-slate-200 bg-white px-5 py-4 lg:hidden">
          {CATEGORIES.map((cat) => (
            <div key={cat.href} className="mb-4">
              <a href={cat.href} className="block text-sm font-semibold text-navy">
                {cat.name}
              </a>
              {cat.children.length > 0 && (
                <div className="mt-1 ml-3 space-y-1">
                  {cat.children.map((child) => (
                    <a key={child.href} href={child.href} className="block text-sm text-slate-600">
                      {child.name}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
      )}
    </header>
  );
}