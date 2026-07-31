import ProductCard, { type Product } from "../product/ProductCard";

const products: Product[] = [
  {
    handle: "silo-butterfly-valve-250mm",
    brand: "MIX srl",
    name: "Silo Butterfly Valve 250mm",
    sku: "SVA250C2A61",
    price: "€156.86",
    purchaseMode: "buy",
    inStock: true,
    href: "/silo-valves/silo-butterfly-valves/silo-butterfly-valve-250mm",
  },
  {
    handle: "sky-filter-cartridge-1200mm",
    brand: "MIX srl",
    name: "Sky Filter Cartridge 1200mm",
    sku: "SFC1200",
    price: "€74.18",
    purchaseMode: "buy",
    inStock: true,
    href: "/filters/filter-cartridges/sky-filter-cartridge-1200mm",
  },
  {
    handle: "cartridge-sky-filter-24m2",
    brand: "MIX srl",
    name: "24m² Cartridge Sky Filter Unit",
    sku: "SFCA240G5LP",
    price: "€2,067.80",
    purchaseMode: "enquire",
    href: "/filters/silo-bin-vent-filters/cartridge-sky-filter-24m2",
  },
  {
    handle: "single-shaft-batch-mixer",
    brand: "MIX srl",
    name: "Single Shaft Batch Mixer",
    sku: "MIX-BM-CONFIG",
    purchaseMode: "quote",
    href: "/mixers/batch-mixers/single-shaft-batch-mixer",
  },
];

export default function PopularProducts() {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <div className="mb-12 max-w-2xl">
          <div className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.08em] text-amber-dark">
            In stock now
          </div>
          <h2 className="text-[clamp(1.875rem,3.5vw,2.5rem)] font-extrabold leading-tight tracking-[-0.02em] text-navy">
            Popular parts
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-x-8 gap-y-12 min-[420px]:grid-cols-2 lg:grid-cols-4">
          {products.map((p) => (
            <ProductCard key={p.handle} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
}