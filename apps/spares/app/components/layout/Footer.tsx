// apps/spares/app/components/layout/Footer.tsx

import { Container } from "@/app/components/ui/Container";
import { Logo } from "./Logo";

const CATEGORIES = [
  { name: "Silo Valves", href: "/category/silo-valves" },
  { name: "Filters", href: "/category/filters" },
  { name: "Monitoring & Safety", href: "/category/monitoring-safety" },
  { name: "Accessories", href: "/category/accessories" },
  { name: "Aeration", href: "/category/aeration" },
  { name: "Mixers", href: "/collections/mixers" },
];

const BRANDS = [
  { name: "MIX srl", href: "/collections/mix-srl" },
  { name: "WAM / WAMGROUP", href: "/collections/wam-wamgroup" },
];

const LEGAL = [
  { name: "Privacy Policy", href: "/privacy" },
  { name: "Terms of Service", href: "/terms" },
  { name: "Cookie Policy", href: "/cookie-policy" },
];

export function Footer() {
  return (
    <footer className="bg-navy-dark text-white">
      <Container className="py-16">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
          <div>
            <Logo variant="wordmark-light" />
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-slate-400">
              Genuine spare parts for silos, batching plants and bulk powder
              handling. Official MIX srl agent for Ireland and the UK.
            </p>
          </div>

          <div>
            <div className="mb-4 font-mono text-xs font-medium uppercase tracking-[0.08em] text-slate-500">
              Categories
            </div>
            <ul className="space-y-2.5 text-sm">
              {CATEGORIES.map((c) => (
                <li key={c.href}>
                  <a href={c.href} className="text-slate-300 hover:text-amber">
                    {c.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="mb-4 font-mono text-xs font-medium uppercase tracking-[0.08em] text-slate-500">
              Brands
            </div>
            <ul className="space-y-2.5 text-sm">
              {BRANDS.map((b) => (
                <li key={b.href}>
                  <a href={b.href} className="text-slate-300 hover:text-amber">
                    {b.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="mb-4 font-mono text-xs font-medium uppercase tracking-[0.08em] text-slate-500">
              Legal
            </div>
            <ul className="space-y-2.5 text-sm">
              {LEGAL.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-slate-300 hover:text-amber">
                    {l.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-slate-500 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} Kearney Material Handling, trading
            as KMH Spares. All rights reserved.
          </p>
          <p>Edenderry, Co. Offaly, Ireland</p>
        </div>
      </Container>
    </footer>
  );
}