// apps/spares/app/components/ui/Eyebrow.tsx
//
// The uppercase mono kicker label pattern from Promo.tsx ("NOW STOCKING")
// and the homepage screenshot ("BROWSE BY CATEGORY", "IN STOCK NOW") —
// extracted so every page uses the identical treatment instead of each
// component re-declaring the same five classes slightly differently.

interface Props {
  children: React.ReactNode;
  tone?: "amber" | "white"; // amber-dark for light backgrounds, white/70 for on-navy
}

export function Eyebrow({ children, tone = "amber" }: Props) {
  const toneClass = tone === "amber" ? "text-amber-dark" : "text-white/70";
  return (
    <div
      className={`mb-3 font-mono text-xs font-medium uppercase tracking-[0.08em] ${toneClass}`}
    >
      {children}
    </div>
  );
}