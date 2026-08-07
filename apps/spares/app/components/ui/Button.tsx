// apps/spares/app/components/ui/Button.tsx
//
// The three button treatments already in use across Hero.tsx, Promo.tsx,
// and ProductCard.tsx, consolidated into one component with a variant
// prop instead of three separately-hand-typed className strings that
// were already starting to drift slightly from each other (Hero's
// secondary button has `gap-2` for the arrow icon; Promo's primary
// button doesn't — kept both quirks, just named now).

import type { ReactNode } from "react";

type Variant = "primary" | "secondary-dark" | "secondary-light";

interface Props {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: Variant;
  type?: "button" | "submit";
  disabled?: boolean;
  className?: string;
}

const VARIANT_CLASSES: Record<Variant, string> = {
  // amber fill — the site's primary CTA, used on both navy and white backgrounds
  primary:
    "bg-amber text-navy hover:bg-amber-light",
  // outline for use ON a navy/dark section (Hero's "Request a quote")
  "secondary-dark":
    "border border-white/25 text-white hover:border-white/60",
  // outline for use on a white/light section (ProductCard's "Request this item")
  "secondary-light":
    "border border-slate-300 bg-white text-navy hover:border-navy",
};

export function Button({
  children,
  href,
  onClick,
  variant = "primary",
  type = "button",
  disabled,
  className = "",
}: Props) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-md px-6 py-3 text-[0.9375rem] font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50";
  const classes = `${base} ${VARIANT_CLASSES[variant]} ${className}`;

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes}>
      {children}
    </button>
  );
}