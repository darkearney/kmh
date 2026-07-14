import { navigation } from "@/lib/navigation";
import DesktopNav from "./DesktopNav";
import MobileNav from "./MobileNav";
import { Container } from "@/components/ui";
import { CartButton } from "@/components/cart";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-200">
      <Container>
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <a href="/" className="flex-shrink-0" aria-label="Kearney Material Handling — Home">
            <div className="flex items-center gap-3">
              {/* Replace with <Image> when logo file is ready */}
              <div className="w-10 h-10 bg-navy rounded-md flex items-center justify-center">
                <span className="text-white font-bold text-sm">KMH</span>
              </div>
              <div className="hidden sm:block">
                <span className="block text-navy font-bold text-sm leading-tight">
                  Kearney
                </span>
                <span className="block text-slate-500 text-xs leading-tight">
                  Material Handling
                </span>
              </div>
            </div>
          </a>

          {/* Desktop navigation — hidden on mobile */}
          <DesktopNav items={navigation} />

          {/* Right side: CTA + mobile menu toggle */}
          <div className="flex items-center gap-3">
            <CartButton />
            <a
              href="/contact"
              className="hidden md:inline-flex items-center px-5 py-2.5 bg-amber text-navy text-sm font-semibold rounded-lg hover:bg-amber-light active:bg-amber-dark transition-colors duration-150"
            >
              Get a Quote
            </a>

            {/* Mobile nav — visible on lg and below */}
            <MobileNav items={navigation} />
          </div>
        </div>
      </Container>
    </header>
  );
}
