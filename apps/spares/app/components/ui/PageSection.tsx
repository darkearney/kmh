// apps/spares/app/components/ui/PageSection.tsx
//
// The alternating navy/white/surface section rhythm visible across the
// homepage (Hero navy -> Incentives white bordered strip -> category
// grid on surface -> Promo white -> Popular parts on surface). Content
// pages should follow the same rhythm rather than sitting flat white
// top to bottom, which is what the old Privacy Policy did.

interface Props {
  children: React.ReactNode;
  tone?: "navy" | "white" | "surface";
  className?: string;
  /** Incentives.tsx uses a thin bordered strip instead of big py padding — set false for that case */
  padded?: boolean;
}

const TONE_CLASSES: Record<string, string> = {
  navy: "bg-navy text-white",
  white: "bg-white",
  surface: "bg-surface",
};

export function PageSection({
  children,
  tone = "white",
  className = "",
  padded = true,
}: Props) {
  const paddingClass = padded ? "py-16 md:py-20" : "";
  return (
    <section className={`${TONE_CLASSES[tone]} ${paddingClass} ${className}`}>
      {children}
    </section>
  );
}