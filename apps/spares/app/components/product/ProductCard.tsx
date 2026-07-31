export type PurchaseMode = "buy" | "enquire" | "quote";

export interface Product {
  handle: string;
  brand: string;
  name: string;
  sku: string;
  price?: string;        // omitted for quote-only
  inStock?: boolean;
  purchaseMode: PurchaseMode;
  href: string;
}

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="group flex min-w-0 flex-col">
      {/* Image on soft panel */}
      <a href={product.href} className="mb-4 block">
        <div className="grid aspect-square place-items-center overflow-hidden rounded-lg bg-slate-100 font-mono text-xs text-slate-400 transition-transform duration-300 group-hover:scale-[1.02]">
          image
        </div>
      </a>

      {/* Brand */}
      <div className="mb-1 font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.05em] text-amber-dark">
        {product.brand}
      </div>

      {/* Name */}
      <a href={product.href} className="min-w-0">
        <h3 className="text-[0.9375rem] font-semibold leading-snug text-navy transition-colors [overflow-wrap:anywhere] group-hover:text-amber-dark">
          {product.name}
        </h3>
      </a>

      {/* SKU */}
      <div className="mt-1 font-mono text-xs text-slate-400 [overflow-wrap:anywhere]">
        {product.sku}
      </div>

      {/* Footer — varies by purchase mode */}
      <div className="mt-3">
        {product.purchaseMode === "quote" ? (
          <QuoteFooter />
        ) : (
          <PricedFooter product={product} />
        )}
      </div>
    </div>
  );
}

/* ---- Buy / Enquire (both show a price) ---- */
function PricedFooter({ product }: { product: Product }) {
  const isBuy = product.purchaseMode === "buy";

  return (
    <>
      <div className="mb-1 flex flex-wrap items-baseline gap-1.5">
        <span className="text-lg font-bold text-navy">{product.price}</span>
        <span className="text-[0.6875rem] text-slate-400">excl. VAT</span>
      </div>

      {isBuy ? (
        <StockLine tone="success">In stock — ships today</StockLine>
      ) : (
        <StockLine tone="amber">Contact to confirm delivery</StockLine>
      )}

      {isBuy ? (
        <button className="mt-3 w-full rounded-md bg-navy py-2 text-[0.8125rem] font-semibold text-white transition-colors hover:bg-navy-light">
          Add to cart
        </button>
      ) : (
        <button className="mt-3 w-full rounded-md border border-slate-300 bg-white py-2 text-[0.8125rem] font-semibold text-navy transition-colors hover:border-navy">
          Request this item
        </button>
      )}
    </>
  );
}

/* ---- Quote-only (no price) ---- */
function QuoteFooter() {
  return (
    <>
      <div className="mb-1 text-[0.9375rem] font-medium text-slate-500">
        Price on request
      </div>
      <StockLine tone="muted">Configured to order</StockLine>
      <button className="mt-3 w-full rounded-md bg-amber py-2 text-[0.8125rem] font-semibold text-navy transition-colors hover:bg-amber-light">
        Request a quote
      </button>
    </>
  );
}

/* ---- Stock/availability line ---- */
function StockLine({
  tone,
  children,
}: {
  tone: "success" | "amber" | "muted";
  children: React.ReactNode;
}) {
  const colour =
    tone === "success"
      ? "text-success"
      : tone === "amber"
        ? "text-amber-dark"
        : "text-slate-400";
  const dot =
    tone === "success"
      ? "bg-success"
      : tone === "amber"
        ? "bg-amber-dark"
        : "bg-slate-400";

  return (
    <div className={`flex items-center gap-1.5 text-xs font-medium ${colour}`}>
      <span className={`h-[7px] w-[7px] shrink-0 rounded-full ${dot}`} />
      {children}
    </div>
  );
}