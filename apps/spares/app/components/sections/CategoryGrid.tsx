const categories = [
  {
    title: "Silo Valves",
    count: 24,
    blurb: "Butterfly, slide gate, pinch and pressure relief valves for silo discharge and control.",
    href: "/silo-valves",
  },
  {
    title: "Rubber Sleeves",
    count: 18,
    blurb: "Aggregate conveying sleeves, cement socks and pneumatic tubing in all standard sizes.",
    href: "/rubber-sleeves-conveying",
  },
  {
    title: "Filters & Filtration",
    count: 16,
    blurb: "Bin vent filter units, replacement cartridges and fan-assisted filters.",
    href: "/filters",
  },
  {
    title: "Monitoring & Safety",
    count: 12,
    blurb: "Level indicators, pressure relief valves and safety instrumentation for compliance.",
    href: "/monitoring-safety",
  },
  {
    title: "Aeration & Flow Aid",
    count: 9,
    blurb: "Nozzles, pads and plates to prevent bridging and rat-holing in cone sections.",
    href: "/aeration",
  },
  {
    title: "Accessories",
    count: 14,
    blurb: "Manholes, inspection hatches, filling components and handrail fittings.",
    href: "/accessories",
  },
];

export default function CategoryGrid() {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        {/* Section head */}
        <div className="mb-12 max-w-2xl">
          <div className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.08em] text-amber-dark">
            Browse by category
          </div>
          <h2 className="text-[clamp(1.875rem,3.5vw,2.5rem)] font-extrabold leading-tight tracking-[-0.02em] text-navy">
            Find the right part for your plant
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Components and accessories for mixing plants, silo storage and
            batching processes — wet concrete, precast and bagging.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => (
            <a key={cat.href} href={cat.href} className="group flex min-w-0 flex-col">
              {/* Thumb */}
              <div className="mb-5 grid aspect-[16/10] place-items-center overflow-hidden rounded-lg bg-gradient-to-br from-slate-100 to-slate-200 font-mono text-xs text-slate-400 transition-transform duration-300 group-hover:scale-[1.02]">
                category
              </div>

              {/* Title + count */}
              <div className="mb-1.5 flex items-baseline justify-between gap-2">
                <h3 className="text-[1.0625rem] font-bold text-navy transition-colors group-hover:text-amber-dark">
                  {cat.title}
                </h3>
                <span className="shrink-0 font-mono text-xs text-slate-400">
                  {cat.count}
                </span>
              </div>

              <p className="mb-3 text-sm text-slate-500">{cat.blurb}</p>

              <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-navy transition-colors group-hover:text-amber-dark">
                Browse range
                <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-0.5">→</span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}