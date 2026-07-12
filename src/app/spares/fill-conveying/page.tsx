import type { Metadata } from "next";
import { generatePageMeta } from "@/lib/metadata";
import { Container, Heading, Breadcrumb, Button } from "@/components/ui";
import { CtaBand } from "@/components/sections";

export const metadata: Metadata = generatePageMeta({
  title: "Fill & Conveying — Fill Pipes, Couplings, Inspection Doors & Conveyor Parts",
  description:
    "Silo fill pipes, couplings, inspection doors, and conveyor components for cement silo fill systems. MIX srl range in stock.",
  path: "/spares/fill-conveying",
});

const products = [
  { name: "Fill Pipe 5\" (per metre)", sku: "FP5001", price: "€85.00", desc: "Standard 5\" cement silo fill pipe. Priced per linear metre." },
  { name: "Fill Pipe Coupling 5\"", sku: "FPC5001", price: "€42.00", desc: "Standard coupling for 5\" fill pipe sections." },
  { name: "Inspection Door 400mm", sku: "IDR400", price: "€195.00", desc: "Side-mounted inspection door with gasket. 400mm diameter opening." },
  { name: "Inspection Door 500mm", sku: "IDR500", price: "€225.00", desc: "Side-mounted inspection door with gasket. 500mm diameter opening." },
  { name: "Screw Conveyor Flight (per metre)", sku: "SCF001", price: "€120.00", desc: "Replacement screw flight for cement screw conveyors. Priced per linear metre." },
  { name: "Screw Conveyor Hanger Bearing", sku: "SCHB001", price: "€85.00", desc: "Intermediate hanger bearing for screw conveyor support." },
];

export default function FillConveyingPage() {
  return (
    <>
      <section className="bg-navy py-10 md:py-14">
        <Container>
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Spare Parts", href: "/spares" },
              { label: "Fill & Conveying" },
            ]}
            className="[&_a]:text-slate-400 [&_a:hover]:text-white [&_span]:text-slate-300 [&_span.text-slate-300]:text-slate-500"
          />
          <div className="mt-6 max-w-2xl">
            <Heading level={1} eyebrow="Spare Parts" className="[&_h1]:text-white [&_span]:text-amber">
              {"Fill & Conveying"}
            </Heading>
            <p className="mt-4 text-base text-slate-300">
              Fill pipes, couplings, inspection doors, and screw conveyor
              components for cement silo fill systems and material transfer.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-12 md:py-16">
        <Container>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {products.map((product) => (
              <div
                key={product.sku}
                className="bg-white border border-slate-200 rounded-lg p-5 hover:border-amber/50 hover:shadow-sm transition-all duration-200"
              >
                <div className="bg-slate-100 rounded aspect-square mb-4 flex items-center justify-center text-slate-300 text-xs">
                  Product image
                </div>
                <h3 className="text-sm font-semibold text-navy">{product.name}</h3>
                <p className="text-xs text-slate-400 mt-0.5">SKU: {product.sku}</p>
                <p className="text-xs text-slate-500 mt-2">{product.desc}</p>
                <p className="text-base font-bold text-navy mt-3">
                  {product.price}
                  <span className="text-xs font-normal text-slate-400 ml-1">excl. VAT</span>
                </p>
              </div>
            ))}
          </div>

          <p className="mt-6 text-xs text-slate-400">
            {"All prices ex-VAT and indicative. Contact us for current pricing, volume discounts, and availability."}
          </p>
        </Container>
      </section>

      <CtaBand
        heading="Need Fill or Conveyor Components?"
        subtitle="Contact us with the part description, silo make, and dimensions. We'll source the right component."
      />
    </>
  );
}