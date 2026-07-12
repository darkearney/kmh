import type { Metadata } from "next";
import { generatePageMeta } from "@/lib/metadata";
import { Container, Heading, Breadcrumb, Badge, Button } from "@/components/ui";
import { CtaBand } from "@/components/sections";

export const metadata: Metadata = generatePageMeta({
  title: "Silo Filters & Filtration — Replacement Cartridges & Complete Units",
  description:
    "Bin vent filter units, replacement cartridges, and fan-assisted filters for cement silos. MIX srl SkyFilter range. Official agent for UK & Ireland.",
  path: "/spares/filters",
});

const products = [
  {
    name: "24m² Cartridge Sky Filter",
    sku: "SFCA240G5LP",
    price: "€2,067.80",
    desc: "Complete filter unit with full set of cartridges. Pulse jet cleaning. Free discharge to atmosphere.",
    featured: true,
  },
  {
    name: "Fan Assisted Filter 2m²",
    sku: "SFF020",
    price: "€1,857.37",
    desc: "Compact fan-assisted filter for smaller silos or low fill-rate applications.",
    featured: false,
  },
  {
    name: "Sky Filter Cartridge 1200mm",
    sku: "SFC1200",
    price: "€74.18",
    desc: "Replacement cartridge, approximately 1200mm long. Super polyester media with plastic flanges. Each MIX silo filter requires 8 cartridges.",
    featured: false,
  },
  {
    name: "Sky Filter Cartridge (Steel Flange)",
    sku: "SFC1200ZP",
    price: "€82.50",
    desc: "Replacement cartridge with zinc plated mild steel flanges for heavy-duty applications.",
    featured: false,
  },
];

export default function FiltersPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-navy py-10 md:py-14">
        <Container>
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Spare Parts", href: "/spares" },
              { label: "Filters & Filtration" },
            ]}
            className="[&_a]:text-slate-400 [&_a:hover]:text-white [&_span]:text-slate-300 [&_span.text-slate-300]:text-slate-500"
          />
          <div className="mt-6 max-w-2xl">
            <Heading
              level={1}
              eyebrow="Spare Parts"
              className="[&_h1]:text-white [&_span]:text-amber"
            >
              {"Filters & Filtration"}
            </Heading>
            <p className="mt-4 text-base text-slate-300">
              Complete bin vent filter units and replacement cartridges for
              cement silos. MIX srl SkyFilter range with nominal filtration
              areas from 10m² to 24m².
            </p>
          </div>
        </Container>
      </section>

      {/* Featured product */}
      <section className="py-12 md:py-16">
        <Container>
          {products
            .filter((p) => p.featured)
            .map((product) => (
              <div
                key={product.sku}
                className="lg:flex lg:gap-12 mb-12 pb-12 border-b border-slate-200"
              >
                <div className="lg:w-1/2">
                  <div className="bg-slate-100 rounded-lg aspect-[4/3] flex items-center justify-center text-slate-300 text-sm">
                    Product image
                  </div>
                </div>
                <div className="mt-6 lg:mt-0 lg:w-1/2">
                  <Badge variant="amber" size="sm">Most Popular</Badge>
                  <h2 className="mt-3 text-xl font-bold text-navy">
                    {product.name}
                  </h2>
                  <p className="text-xs text-slate-400 mt-1">
                    SKU: {product.sku}
                  </p>
                  <p className="mt-3 text-slate-600 leading-relaxed">
                    {product.desc}
                  </p>
                  <p className="text-2xl font-bold text-navy mt-4">
                    {product.price}
                    <span className="text-sm font-normal text-slate-400 ml-1">
                      excl. VAT
                    </span>
                  </p>
                  <div className="mt-4 text-sm text-slate-500 space-y-1">
                    <p>{"• Easy access for cartridge extraction from top side"}</p>
                    <p>{"• Pulse jet cleaning system"}</p>
                    <p>{"• Free discharge to atmosphere"}</p>
                    <p>{"• Complete with full set of Sky Filter cartridges"}</p>
                  </div>
                  <Button variant="accent" size="md" as="a" href="/contact" className="mt-6">
                    Enquire About This Product
                  </Button>
                </div>
              </div>
            ))}

          {/* Other products */}
          <Heading level={2} eyebrow="Also Available">
            Replacement Cartridges & Accessories
          </Heading>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {products
              .filter((p) => !p.featured)
              .map((product) => (
                <div
                  key={product.sku}
                  className="bg-white border border-slate-200 rounded-lg p-5 hover:border-amber/50 hover:shadow-sm transition-all duration-200"
                >
                  <div className="bg-slate-100 rounded aspect-square mb-4 flex items-center justify-center text-slate-300 text-xs">
                    Product image
                  </div>
                  <h3 className="text-sm font-semibold text-navy">
                    {product.name}
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    SKU: {product.sku}
                  </p>
                  <p className="text-xs text-slate-500 mt-2">{product.desc}</p>
                  <p className="text-base font-bold text-navy mt-3">
                    {product.price}
                    <span className="text-xs font-normal text-slate-400 ml-1">
                      excl. VAT
                    </span>
                  </p>
                </div>
              ))}
          </div>
        </Container>
      </section>

      {/* Learn more */}
      <section className="bg-slate-50 border-t border-slate-200">
        <Container>
          <div className="py-12 md:py-16">
            <Heading level={2} eyebrow="Learn More">
              Filtration Technical Information
            </Heading>
            <p className="mt-3 text-slate-600 max-w-2xl">
              {"Not sure which filter or cartridge you need? Our technical guide covers how silo filtration works, when to replace elements, and how to size a filter for your silo."}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button variant="primary" size="md" as="a" href="/silo-protection/filtration">Filtration Systems</Button>
              <Button variant="secondary" size="md" as="a" href="/resources/cement-silo-dust-control-regulations">Dust Control Regulations</Button>
            </div>
          </div>
        </Container>
      </section>

      <CtaBand
        heading="Need a Filter Replacement?"
        subtitle="Contact us with your silo make and model and we'll identify the correct filter unit or cartridge."
      />
    </>
  );
}