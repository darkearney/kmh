export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy text-white">

      <div className="relative mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-12 px-5 py-20 md:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-8 lg:py-28">
        {/* Text */}
        <div className="max-w-xl">
          <h1 className="text-[clamp(2.5rem,6vw,4rem)] font-extrabold leading-[1.03] tracking-[-0.01em]">
            Genuine Parts for <span className="text-amber">Silos</span> &amp;{" "}
            <span className="text-amber">Batching Plants</span>
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-slate-300">
            The correct parts to maintain and enhance silo storage, mixing and
            batching plants — delivered across Ireland and the UK, backed by
            over 30 years of experience.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#"
              className="inline-flex items-center justify-center rounded-md bg-amber px-6 py-3 text-[0.9375rem] font-semibold text-navy transition-colors hover:bg-amber-light"
            >
              Browse parts
            </a>
            <a
              href="#"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-white/25 px-6 py-3 text-[0.9375rem] font-semibold text-white transition-colors hover:border-white/60"
            >
              Request a quote
              <span aria-hidden>→</span>
            </a>
          </div>
        </div>

        {/* Masonry collage — 2 portrait, 2 landscape, aligned with gaps */}
        <div
          aria-hidden
          className="hidden grid-cols-2 gap-5 lg:grid"
        >
          {/* Left column */}
          <div className="flex flex-col gap-5">
            <CollageTile className="aspect-[3/4]" />       {/* portrait */}
            <CollageTile className="aspect-[4/3]" />       {/* landscape */}
          </div>
          {/* Right column — offset down for masonry stagger */}
          <div className="mt-12 flex flex-col gap-5">
            <CollageTile className="aspect-[4/3]" />       {/* landscape */}
            <CollageTile className="aspect-[3/4]" />       {/* portrait */}
          </div>
        </div>

        {/* Mobile collage — simpler, still staggered */}
        <div aria-hidden className="grid grid-cols-2 gap-4 lg:hidden">
          <div className="mt-6">
            <MobileTile className="aspect-[3/4]" />
          </div>
          <div>
            <MobileTile className="aspect-[3/4]" />
          </div>
        </div>
      </div>
    </section>
  );
}

function CollageTile({ className }: { className: string }) {
  return (
    <div
      className={`overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-navy-light to-navy-dark ${className}`}
    >
      <div className="flex h-full items-center justify-center font-mono text-[0.7rem] text-white/25">
        product
      </div>
    </div>
  );
}

function MobileTile({ className }: { className: string }) {
  return (
    <div
      className={`overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-navy-light to-navy-dark ${className}`}
    >
      <div className="flex h-full items-center justify-center font-mono text-[0.7rem] text-white/25">
        product
      </div>
    </div>
  );
}