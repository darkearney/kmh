import { Container, Button } from "@/components/ui";

interface HeroProps {
  title: string;
  highlight?: string;
  subtitle: string;
  primaryCta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  trustIndicators?: string[];
}

export default function Hero({
  title,
  highlight,
  subtitle,
  primaryCta,
  secondaryCta,
  trustIndicators,
}: HeroProps) {
  return (
    <section className="relative bg-navy-dark overflow-hidden">
      {/* Subtle background texture */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      {/* Amber accent line at top */}
      <div className="h-1 bg-amber" />

      <Container>
        <div className="relative py-16 md:py-24 lg:py-32">
          <div className="max-w-3xl">
            {/* Heading */}
            <h1 className="text-[length:var(--text-display)] font-bold tracking-tight text-white leading-[1.1]">
              {title}
              {highlight && (
                <>
                  <br className="hidden sm:block" />
                  <span className="text-amber">{highlight}</span>
                </>
              )}
            </h1>

            {/* Subtitle */}
            <p className="mt-6 text-lg md:text-xl text-slate-300 leading-relaxed max-w-2xl">
              {subtitle}
            </p>

            {/* CTAs */}
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <Button variant="accent" size="lg" as="a" href={primaryCta.href}>
                {primaryCta.label}
              </Button>
              {secondaryCta && (
                <Button
                  variant="secondary"
                  size="lg"
                  as="a"
                  href={secondaryCta.href}
                  className="border-white text-white hover:bg-white hover:text-navy"
                >
                  {secondaryCta.label}
                </Button>
              )}
            </div>
          </div>

          {/* Trust indicators */}
          {trustIndicators && trustIndicators.length > 0 && (
            <div className="mt-16 pt-8 border-t border-white/10">
              <ul className="flex flex-wrap gap-x-8 gap-y-3">
                {trustIndicators.map((item) => (
                  <li
                    key={item}
                    className="flex items-center text-sm text-slate-400"
                  >
                    <svg
                      className="w-4 h-4 mr-2 text-amber flex-shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={2.5}
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M4.5 12.75l6 6 9-13.5"
                      />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}