// apps/spares/app/components/ui/Container.tsx
//
// The max-width/padding wrapper repeated identically across Hero.tsx,
// Incentives.tsx, and Promo.tsx — pulled out so it can't drift.

export function Container({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto max-w-[1200px] px-5 md:px-8 ${className}`}>
      {children}
    </div>
  );
}