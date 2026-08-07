// apps/spares/app/components/layout/Logo.tsx
//
// Single source of truth for the wordmark — Header and Footer both
// import THIS instead of each hand-typing "KMH Spares" with their own
// slightly-different styling. If you have a real logo file (SVG
// preferred) to replace this text wordmark, drop it in
// apps/spares/public/logo.svg and swap the JSX below for:
//
//   <Image src="/logo.svg" alt="KMH Spares" width={140} height={32} />
//
// — everywhere this component is used updates automatically, which is
// the whole point of extracting it.

interface Props {
  variant?: "dark" | "light"; // dark = navy text (header, on white bg); light = white text (footer, on navy bg)
  className?: string;
}

export function Logo({ variant = "dark", className = "" }: Props) {
  const baseColor = variant === "dark" ? "text-navy" : "text-white";
  return (
    <a
      href="/"
      className={`text-lg font-extrabold ${baseColor} ${className}`}
      aria-label="KMH Spares — home"
    >
      KMH <span className="text-amber-dark">Spares</span>
    </a>
  );
}