export default function Promo() {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-12 px-5 md:px-8 lg:grid-cols-2 lg:gap-16">
        {/* Text */}
        <div className="max-w-lg">
          <div className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.08em] text-amber-dark">
            Now stocking
          </div>
          <h2 className="text-[clamp(1.875rem,3.5vw,2.5rem)] font-extrabold leading-tight tracking-[-0.02em] text-navy">
            WAM screw conveyor spares
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-slate-600">
            Genuine WAM screw conveyor components — flights, hanger bearings,
            seals and end plates — now available alongside our MIX srl and
            Piolanti ranges. Everything to keep your material handling running.
          </p>
          <a
            href="/rubber-sleeves-conveying/screw-conveyor-spares"
            className="mt-8 inline-flex items-center justify-center rounded-md bg-amber px-6 py-3 text-[0.9375rem] font-semibold text-navy transition-colors hover:bg-amber-light"
          >
            Shop the range
          </a>
        </div>

        {/* Collage — calmer than hero: 2 tiles, gentle stagger */}
        <div aria-hidden className="grid grid-cols-2 gap-5">
          <PromoTile className="aspect-[4/5]" />
          <PromoTile className="mt-10 aspect-[4/5]" />
        </div>
      </div>
    </section>
  );
}

function PromoTile({ className }: { className: string }) {
  return (
    <div
      className={`overflow-hidden rounded-lg bg-gradient-to-br from-slate-100 to-slate-200 ${className}`}
    >
      <div className="flex h-full items-center justify-center font-mono text-xs text-slate-400">
        product
      </div>
    </div>
  );
}